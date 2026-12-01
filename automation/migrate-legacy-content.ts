// Converts a checkout from the old shared-list layout to one file per entry.
// Idempotent: each step runs only if its legacy form is still present.
//
// Old layout (every content PR edited the same lists, so PRs conflicted):
//   blog/[slug]/page.tsx articles literal, articles-index.ts, published.ts,
//   glossary relatedArticles, roi-data.ts ROI_BANKS, bank-audits.json,
//   _config/registry.ts imports, marketing/{article,scorecard,visibility}-log.md,
//   marketing/topic-ideas.md.
// New layout: see dashboard/scripts/gen-content.mjs and marketing/README.md.
//
// auto-publish.ts runs this on a PR branch opened before the switch, then
// merges master in: both sides then hold the same generated text, so the old
// PR merges cleanly. Delete this file once no such PR is open.
//
// Usage: bun automation/migrate-legacy-content.ts [repo-root]

import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const REPO = resolve(process.argv[2] ?? join(import.meta.dir, '..'));
const DASH = join(REPO, 'dashboard', 'src');
const BLOG = join(DASH, 'app', '(marketing)', 'blog');
const GLOSSARY = join(DASH, 'app', '(marketing)', 'glossary', 'glossary-data.ts');
const ROI = join(DASH, 'app', '(marketing)', 'roi', 'roi-data.ts');
const CFG = join(DASH, 'app', '(whitelabel)', '_config');
const MKT = join(REPO, 'marketing');

const read = (p: string) => readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
const write = (p: string, s: string) => {
  mkdirSync(join(p, '..'), { recursive: true });
  writeFileSync(p, s);
};
const done: string[] = [];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const iso = (d: string) => new Date(`${d} UTC`).toISOString().slice(0, 10);
const monthYear = (i: string) => `${MONTHS[Number(i.slice(5, 7)) - 1]} ${i.slice(0, 4)}`;
const q = (s: string) => JSON.stringify(s);
const slugify = (s: string, words = 8) =>
  s.toLowerCase().replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').slice(0, words).join('-');

/** Index of the bracket closing the one at `open`, skipping strings and comments. */
function matching(src: string, open: number): number {
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    const c = src[i], n = src[i + 1];
    if (c === '/' && n === '/') { i = src.indexOf('\n', i); continue; }
    if (c === '/' && n === '*') { i = src.indexOf('*/', i) + 1; continue; }
    if (c === "'" || c === '"' || c === '`') {
      for (i++; src[i] !== c; i++) if (src[i] === '\\') i++;
      continue;
    }
    if (c === '[' || c === '{' || c === '(') depth++;
    else if (c === ']' || c === '}' || c === ')') if (--depth === 0) return i;
  }
  throw new Error('unbalanced brackets');
}

/** Top-level `{...}` elements of the array literal opening at `open`, with any comments right before each. */
function arrayElements(src: string, open: number): string[] {
  const close = matching(src, open);
  const out: string[] = [];
  let i = open + 1, prev = open + 1;
  while (i < close) {
    const c = src[i];
    if (c === '/' && src[i + 1] === '/') { i = src.indexOf('\n', i); continue; }
    if (c === '{') {
      const end = matching(src, i);
      const comments = src.slice(prev, i).split('\n').map((l) => l.trim()).filter((l) => l.startsWith('//'));
      out.push([...comments, src.slice(i, end + 1)].join('\n'));
      i = prev = end + 1;
      continue;
    }
    i++;
  }
  return out;
}

/* ---------- Blog ---------- */

