#!/usr/bin/env node
// Builds the content registries from one-file-per-entry directories, so that
// two PRs adding content never edit the same file (and never conflict).
//
//   src/content/blog/<slug>.md                     -> generated/blog-meta.ts, generated/blog-content.ts
//   src/content/roi/<slug>.ts       (default export) -> generated/roi.ts
//   src/content/audits/<slug>.json                   -> generated/audits.ts
//   src/app/(whitelabel)/_config/banks/<slug>.ts     -> generated/whitelabel.ts
//
// Output goes to src/content/generated/ (gitignored). Runs before dev, build,
// typecheck, lint and test (package.json, vitest globalSetup). Plain Node, no
// dependencies, so it runs anywhere the repo does.
//
// Usage: node scripts/gen-content.mjs [--check]   (--check: validate only)

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'src');
const OUT = join(SRC, 'content', 'generated');
const CHECK_ONLY = process.argv.includes('--check');

const errors = [];
const fail = (file, msg) => errors.push(`${relative(ROOT, file)}: ${msg}`);

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ISO = /^\d{4}-\d{2}-\d{2}$/;
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function listDir(dir, ext) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((f) => f.endsWith(ext) && !f.startsWith('_'))
    .sort()
    .map((f) => join(dir, f));
}

function validIso(v) {
  if (!ISO.test(v)) return false;
  const d = new Date(`${v}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === v;
}

// 2026-11-30 -> 'November 30, 2026'
function longDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

// 2026-11-30 -> 'November 2026'
function monthYear(iso) {
  const [y, m] = iso.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
}

/**
 * Front matter: `key: value` lines between `---` fences. A value that starts
 * with " [ { or is true/false/a number is parsed as JSON; anything else is a
 * plain string.
 */
export function parseFrontMatter(raw, file) {
  const text = raw.replace(/\r\n/g, '\n');
  const m = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) {
    fail(file, 'missing front matter (--- fences)');
    return null;
  }
  const meta = {};
  for (const line of m[1].split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    const i = line.indexOf(':');
    if (i < 1) {
      fail(file, `bad front matter line: ${line}`);
      continue;
    }
    const key = line.slice(0, i).trim();
    const rawValue = line.slice(i + 1).trim();
    let value = rawValue;
    if (/^["[{]/.test(rawValue) || /^(true|false|-?\d+(\.\d+)?)$/.test(rawValue)) {
      try {
        value = JSON.parse(rawValue);
      } catch {
        fail(file, `${key}: not valid JSON: ${rawValue}`);
      }
    }
    if (key in meta) fail(file, `${key}: set twice`);
    meta[key] = value;
  }
  return { meta, body: m[2] };
}

/* ---------- Blog ---------- */

const CATEGORIES = ['bank', 'fintech', 'guide', 'platform', 'denovo', 'creditunion'];
const STATUSES = ['published', 'draft', 'retired'];
const BLOG_KEYS = {
  title: 'string', description: 'string', indexDescription: 'string',
  publishedOn: 'date', updatedOn: 'date', listedOn: 'date', listMonth: 'string',
  readTime: 'string', category: 'string', status: 'string', note: 'string',
  auditSlug: 'string', featured: 'boolean', glossary: 'array',
};
const BLOG_REQUIRED = ['title', 'description', 'publishedOn', 'readTime', 'category', 'status'];

function buildBlog() {
  const dir = join(SRC, 'content', 'blog');
  const posts = [];
  const content = {};
  for (const file of listDir(dir, '.md')) {
    const slug = basename(file, '.md');
    if (!SLUG.test(slug)) fail(file, 'file name must be a lowercase-hyphenated slug');
    const parsed = parseFrontMatter(readFileSync(file, 'utf8'), file);
    if (!parsed) continue;
    const { meta, body } = parsed;
    for (const key of Object.keys(meta)) {
      const type = BLOG_KEYS[key];
      if (!type) {
        fail(file, `unknown key "${key}" (allowed: ${Object.keys(BLOG_KEYS).join(', ')})`);
        continue;
      }
      const v = meta[key];
      if (type === 'date' && !(typeof v === 'string' && validIso(v))) fail(file, `${key}: must be a YYYY-MM-DD date, got ${JSON.stringify(v)}`);
      if (type === 'string' && (typeof v !== 'string' || !v.trim())) fail(file, `${key}: must be a non-empty string`);
      if (type === 'boolean' && typeof v !== 'boolean') fail(file, `${key}: must be true or false`);
      if (type === 'array' && !(Array.isArray(v) && v.every((x) => typeof x === 'string' && SLUG.test(x)))) fail(file, `${key}: must be a JSON array of slugs`);
    }
    for (const key of BLOG_REQUIRED) if (meta[key] === undefined) fail(file, `missing required key "${key}"`);
    if (meta.category !== undefined && !CATEGORIES.includes(meta.category)) fail(file, `category must be one of ${CATEGORIES.join(', ')}`);
    if (meta.status !== undefined && !STATUSES.includes(meta.status)) fail(file, `status must be one of ${STATUSES.join(', ')}`);
    if (!body.trim()) fail(file, 'empty article body');
    if (!validIso(meta.publishedOn ?? '')) continue;
    posts.push({
      slug,
      title: meta.title,
      description: meta.description,
      ...(meta.indexDescription ? { indexDescription: meta.indexDescription } : {}),
      publishedOn: meta.publishedOn,
      publishedDate: longDate(meta.publishedOn),
      ...(meta.updatedOn ? { updatedOn: meta.updatedOn, updatedDate: longDate(meta.updatedOn) } : {}),
      listedOn: meta.listedOn ?? meta.publishedOn,
      listMonth: meta.listMonth ?? monthYear(meta.publishedOn),
      readTime: meta.readTime,
      category: meta.category,
      status: meta.status,
      ...(meta.note ? { note: meta.note } : {}),
      ...(meta.auditSlug ? { auditSlug: meta.auditSlug } : {}),
      ...(meta.featured ? { featured: true } : {}),
      glossary: meta.glossary ?? [],
    });
    content[slug] = body.replace(/^\n+/, '\n');
  }
  // Newest first: the order of the blog listing, RSS and related-article rotation.
  posts.sort((a, b) =>
    b.listedOn.localeCompare(a.listedOn) || b.publishedOn.localeCompare(a.publishedOn) || a.slug.localeCompare(b.slug));
  return { posts, content };
}

/* ---------- Module registries (one file per entry) ---------- */

function registry(dir, ext, file) {
  const files = listDir(dir, ext);
  const rel = (f) => {
    let p = relative(OUT, f).replace(/\\/g, '/');
    if (!p.startsWith('.')) p = `./${p}`;
    return ext === '.json' ? p : p.slice(0, -ext.length);
  };
  for (const f of files) if (!SLUG.test(basename(f, ext))) fail(f, 'file name must be a lowercase-hyphenated slug');
  const imports = files.map((f, i) => `import e${i} from '${rel(f)}';`).join('\n');
  return { files, imports, list: files.map((_, i) => `e${i}`).join(', '), file };
}

const HEADER = '// Generated by scripts/gen-content.mjs. Do not edit: change the source files and rerun it.\n/* eslint-disable */\n';

function main() {
  const { posts, content } = buildBlog();

  const roi = registry(join(SRC, 'content', 'roi'), '.ts', 'roi.ts');
  const audits = registry(join(SRC, 'content', 'audits'), '.json', 'audits.ts');
  const wl = registry(join(SRC, 'app', '(whitelabel)', '_config', 'banks'), '.ts', 'whitelabel.ts');

  // Each registry entry's slug must match its file name, so a file can't
  // silently shadow another entry.
  for (const f of audits.files) {
    try {
      const slug = JSON.parse(readFileSync(f, 'utf8')).slug;
      if (slug !== basename(f, '.json')) fail(f, `slug "${slug}" does not match the file name`);
    } catch (err) {
      fail(f, `invalid JSON: ${err.message}`);
    }
  }
  for (const f of [...roi.files, ...wl.files]) {
    const m = readFileSync(f, 'utf8').match(/\n\s*slug:\s*'([^']+)'/);
    if (!m || m[1] !== basename(f, '.ts')) fail(f, `slug ${m ? `"${m[1]}"` : '(not found)'} does not match the file name`);
    if (!/export default /.test(readFileSync(f, 'utf8'))) fail(f, 'needs a default export');
  }

  if (errors.length) {
    console.error(`gen-content: ${errors.length} problem(s):\n  ${errors.join('\n  ')}`);
    process.exit(1);
  }
  if (CHECK_ONLY) {
    console.log(`gen-content: ok (${posts.length} posts, ${roi.files.length} ROI, ${audits.files.length} audits, ${wl.files.length} white-label)`);
    return;
  }

  mkdirSync(OUT, { recursive: true });
  const write = (name, text) => {
    const path = join(OUT, name);
    // Skip unchanged files so watchers and incremental builds stay quiet.
    if (existsSync(path) && readFileSync(path, 'utf8') === text) return;
    writeFileSync(path, text);
  };
  write('blog-meta.ts', `${HEADER}import type { PostMeta } from '../types';\n\nexport const POSTS: PostMeta[] = ${JSON.stringify(posts, null, 1)};\n`);
  write('blog-content.ts', `${HEADER}export const CONTENT: Record<string, string> = ${JSON.stringify(content, null, 1)};\n`);
  write('roi.ts', `${HEADER}import type { BankRoiInput } from '../../app/(marketing)/roi/roi-data';\n${roi.imports}\n\nexport const ROI_ENTRIES: BankRoiInput[] = [${roi.list}];\n`);
  write('audits.ts', `${HEADER}import type { AuditContent } from '../../app/(whitelabel)/_config/audit-data';\n${audits.imports}\n\nexport const AUDIT_ENTRIES = [${audits.list}] as unknown as AuditContent[];\n`);
  write('whitelabel.ts', `${HEADER}import type { WhiteLabelConfig } from '../../app/(whitelabel)/_config/types';\n${wl.imports}\n\nexport const WL_ENTRIES: WhiteLabelConfig[] = [${wl.list}];\n`);
  console.log(`gen-content: ${posts.length} posts, ${roi.files.length} ROI, ${audits.files.length} audits, ${wl.files.length} white-label`);
}

main();