async function migrateBlog() {
  const pagePath = join(BLOG, '[slug]', 'page.tsx');
  const page = read(pagePath);
  const marker = 'const articles: Record<string, Article> = {';
  const start = page.indexOf(marker);
  if (start < 0) return;
  const open = start + marker.length - 1;
  const close = matching(page, open);
  const arts: Record<string, any> = new Function(`return ${page.slice(open, close + 1)}`)();
  const { articles: idx } = await import(join(BLOG, 'articles-index.ts'));
  const pubSrc = read(join(BLOG, 'published.ts'));
  const pub = await import(join(BLOG, 'published.ts'));
  const glossarySrc = read(GLOSSARY);
  const { GLOSSARY_TERMS } = await import(GLOSSARY);

  const block = pubSrc.slice(pubSrc.indexOf('export const BLOG_SLUGS'), pubSrc.indexOf('export const BLOG_DATES'));
  const retired: Record<string, string> = {};
  for (const m of block.matchAll(/^\s*\/\/(.*)'([a-z0-9-]+)',?\s*$/gm)) {
    const r = m[1].match(/retired (\d{4}-\d{2}-\d{2}): (.*) — $/);
    if (r) retired[m[2]] = `Retired ${r[1]}: ${r[2]}`;
  }
  const glossary: Record<string, string[]> = {};
  if (glossarySrc.includes('    relatedArticles: [')) {
    for (const t of GLOSSARY_TERMS) for (const a of t.relatedArticles ?? []) (glossary[a.slug] ??= []).push(t.slug);
  }

  for (const [slug, a] of Object.entries(arts)) {
    const i = idx.find((x: any) => x.slug === slug);
    const status = pub.BLOG_SLUGS.includes(slug) ? 'published' : retired[slug] ? 'retired' : 'draft';
    const publishedOn = iso(a.publishedDate);
    const lines = [`title: ${q(a.title)}`, `description: ${q(a.description)}`];
    if (i && i.description !== a.description) lines.push(`indexDescription: ${q(i.description)}`);
    lines.push(`publishedOn: ${publishedOn}`);
    if (a.updatedDate) lines.push(`updatedOn: ${iso(a.updatedDate)}`);
    const listed = pub.BLOG_DATES[slug];
    if (listed && listed !== publishedOn) lines.push(`listedOn: ${listed}`);
    if (i && i.date !== monthYear(publishedOn)) lines.push(`listMonth: ${i.date}`);
    lines.push(`readTime: ${a.readTime}`, `category: ${i ? i.category : 'bank'}`, `status: ${status}`);
    if (retired[slug]) lines.push(`note: ${q(retired[slug])}`);
    if (i?.auditSlug) lines.push(`auditSlug: ${i.auditSlug}`);
    if (i?.featured) lines.push('featured: true');
    if (glossary[slug]) lines.push(`glossary: ${JSON.stringify(glossary[slug])}`);
    const body = String(a.content).replace(/^\n+/, '');
    write(join(DASH, 'content', 'blog', `${slug}.md`), `---\n${lines.join('\n')}\n---\n${body.endsWith('\n') ? body : `${body}\n`}`);
  }

  // page.tsx: the literal becomes a view of the generated registry.
  const iface = page.indexOf('interface Article {');
  const after = page.indexOf('\n', close) + 1;
  let newPage = `${page.slice(0, iface)}${PAGE_BLOCK}${page.slice(after)}`;
  if (!newPage.includes("content/generated/blog-meta'")) {
    newPage = newPage.replace(
      "import { linkGlossaryTerms } from '../glossary-autolink';\n",
      "import { linkGlossaryTerms } from '../glossary-autolink';\nimport { POSTS } from '../../../../content/generated/blog-meta';\nimport { CONTENT } from '../../../../content/generated/blog-content';\n",
    );
  }
  write(pagePath, newPage);

  const indexPath = join(BLOG, 'articles-index.ts');
  let index = read(indexPath);
  const a0 = index.indexOf('export const articles: Article[] = [');
  if (a0 >= 0) {
    const a1 = matching(index, index.indexOf('[', a0 + 'export const articles: Article'.length + 2));
    index = `${index.slice(0, a0)}${INDEX_BLOCK}${index.slice(index.indexOf('\n', a1) + 1)}`;
    index = index.replace(
      "export type ArticleCategory = 'bank' | 'fintech' | 'guide' | 'platform' | 'denovo' | 'creditunion';",
      "import type { PostCategory } from '../../../content/types';\nimport { POSTS } from '../../../content/generated/blog-meta';\n\nexport type ArticleCategory = PostCategory;",
    );
    write(indexPath, index);
  }
  write(join(BLOG, 'published.ts'), PUBLISHED_FILE);

  if (glossarySrc.includes('export const GLOSSARY_TERMS: GlossaryTerm[] = [')) {
    let g = glossarySrc
      .replace(/\n {4}relatedArticles: \[\n(?: {6}.*\n)*? {4}\],/g, '')
      .replace(/\n {4}relatedArticles: \[[^\n]*\],/g, '')
      .replace(
        '  relatedArticles: { slug: string; title: string }[];\n',
        '  /** Articles whose front matter lists this term under `glossary` (derived). */\n  relatedArticles: { slug: string; title: string }[];\n',
      )
      .replace('export const GLOSSARY_TERMS: GlossaryTerm[] = [', "const TERMS: Omit<GlossaryTerm, 'relatedArticles'>[] = [")
      .replace('\n];\n\nexport function getGlossaryTerm', `\n];\n${GLOSSARY_BLOCK}\nexport function getGlossaryTerm`);
    g = `import { POSTS } from '../../../content/generated/blog-meta';\n\n${g}`;
    write(GLOSSARY, g);
  }
  done.push(`blog (${Object.keys(arts).length} articles)`);
}

const PAGE_BLOCK = `interface Article {
  title: string;
  description: string;
  content: string;
  publishedDate: string;
  /** Set only when the body gets a real content update; drives dateModified.
   *  AI engines diff content, so never bump this without a substantive edit. */
  updatedDate?: string;
  readTime: string;
}

// Every article, drafts included (they render at their URL for preview).
// Source: src/content/blog/<slug>.md, compiled by scripts/gen-content.mjs.
const articles: Record<string, Article> = Object.fromEntries(
  POSTS.map((p) => [
    p.slug,
    {
      title: p.title,
      description: p.description,
      content: CONTENT[p.slug],
      publishedDate: p.publishedDate,
      updatedDate: p.updatedDate,
      readTime: p.readTime,
    },
  ]),
);
`;

const INDEX_BLOCK = `// Newest first. Everything but drafts (retired articles stay listed).
// Source: src/content/blog/<slug>.md, compiled by scripts/gen-content.mjs.
export const articles: Article[] = POSTS.filter((p) => p.status !== 'draft').map((p) => ({
  slug: p.slug,
  title: p.title,
  description: p.indexDescription ?? p.description,
  readTime: p.readTime,
  date: p.listMonth,
  category: p.category,
  ...(p.auditSlug ? { auditSlug: p.auditSlug } : {}),
  ...(p.featured ? { featured: true as const } : {}),
}));
`;

const PUBLISHED_FILE = `// Which blog articles are PUBLISHED (indexed in the sitemap, RSS and llms.txt).
// Derived from each article's front matter in src/content/blog/<slug>.md
// (\`status\`, \`publishedOn\`, \`listedOn\`, \`updatedOn\`), compiled by
// scripts/gen-content.mjs. Publish, retire or re-date an article by editing
// its own file, never a shared list: that is what keeps PRs from conflicting.

import { POSTS } from '../../../content/generated/blog-meta';

const live = POSTS.filter((p) => p.status === 'published');

export const BLOG_SLUGS: string[] = live.map((p) => p.slug);

// When each article entered the sitemap and RSS (ISO). Drafts have none.
export const BLOG_DATES: Record<string, string> = Object.fromEntries(
  POSTS.filter((p) => p.status !== 'draft').map((p) => [p.slug, p.listedOn]),
);

// Last substantive correction per published article (ISO), where it is later
// than the BLOG_DATES entry. The sitemap uses it for lastModified so crawlers
// revisit corrected pages, without re-dating the article in the RSS feed.
export const BLOG_UPDATED: Record<string, string> = Object.fromEntries(
  live.filter((p) => p.updatedOn && p.updatedOn > p.listedOn).map((p) => [p.slug, p.updatedOn as string]),
);
`;

const GLOSSARY_BLOCK = `
// Related articles come from each article's own \`glossary\` front matter
// (src/content/blog/<slug>.md), so linking a term never edits this file.
export const GLOSSARY_TERMS: GlossaryTerm[] = TERMS.map((t) => ({
  ...t,
  relatedArticles: POSTS.filter((p) => p.status !== 'draft' && p.glossary.includes(t.slug)).map((p) => ({
    slug: p.slug,
    title: p.title,
  })),
}));
`;

/* ---------- ROI, audits, white-label ---------- */

function migrateRoi() {
  const src = read(ROI);
  const marker = 'export const ROI_BANKS: BankRoiInput[] = [';
  const start = src.indexOf(marker);
  if (start < 0) return;
  const open = start + marker.length - 1;
  const els = arrayElements(src, open);
  for (const el of els) {
    const slug = el.match(/\n\s*slug: '([^']+)'/)![1];
    const lines = el.split('\n');
    const first = lines.findIndex((l) => l.startsWith('{'));
    const comments = lines.slice(0, first);
    const obj = lines.slice(first).map((l) => l.replace(/^ {2}/, '')).join('\n');
    write(join(DASH, 'content', 'roi', `${slug}.ts`),
      `import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';\n\n${comments.map((c) => `${c}\n`).join('')}const bank: BankRoiInput = ${obj};\n\nexport default bank;\n`);
  }
  const end = src.indexOf(';', matching(src, open)) + 1;
  let out = `${src.slice(0, start)}// One file per bank or credit union: src/content/roi/<slug>.ts (compiled by\n// scripts/gen-content.mjs). Order is by slug; nothing depends on it.\nexport const ROI_BANKS: BankRoiInput[] = ROI_ENTRIES;${src.slice(end)}`;
  out = out.replace(/^(\/\/[^\n]*\n|\/\*[\s\S]*?\*\/\n)*/, (h) => `${h}import { ROI_ENTRIES } from '../../../content/generated/roi';\n`);
  write(ROI, out);
  done.push(`roi (${els.length})`);
}

function migrateAudits() {
  const json = join(CFG, 'bank-audits.json');
  if (!existsSync(json)) return;
  const audits = JSON.parse(readFileSync(json, 'utf8'));
  for (const a of audits) write(join(DASH, 'content', 'audits', `${a.slug}.json`), `${JSON.stringify(a, null, 2)}\n`);
  rmSync(json);
  const dataPath = join(CFG, 'audit-data.ts');
  write(dataPath, read(dataPath)
    .replace(
      "// live in bank-audits.json (one record per bank) and are appended below.\nimport bankAudits from './bank-audits.json';",
      "// live in src/content/audits/<slug>.json (one file per bank, collected by\n// scripts/gen-content.mjs) and are appended below.\nimport { AUDIT_ENTRIES } from '../../../content/generated/audits';",
    )
    .replace('  ...(bankAudits as AuditContent[]),', '  ...AUDIT_ENTRIES,'));
  done.push(`audits (${audits.length})`);
}

function migrateWhiteLabel() {
  const regPath = join(CFG, 'registry.ts');
  const reg = read(regPath);
  const imports = [...reg.matchAll(/^import \{ (\w+) \} from '\.\/([a-z0-9-]+)';$/gm)].map((m) => ({ name: m[1], file: m[2] }));
  if (imports.length === 0) return;
  for (const { name, file } of imports) {
    const from = join(CFG, `${file}.ts`);
    const s = read(from).replace(/from '\.\/(\w[\w-]*)'/g, "from '../$1'").trimEnd();
    write(join(CFG, 'banks', `${file}.ts`), `${s}\n\nexport default ${name};\n`);
    rmSync(from);
  }
  write(regPath, `import type { WhiteLabelConfig } from './types';
import { WL_ENTRIES } from '../../../content/generated/whitelabel';

/**
 * All white-label demo configs: one file per institution in ./banks/<slug>.ts
 * (default export), collected by scripts/gen-content.mjs. Add a bank by adding
 * its file; never edit a shared list.
 */
export const WL_CONFIGS: WhiteLabelConfig[] = WL_ENTRIES;

${reg.slice(reg.indexOf('export function getWlConfig'))}`);
  done.push(`white-label (${imports.length})`);
}

/* ---------- Marketing logs ---------- */

/** Table rows `| a | b | ... |` of a markdown log, as cell arrays. */
function rows(text: string): { line: string; cells: string[] }[] {
  return text.split('\n')
    .filter((l) => /^\| \d{4}-\d{2}-\d{2} \|/.test(l))
    .map((line) => ({ line, cells: line.split('|').slice(1, -1).map((c) => c.trim()) }));
}

function migrateMarketing() {
  const articleLog = join(MKT, 'article-log.md');
  if (existsSync(articleLog)) {
    for (const r of rows(read(articleLog))) write(join(MKT, 'article-log', `${r.cells[0]}-${r.cells[2]}.md`), `${r.line}\n`);
    rmSync(articleLog);
    done.push('article-log');
  }
  const scorecardLog = join(MKT, 'scorecard-log.md');
  if (existsSync(scorecardLog)) {
    const seen: Record<string, number> = {};
    for (const r of rows(read(scorecardLog))) {
      const key = `${r.cells[0]}-${slugify(r.cells[1], 2)}-${slugify(r.cells[2], 3)}`;
      seen[key] = (seen[key] ?? 0) + 1;
      write(join(MKT, 'scorecard-log', `${key}${seen[key] > 1 ? `-${seen[key]}` : ''}.md`), `${r.line}\n`);
    }
    rmSync(scorecardLog);
    done.push('scorecard-log');
  }
  const visibilityLog = join(MKT, 'visibility-log.md');
  if (existsSync(visibilityLog)) {
    const parts = read(visibilityLog).split(/^(?=## \d{4}-\d{2}-\d{2})/m).slice(1);
    for (const p of parts) write(join(MKT, 'visibility-log', `${p.slice(3, 13)}.md`), `${p.trimEnd()}\n`);
    rmSync(visibilityLog);
    done.push(`visibility-log (${parts.length})`);
  }
  const topics = join(MKT, 'topic-ideas.md');
  if (existsSync(topics)) {
    const lines = read(topics).split('\n');
    const notes: string[] = [];
    let latest = '';
    for (const line of lines) {
      const m = line.match(/^- \[( |x)\] (.*)$/);
      if (!m) {
        if (line.startsWith('# Topic ideas') || line.startsWith('Search-gap and article-lead topics')) continue;
        notes.push(line);
        continue;
      }
      const added = line.match(/added (\d{4}-\d{2}-\d{2})/)?.[1] ?? 'undated';
      if (added > latest && added !== 'undated') latest = added;
      write(join(MKT, 'topic-ideas', `${added}-${slugify(m[2].split('|')[0])}.md`), `${line}\n`);
    }
    const noteText = notes.join('\n').trim();
    if (noteText) write(join(MKT, 'topic-ideas', `notes-${latest || 'undated'}.md`), `${noteText}\n`);
    rmSync(topics);
    done.push('topic-ideas');
  }
}

await migrateBlog();
migrateRoi();
migrateAudits();
migrateWhiteLabel();
migrateMarketing();
console.log(done.length ? `migrated: ${done.join(', ')}` : 'nothing to migrate');
