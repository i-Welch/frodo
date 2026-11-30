// Auto-publisher for /article PRs. Run hourly (see register-tasks.ps1).
//
// 1. Merges open PRs labeled `auto-publish` once they are 12h old, CI is green,
//    and the PR is mergeable, from 10am ET on weekdays (later runs until 4pm
//    catch a delayed one). Close the PR or remove the label to stop it.
//    - A PR that publishes an article waits for that article's own date
//      (`publishedOn`/`listedOn`), or for a `Publish-On: YYYY-MM-DD` line in
//      its description, so it can be labeled as soon as it is opened.
//    - A PR stacked on another open PR (its branch contains that PR's head)
//      waits for that PR to merge first.
//    - Content lives one file per entry (dashboard/scripts/gen-content.mjs),
//      so PRs rarely touch the same file. When one does conflict, master is
//      merged in and both-sides-inserted conflicts are kept (merge-lists.ts);
//      a branch on the pre-Nov-2026 shared-list layout is converted first.
// 2. For each LinkedIn queue file on master (marketing/linkedin/queue/<slug>.md)
//    not yet posted, waits until the article URL returns 200, then posts it to
//    the RAVEN company page and records it in the local posted log. A queue
//    file with `notBefore: YYYY-MM-DD` (the follow-up post /article writes)
//    waits until that date. Each post goes out with one of the graphic
//    variants in graphics.ts (A/B rotation), tagged as utm_content.
//
// LinkedIn credentials live outside the repo in %USERPROFILE%\.raven\linkedin.env:
//   LINKEDIN_ACCESS_TOKEN=...      (w_organization_social scope)
//   LINKEDIN_ORG_ID=12345678       (numeric id of the company page)
//   LINKEDIN_VERSION=202609        (optional, YYYYMM)
// Without them, posts go through the signed-in Edge profile instead
// (linkedin-browser.ts). With neither, queued posts wait.
//
// 3. Pings IndexNow once for each newly live article (Bing, Yandex, ...).
// 4. For each claimed free-audit request (see audit-requests.ts), emails the
//    requester once https://reportraven.tech/audit/<slug> returns 200, then
//    sends one check-in email 5 days after delivery.
//
// Usage: bun automation/auto-publish.ts [--dry-run]
//        bun automation/auto-publish.ts --post-now <queue-slug>   (post one queued LinkedIn post now)

import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { browserReady, composeBrowserText, postViaBrowser } from './linkedin-browser';
import { altText, loadAbLog, pickVariant, recordVariant, renderGraphic, type GraphicVariant } from './graphics';
import { auditQueueReady, listAuditRequests, sendAuditFollowUp, setAuditStatus, siteUrl } from './audit-requests';
import { changedSitemapUrls, pingIndexNow } from './indexnow';
import { alertFounder } from './alert';
import {
  easternDate,
  postSchedule,
  postingSlotOpen,
  publishWindowOpen,
  scheduledDate,
  supersedingPullRequest,
  type PullRequestRef,
} from './publish-schedule';
import { ravenApi, siteHeaders } from './raven-api';
import { fetchPageVisits, hotAccounts } from './warm-accounts';
import { keepBothInsertions } from './merge-lists';
import { getAudit } from '../dashboard/src/app/(whitelabel)/_config/audit-data';

const REPO = resolve(import.meta.dir, '..');
const STATE_DIR = join(homedir(), '.raven');
const POSTED_LOG = join(STATE_DIR, 'linkedin-posted.json');
const LINKEDIN_ENV = join(STATE_DIR, 'linkedin.env');
const INDEXNOW_LOG = join(STATE_DIR, 'indexnow-pinged.json');
const SITEMAP_STATE = join(STATE_DIR, 'indexnow-sitemap.json');
const LABEL = 'auto-publish';
// 12h keeps a night to review, and an article a missed-run retry opens in the
// afternoon still goes out at the next 10am.
const DELAY_HOURS = 12;
// After a merge, Vercel takes a few minutes to deploy; wait this long for the
// article URL before leaving its launch post to the next run.
const DEPLOY_WAIT_MS = 15 * 60_000;
const DRY_RUN = process.argv.includes('--dry-run');

function log(msg: string) {
  console.log(`[${new Date().toISOString()}] ${msg}`);
}

function run(cmd: string, args: string[]): string {
  return execFileSync(cmd, args, { cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}

/* ---------- Step 1: merge PRs past the review window ---------- */

interface PullRequest {
  number: number;
  title: string;
  headRefName: string;
  headRefOid: string;
  createdAt: string;
  mergeable: string;
  isDraft: boolean;
  body: string;
  files?: { path: string }[];
  labels: { name: string }[];
  statusCheckRollup: { conclusion?: string; state?: string; status?: string }[];
}

function checksGreen(pr: PullRequest): boolean {
  const checks = pr.statusCheckRollup ?? [];
  if (checks.length === 0) return false;
  return checks.every((c) => {
    const result = (c.conclusion ?? c.state ?? '').toUpperCase();
    return result === 'SUCCESS' || result === 'SKIPPED' || result === 'NEUTRAL';
  });
}

function checksFailed(pr: PullRequest): boolean {
  return (pr.statusCheckRollup ?? []).some((c) =>
    ['FAILURE', 'ERROR', 'TIMED_OUT', 'CANCELLED'].includes((c.conclusion ?? c.state ?? '').toUpperCase()),
  );
}

// Commits a PR branch merged in from another PR's branch that has since been
// squash-merged (a visibility check stacked on the previous week's, say).
// Master holds their changes under a different commit, so git sees the same
// lines inserted twice and conflicts with itself.
function squashMergedBases(branch: string): string[] {
  const secondParents = run('git', ['log', '--merges', '--format=%P', `origin/master..${branch}`])
    .split('\n')
    .flatMap((line) => line.split(' ').slice(1))
    .filter(Boolean);
  return secondParents.filter((sha) => {
    try {
      run('git', ['merge-base', '--is-ancestor', sha, 'origin/master']);
      return false; // a merge of master itself
    } catch {
      // Not on master: it came from another branch.
    }
    try {
      const merged = run('gh', ['api', `repos/i-Welch/frodo/commits/${sha}/pulls`, '--jq', '[.[] | select(.merged_at != null)] | length']);
      return Number(merged) > 0;
    } catch {
      return false;
    }
  });
}

// Re-merges one conflicted file with a squash-merged commit as the base instead
// of the real merge base. Master already has everything up to that commit, so
// only the edits made on top of it are left to apply. Null if it still conflicts.
function remergeOverSquash(file: string, bases: string[]): string | null {
  const dir = join(STATE_DIR, 'tmp', 'remerge');
  mkdirSync(dir, { recursive: true });
  const show = (rev: string) =>
    execFileSync('git', ['show', rev], { cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024 });
  for (const base of bases) {
    try {
      const [ours, baseFile, theirs] = ['ours', 'base', 'theirs'].map((name) => join(dir, name));
      writeFileSync(ours, show(`:2:${file}`));
      writeFileSync(baseFile, show(`${base}:${file}`));
      writeFileSync(theirs, show(`:3:${file}`));
      // Exits non-zero (and throws) when conflicts remain.
      return execFileSync('git', ['merge-file', '-p', ours, baseFile, theirs], {
        cwd: REPO, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 64 * 1024 * 1024,
      });
    } catch {
      // Not in that commit, or still conflicting: try the next base.
    }
  }
  return null;
}

// Scheduled PRs that overlap (an article and a draft release, say) conflict on
// the lists they both insert into. Merge master into the branch, keep both
// sides of each "both inserted here" conflict (merge-lists.ts), typecheck, and
// push; CI reruns and gates the result. Returns false when a conflict changed
// existing lines or the result does not typecheck.
function resolveConflicts(pr: PullRequest): boolean {
  const git = (...args: string[]) =>
    run('git', ['-c', 'user.name=RAVEN automation', '-c', 'user.email=isaac@reportraven.tech', '-c', 'merge.conflictStyle=diff3', '-c', 'rerere.enabled=false', ...args]);
  try {
    // Branches opened before .gitattributes dropped merge=union still carry it,
    // and a merge reads attributes from the branch it merges into.
    // info/attributes outranks .gitattributes, so force the text driver there.
    const attributes = resolve(REPO, git('rev-parse', '--git-path', 'info/attributes'));
    mkdirSync(dirname(attributes), { recursive: true });
    writeFileSync(attributes, '* merge=text\n');
    git('fetch', '-q', 'origin', 'master', pr.headRefName);
    git('checkout', '-q', '-B', 'auto-resolve', `origin/${pr.headRefName}`);
    const squashBases = squashMergedBases(`origin/${pr.headRefName}`);
    if (convertLegacyLayout(git)) log(`#${pr.number}: converted the branch to the one-file-per-entry layout`);
    try {
      git('merge', '--no-edit', 'origin/master');
    } catch {
      const conflicted = git('diff', '--name-only', '-z', '--diff-filter=U').split('\0').filter(Boolean);
      const converter = join(REPO, 'automation', 'migrate-legacy-content.ts');
      let masterIsLegacy = false;
      try {
        git('cat-file', '-e', 'origin/master:automation/migrate-legacy-content.ts');
      } catch {
        masterIsLegacy = true;
      }
      // The PR that introduces the new layout, against a master that gained
      // content in the old one: take master's side of every conflict, then
      // convert the result, which carries master's new content over.
      const layoutSwitch = masterIsLegacy && existsSync(converter);
      const resolved = conflicted.length > 0 && (layoutSwitch ? takeMasterThenConvert(git, conflicted, converter) : conflicted.every((file) => {
        const text = remergeOverSquash(file, squashBases) ?? keepBothInsertions(readFileSync(join(REPO, file), 'utf8'));
        if (text === null) return false;
        writeFileSync(join(REPO, file), text);
        git('add', '--', file);
        return true;
      }));
      if (!resolved) {
        git('merge', '--abort');
        return false;
      }
      git('commit', '-q', '--no-edit');
      try {
        execFileSync('bun', ['run', 'typecheck'], { cwd: join(REPO, 'dashboard'), stdio: 'ignore' });
      } catch {
        log(`#${pr.number}: merged master in but the result does not typecheck; not pushing`);
        return false;
      }
    }
    git('push', '-q', 'origin', `HEAD:${pr.headRefName}`);
    return true;
  } catch (err) {
    log(`#${pr.number}: conflict resolution failed: ${(err as Error).message.split('\n')[0]}`);
    return false;
  } finally {
    try {
      git('checkout', '-q', '-f', 'master');
      git('branch', '-q', '-D', 'auto-resolve');
    } catch {
      // The next scheduled run resets the clone anyway.
    }
  }
}

function takeMasterThenConvert(git: (...args: string[]) => string, conflicted: string[], converter: string): boolean {
  for (const file of conflicted) {
    try {
      git('checkout', '--theirs', '--', file);
      git('add', '--', file);
    } catch {
      git('rm', '-q', '--', file); // deleted on master
    }
  }
  run('bun', [converter, REPO]);
  git('add', '-A');
  return true;
}

// Branches opened before the one-file-per-entry layout (Nov 2026) still edit
// the old shared lists, which conflict with master's generated views. Run
// master's converter on the branch first: both sides then hold the same
// derived text, and only the PR's own new files are left to merge.
function convertLegacyLayout(git: (...args: string[]) => string): boolean {
  const legacy =
    /const articles: Record<string, Article> = \{\s*'/.test(readFileSync(join(REPO, 'dashboard/src/app/(marketing)/blog/[slug]/page.tsx'), 'utf8')) ||
    ['marketing/article-log.md', 'marketing/topic-ideas.md', 'marketing/scorecard-log.md', 'marketing/visibility-log.md',
      'dashboard/src/app/(whitelabel)/_config/bank-audits.json'].some((f) => existsSync(join(REPO, f)));
  if (!legacy) return false;
  const script = join(STATE_DIR, 'tmp', 'migrate-legacy-content.ts');
  mkdirSync(dirname(script), { recursive: true });
  writeFileSync(script, git('show', 'origin/master:automation/migrate-legacy-content.ts'));
  run('bun', [script, REPO]);
  git('add', '-A');
  git('commit', '-q', '-m', 'Convert to the one-file-per-entry content layout');
  return true;
}

// Open PRs whose head commit this PR's branch contains: it was stacked on
// them (scheduled jobs build on their own unmerged PR, see base-branch.ts),
// so it must not merge first and publish their changes early.
function stackedOn(pr: PullRequest, open: PullRequest[]): number[] {
  return open
    .filter((other) => other.number !== pr.number && other.headRefOid !== pr.headRefOid)
    .filter((other) => {
      try {
        run('git', ['merge-base', '--is-ancestor', other.headRefOid, pr.headRefOid]);
        return true;
      } catch {
        return false;
      }
    })
    .map((other) => other.number);
}

// Articles a PR publishes for the first time (new, or newly status: published),
// with their listing dates. A PR waits for the latest of these dates, so an
// article PR can be labeled the moment it is opened.
function newlyPublishedPosts(pr: PullRequest): { slug: string; date?: string }[] {
  return (pr.files ?? [])
    .map((f) => f.path)
    .filter((p) => /^dashboard\/src\/content\/blog\/[a-z0-9-]+\.md$/.test(p))
    .flatMap((path) => {
      let head: { status?: string; date?: string };
      try {
        head = postSchedule(run('git', ['show', `${pr.headRefOid}:${path}`]));
      } catch {
        return []; // deleted on the branch
      }
      if (head.status !== 'published') return [];
      try {
        if (postSchedule(run('git', ['show', `origin/master:${path}`])).status === 'published') return [];
      } catch {
        // new file
      }
      return [{ slug: path.split('/').pop()!.replace(/\.md$/, ''), date: head.date }];
    });
}

// GitHub recomputes mergeability after every push to master; right after a
// merge it reports UNKNOWN for a while. Wait for a real answer.
async function freshState(pr: PullRequest): Promise<PullRequest> {
  for (let attempt = 0; attempt < 12; attempt++) {
    const now: Pick<PullRequest, 'mergeable' | 'statusCheckRollup' | 'headRefOid'> = JSON.parse(
      run('gh', ['pr', 'view', String(pr.number), '--json', 'mergeable,statusCheckRollup,headRefOid']),
    );
    if (now.mergeable !== 'UNKNOWN') return { ...pr, ...now };
    await new Promise((r) => setTimeout(r, 10_000));
  }
  return pr;
}

// Returns how many PRs were merged.
async function mergeDuePullRequests(): Promise<number> {
  let merged = 0;
  const FIELDS = 'number,title,headRefName,headRefOid,createdAt,mergeable,isDraft,statusCheckRollup,body,files,labels';
  const open: PullRequest[] = JSON.parse(run('gh', ['pr', 'list', '--state', 'open', '--limit', '100', '--json', FIELDS]));
  const prs = open.filter((pr) => pr.labels.some((l) => l.name === LABEL));
  if (prs.length === 0) return 0;
  // Every open head, so stacked branches can be told apart.
  run('git', ['fetch', '-q', 'origin', 'master', ...open.map((pr) => pr.headRefName)]);
  const recentlyMerged: PullRequestRef[] = JSON.parse(
    run('gh', ['pr', 'list', '--state', 'merged', '--limit', '30', '--json', 'number,headRefName,createdAt']),
  );
  const today = easternDate(new Date());
  // Oldest first, so a stack's base is tried before the PRs built on it.
  prs.sort((a, b) => Date.parse(a.createdAt) - Date.parse(b.createdAt));
  for (let pr of prs) {
    const ageHours = (Date.now() - Date.parse(pr.createdAt)) / 3_600_000;
    const tag = `#${pr.number} "${pr.title}"`;
    const newer = supersedingPullRequest(pr, [...prs, ...recentlyMerged]);
    const bases = stackedOn(pr, open);
    const holdUntil = scheduledDate(pr.body, newlyPublishedPosts(pr));
    if (newer) {
      if (!DRY_RUN) {
        run('gh', ['pr', 'close', String(pr.number), '--delete-branch', '--comment',
          `Superseded by #${newer}, a newer update of the same page. Closed by auto-publish.`]);
      }
      log(`${tag}: superseded by #${newer}; ${DRY_RUN ? 'would close (dry run)' : 'closed'}`);
      continue;
    }
    if (pr.isDraft) {
      log(`${tag}: draft, skipping`);
      continue;
    }
    if (bases.length) {
      log(`${tag}: stacked on ${bases.map((n) => `#${n}`).join(', ')}; merges after ${bases.length > 1 ? 'they do' : 'it does'}`);
      continue;
    }
    if (merged > 0) pr = await freshState(pr);
    if (pr.mergeable === 'CONFLICTING' && !DRY_RUN && resolveConflicts(pr)) {
      log(`${tag}: merged master in to clear conflicts; waiting for CI`);
    } else if (holdUntil && holdUntil > today) {
      log(`${tag}: scheduled for ${holdUntil}`);
    } else if (ageHours < DELAY_HOURS) {
      log(`${tag}: ${ageHours.toFixed(1)}h old, merges at ${DELAY_HOURS}h`);
    } else if (pr.mergeable !== 'MERGEABLE') {
      log(`${tag}: not mergeable (${pr.mergeable}), needs attention`);
      if (pr.mergeable === 'CONFLICTING') {
        await alertFounder(`pr-${pr.number}-conflict`, `PR #${pr.number} has merge conflicts`,
          `${pr.title} is past its review window but conflicts with master, and the conflict is not one auto-publish can settle (two PRs changed the same lines). It will not auto-merge.
https://github.com/i-Welch/frodo/pull/${pr.number}`);
      }
    } else if (!checksGreen(pr)) {
      log(`${tag}: CI not green, waiting`);
      if (checksFailed(pr)) {
        await alertFounder(`pr-${pr.number}-ci`, `CI is failing on PR #${pr.number}`,
          `${pr.title} is past its review window but CI failed, so it will not auto-merge.
https://github.com/i-Welch/frodo/pull/${pr.number}/checks`);
      }
    } else if (publishWindowOpen(new Date())) {
      log(`${tag}: ready; waiting for the publish window (${publishWindowOpen(new Date())})`);
    } else if (DRY_RUN) {
      log(`${tag}: would merge (dry run)`);
    } else {
      try {
        run('gh', ['pr', 'merge', String(pr.number), '--squash', '--delete-branch']);
        log(`${tag}: merged`);
        merged++;
      } catch (err) {
        // A PR merged earlier in this run can leave this one conflicting before
        // GitHub's mergeable flag catches up. Clear the conflict now; it merges
        // on a later run once CI passes again.
        const msg = (err as Error).message;
        if (/merge conflicts|not mergeable|Base branch was modified/i.test(msg) && resolveConflicts(pr)) {
          log(`${tag}: conflicted with a PR merged this run; merged master in, waiting for CI`);
        } else {
          log(`${tag}: merge failed: ${msg.split('\n').slice(0, 2).join(' ')}`);
          await alertFounder(`pr-${pr.number}-merge`, `PR #${pr.number} did not merge`,
            `${pr.title} was ready to merge, but the merge failed:\n${msg}\nhttps://github.com/i-Welch/frodo/pull/${pr.number}`);
        }
      }
    }
  }
  return merged;
}

/* ---------- Step 2: post queued LinkedIn updates ---------- */

interface QueuedPost {
  slug: string;
  title: string;
  description: string;
  url: string;
  text: string;
  notBefore?: string;
  graphic?: string;
  stat?: string;
  statLabel?: string;
}

function readQueue(): QueuedPost[] {
  // Read from origin/master so only merged (published) articles are posted.
  run('git', ['fetch', '--quiet', 'origin', 'master']);
  let files: string[];
  try {
    files = run('git', ['ls-tree', '--name-only', 'origin/master', 'marketing/linkedin/queue/'])
      .split('\n')
      .filter((f) => f.endsWith('.md'));
  } catch {
    return [];
  }
  return files.map((file) => {
    const raw = run('git', ['show', `origin/master:${file}`]).replace(/\r\n/g, '\n');
    const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!match) throw new Error(`${file}: missing front matter`);
    const meta = Object.fromEntries(
      match[1].split('\n').map((line) => {
        const i = line.indexOf(':');
        return [line.slice(0, i).trim(), line.slice(i + 1).trim()];
      }),
    );
    return {
      slug: meta.slug,
      title: meta.title,
      description: meta.description,
      url: meta.url,
      text: match[2].trim(),
      notBefore: meta.notBefore || undefined,
      graphic: meta.graphic || undefined,
      stat: meta.stat || undefined,
      statLabel: meta.statLabel || undefined,
    };
  });
}

function loadPosted(): Record<string, string> {
  if (!existsSync(POSTED_LOG)) return {};
  return JSON.parse(readFileSync(POSTED_LOG, 'utf8'));
}

function savePosted(posted: Record<string, string>) {
  mkdirSync(STATE_DIR, { recursive: true });
  writeFileSync(POSTED_LOG, JSON.stringify(posted, null, 2));
}

function loadLinkedInEnv(): Record<string, string> | null {
  if (!existsSync(LINKEDIN_ENV)) return null;
  const env = Object.fromEntries(
    readFileSync(LINKEDIN_ENV, 'utf8')
      .split(/\r?\n/)
      .filter((l) => l.includes('=') && !l.trim().startsWith('#'))
      .map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()]),
  );
  return env.LINKEDIN_ACCESS_TOKEN && env.LINKEDIN_ORG_ID ? env : null;
}

// LinkedIn's "little text" format reserves these characters in commentary.
// Hashtags become {hashtag|\#|Tag} templates so they render as real hashtags.
export function toLittleText(text: string): string {
  // split() with a capture group puts the hashtags at odd indexes.
  return text
    .split(/(#[A-Za-z]\w*)/)
    .map((part, i) =>
      i % 2 === 1 ? `{hashtag|\\#|${part.slice(1)}}` : part.replace(/[\\|{}@[\]()<>#*_~]/g, (c) => `\\${c}`),
    )
    .join('');
}

async function isLive(url: string): Promise<boolean> {
  try {
    const res = await fetch(url, { method: 'GET', redirect: 'follow', headers: siteHeaders() });
    return res.status === 200;
  } catch {
    return false;
  }
}

// LinkedIn's in-app browser often drops the referrer, so untagged clicks land
// in Vercel Analytics as direct traffic. Tag the posted link instead; the
// article's canonical URL stays untagged, and isLive/IndexNow use post.url.
// utm_content carries the graphic variant for the A/B comparison.
function linkedInUrl(post: QueuedPost, variant: GraphicVariant): string {
  const u = new URL(post.url);
  u.searchParams.set('utm_source', 'linkedin');
  u.searchParams.set('utm_medium', 'social');
  u.searchParams.set('utm_campaign', post.slug);
  u.searchParams.set('utm_content', variant);
  return u.toString();
}

function linkedInHeaders(env: Record<string, string>): Record<string, string> {
  return {
    Authorization: `Bearer ${env.LINKEDIN_ACCESS_TOKEN}`,
    'Content-Type': 'application/json',
    'LinkedIn-Version': env.LINKEDIN_VERSION || '202609',
    'X-Restli-Protocol-Version': '2.0.0',
  };
}

// Images / Documents API: register the upload, PUT the bytes, then post with
// the returned URN. A carousel PDF goes up as a document.
async function uploadMedia(env: Record<string, string>, path: string): Promise<string> {
  const kind = path.endsWith('.pdf') ? 'documents' : 'images';
  const init = await fetch(`https://api.linkedin.com/rest/${kind}?action=initializeUpload`, {
    method: 'POST',
    headers: linkedInHeaders(env),
    body: JSON.stringify({ initializeUploadRequest: { owner: `urn:li:organization:${env.LINKEDIN_ORG_ID}` } }),
  });
  if (!init.ok) throw new Error(`LinkedIn ${kind} init ${init.status}: ${await init.text()}`);
  const { value } = (await init.json()) as { value: { uploadUrl: string; image?: string; document?: string } };
  const put = await fetch(value.uploadUrl, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${env.LINKEDIN_ACCESS_TOKEN}` },
    body: readFileSync(path),
  });
  if (!put.ok) throw new Error(`LinkedIn ${kind} upload ${put.status}: ${await put.text()}`);
  return (value.image ?? value.document)!;
}

// An image or document post can't also carry a link card, so its link goes in the text.
async function postToLinkedIn(
  env: Record<string, string>,
  post: QueuedPost,
  variant: GraphicVariant,
  image: string | null,
): Promise<string> {
  const url = linkedInUrl(post, variant);
  const content = image && variant !== 'link'
    ? variant === 'carousel'
      ? { media: { id: await uploadMedia(env, image), title: altText(variant, post) } }
      : { media: { id: await uploadMedia(env, image), altText: altText(variant, post) } }
    : { article: { source: url, title: post.title, description: post.description } };
  const res = await fetch('https://api.linkedin.com/rest/posts', {
    method: 'POST',
    headers: linkedInHeaders(env),
    body: JSON.stringify({
      author: `urn:li:organization:${env.LINKEDIN_ORG_ID}`,
      commentary: toLittleText(image ? composeBrowserText(post.text, url) : post.text),
      visibility: 'PUBLIC',
      distribution: { feedDistribution: 'MAIN_FEED', targetEntities: [], thirdPartyDistributionChannels: [] },
      content,
      lifecycleState: 'PUBLISHED',
      isReshareDisabledByAuthor: false,
    }),
  });
  if (res.status !== 201) {
    throw new Error(`LinkedIn ${res.status}: ${await res.text()}`);
  }
  return res.headers.get('x-restli-id') ?? 'posted';
}

async function waitUntilLive(url: string, maxMs: number): Promise<boolean> {
  const deadline = Date.now() + maxMs;
  while (!(await isLive(url))) {
    if (Date.now() >= deadline) return false;
    await new Promise((r) => setTimeout(r, 30_000));
  }
  return true;
}

// When a queue file landed on master (unix seconds); newest posts go first.
function queuedAt(slug: string): number {
  try {
    return Number(run('git', ['log', '-1', '--format=%ct', 'origin/master', '--', `marketing/linkedin/queue/${slug}.md`])) || 0;
  } catch {
    return 0;
  }
}

// `only`: post that one queued slug now, ignoring the posting window, the gap
// since the last post and the queue order (bun automation/auto-publish.ts --post-now <slug>).
async function postQueued(justMerged: boolean, only?: string) {
  const queue = readQueue();
  const posted = loadPosted();
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
  // Launch posts before follow-ups, newest first within each, so a new
  // article's post (often time-sensitive news) goes out with the article
  // instead of waiting behind an older backlog.
  const isFollowup = (slug: string) => Number(slug.endsWith('-followup'));
  const pending = queue
    .filter((p) => !posted[p.slug] && (only ? p.slug === only : !p.notBefore || p.notBefore <= today))
    .map((p) => ({ post: p, at: queuedAt(p.slug) }))
    .sort((a, b) => isFollowup(a.post.slug) - isFollowup(b.post.slug) || b.at - a.at)
    .map((x) => x.post);
  if (only && pending.length === 0) {
    log(`${only}: not in the queue on master, or already posted`);
    return;
  }
  if (pending.length === 0) return;

  const last = Object.values(posted)
    .map((v) => Date.parse(v.split(' ')[0]))
    .filter((t) => !Number.isNaN(t))
    .sort((a, b) => b - a)[0];
  const closed = only ? undefined : postingSlotOpen(new Date(), last ? new Date(last) : undefined);
  if (closed) {
    log(`${pending.length} LinkedIn post(s) queued; waiting (${closed})`);
    return;
  }

  const env = loadLinkedInEnv();
  if (!env && !browserReady()) {
    log(`${pending.length} LinkedIn post(s) queued; no API token or browser setup (see linkedin-browser.ts), skipping`);
    return;
  }
  for (const post of pending) {
    const launch = justMerged && !post.slug.endsWith('-followup');
    if (!(await (launch ? waitUntilLive(post.url, DEPLOY_WAIT_MS) : isLive(post.url)))) {
      log(`${post.slug}: ${post.url} not live yet, will retry`);
      continue;
    }
    const variant = pickVariant(post, loadAbLog());
    if (DRY_RUN) {
      log(`${post.slug}: would post to LinkedIn via ${env ? 'API' : 'browser'} with graphic ${variant} (dry run)`);
      continue;
    }
    try {
      const image = variant === 'link' ? null : await renderGraphic(variant, post);
      let id = 'browser';
      if (env) id = await postToLinkedIn(env, post, variant, image);
      else {
        const documentTitle = variant === 'carousel' ? altText(variant, post) : undefined;
        await postViaBrowser(post.text, linkedInUrl(post, variant), { submit: true, image, documentTitle });
      }
      posted[post.slug] = `${new Date().toISOString()} ${id}`;
      savePosted(posted);
      recordVariant(post, variant);
      log(`${post.slug}: posted to LinkedIn (${id}, graphic ${variant})`);
      break;
    } catch (err) {
      log(`${post.slug}: ${(err as Error).message}`);
      await alertFounder('linkedin', 'LinkedIn post failed',
        `Could not post "${post.title}" to the company page: ${(err as Error).message}

If the session expired, sign in again with: bun automation/linkedin-browser.ts login
The post retries every hour.`);
    }
  }
}

/* ---------- Step 3: IndexNow for newly live articles ---------- */

async function pingNewArticles() {
  const pinged: Record<string, string> = existsSync(INDEXNOW_LOG) ? JSON.parse(readFileSync(INDEXNOW_LOG, 'utf8')) : {};
  // Follow-up posts reuse an article URL that was already pinged. A launch post
  // can carry notBefore too (staggered releases) and still needs its ping.
  for (const post of readQueue().filter((p) => !pinged[p.slug] && !p.slug.endsWith('-followup'))) {
    if (!(await isLive(post.url))) continue;
    if (DRY_RUN) {
      log(`${post.slug}: would ping IndexNow (dry run)`);
      continue;
    }
    try {
      await pingIndexNow([post.url, `${siteUrl()}/blog`, `${siteUrl()}/blog/feed.xml`]);
      pinged[post.slug] = new Date().toISOString();
      mkdirSync(STATE_DIR, { recursive: true });
      writeFileSync(INDEXNOW_LOG, JSON.stringify(pinged, null, 2));
      log(`${post.slug}: pinged IndexNow`);
    } catch (err) {
      log(`${post.slug}: ${(err as Error).message}`);
    }
  }
}

// Any sitemap URL that is new or has a new lastmod (tracker updates, released
// drafts, glossary and solution edits) gets pinged once it is live.
async function pingSitemapChanges() {
  const res = await fetch(`${siteUrl()}/sitemap.xml`, { headers: siteHeaders(), signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error(`sitemap ${res.status}`);
  const first = !existsSync(SITEMAP_STATE);
  const seen: Record<string, string> = first ? {} : JSON.parse(readFileSync(SITEMAP_STATE, 'utf8'));
  const { changed, next } = changedSitemapUrls(await res.text(), seen);
  // The first run only records the baseline: every URL was submitted by hand once.
  if (!first && changed.length > 0) {
    if (DRY_RUN) {
      log(`would ping IndexNow for ${changed.length} changed sitemap URL(s) (dry run)`);
      return;
    }
    await pingIndexNow(changed.slice(0, 10_000));
    log(`pinged IndexNow for ${changed.length} changed sitemap URL(s)`);
  }
  if (DRY_RUN) return;
  mkdirSync(STATE_DIR, { recursive: true });
  writeFileSync(SITEMAP_STATE, JSON.stringify(next, null, 2));
}

/* ---------- Step 4: deliver finished audits ---------- */

async function deliverAudits() {
  if (!auditQueueReady()) return;
  const claimed = (await listAuditRequests('in_progress')).filter((r) => r.auditSlug);
  for (const req of claimed) {
    const url = `${siteUrl()}/audit/${req.auditSlug}`;
    const tag = `audit ${req.auditSlug} for ${req.bank ?? req.email}`;
    if (!(await isLive(url))) {
      log(`${tag}: ${url} not live yet, will retry`);
    } else if (DRY_RUN) {
      log(`${tag}: would email the requester (dry run)`);
    } else {
      try {
        await setAuditStatus({ id: req.id, status: 'delivered' });
        log(`${tag}: delivered`);
        await pingIndexNow([url]).catch((err) => log(`${tag}: ${(err as Error).message}`));
      } catch (err) {
        log(`${tag}: ${(err as Error).message}`);
      }
    }
  }
}

async function followUpAudits() {
  if (!auditQueueReady()) return;
  const due = (await listAuditRequests('delivered')).filter(
    (r) => !r.followUpSentAt && r.statusUpdatedAt && Date.now() - Date.parse(r.statusUpdatedAt) >= 5 * 86_400_000,
  );
  for (const req of due) {
    const tag = `audit ${req.auditSlug} for ${req.bank ?? req.email}`;
    if (DRY_RUN) {
      log(`${tag}: would send the follow-up (dry run)`);
      continue;
    }
    try {
      await sendAuditFollowUp(req.id);
      log(`${tag}: follow-up sent`);
    } catch (err) {
      log(`${tag}: ${(err as Error).message}`);
    }
  }
}

/* ---------- Same-day alert: a bank is looking at its audit or demo ---------- */

// Three or more visitors in a day across one bank's audit and demo usually
// means it is being passed around inside the bank: worth a same-day call.
const HOT_VISITORS = 3;

async function warmAccountAlerts() {
  // Once a day, at the 9:05 ET run; alertFounder also caps each bank to one a day.
  const hourEt = Number(new Date().toLocaleString('en-US', { timeZone: 'America/New_York', hour: 'numeric', hour12: false }));
  if (hourEt !== 9 && !DRY_RUN) return;
  const hot = hotAccounts(fetchPageVisits(new Date(Date.now() - 86_400_000), REPO), HOT_VISITORS);
  for (const h of hot) {
    const name = getAudit(h.slug)?.bankName ?? h.slug;
    const detail = `${h.audit + h.demo} visitors in the past 24h (audit ${h.audit}, demo ${h.demo}).`;
    if (DRY_RUN) {
      log(`would alert: ${name} ${detail}`);
      continue;
    }
    await alertFounder(`warm-${h.slug}`, `${name} is looking at its RAVEN audit`,
      `${detail}\n\nAudit: ${siteUrl()}/audit/${h.slug}\nDemo: ${siteUrl()}/wl/${h.slug}\n\nLikely people at ${name} sharing it internally. A same-day note or call while it is fresh.`);
    log(`warm account alert: ${name} (${detail})`);
  }
}

// Bank tracker: emails visitors who asked to follow a bank once its next call
// report posts. The server skips quarters already sent, so daily is safe.
async function bankTrackerUpdates() {
  const hourEt = Number(new Date().toLocaleString('en-US', { timeZone: 'America/New_York', hour: 'numeric', hour12: false }));
  if (hourEt !== 10 && !DRY_RUN) return;
  try {
    const result = await ravenApi('/bank-tracker/send', { method: 'POST', body: JSON.stringify(DRY_RUN ? { dryRun: true } : {}) });
    log(`bank tracker: ${JSON.stringify(result)}`);
  } catch (err) {
    const msg = (err as Error).message;
    log(`bank tracker step failed: ${msg.split('\n')[0]}`);
    // 404: this clone's code is ahead of the deployed site (the route ships in the same merge).
    if (DRY_RUN || / 404: /.test(msg)) return;
    await alertFounder('bank-tracker', 'Bank tracker emails did not send', msg);
  }
}

/* ---------- Missed scheduled runs ---------- */

// run-article.ps1 writes ~/.raven/missed-runs/<logName>.json when the Claude
// usage limit skips a run. Retry each one at most every 3 hours during the ET
// workday, give up after 48 hours, and let a successful run delete the marker.
const MISSED_DIR = join(STATE_DIR, 'missed-runs');
// Runs start hourly with a few seconds of jitter, so allow 10 minutes of slack:
// a retry at 18:05:13 must not block the 21:05:06 run.
const RETRY_GAP_MS = 3 * 3_600_000 - 10 * 60_000;
const GIVE_UP_MS = 48 * 3_600_000;

type MissedRun = { prompt: string; cloneName: string; port: number; logName: string; missedAt: string; lastRetryAt?: string };

function retryMissedRuns(): void {
  if (!existsSync(MISSED_DIR) || process.platform !== 'win32') return;
  const hourEt = Number(new Date().toLocaleString('en-US', { timeZone: 'America/New_York', hour: 'numeric', hour12: false }));
  const logs = join(STATE_DIR, 'logs');
  for (const file of readdirSync(MISSED_DIR).filter((f) => f.endsWith('.json'))) {
    const path = join(MISSED_DIR, file);
    const run = JSON.parse(readFileSync(path, 'utf8').replace(/^\uFEFF/, '')) as MissedRun;
    const now = Date.now();
    if (now - Date.parse(run.missedAt) > GIVE_UP_MS) {
      rmSync(path);
      log(`missed run ${run.logName}: gave up after 48h`);
      continue;
    }
    if (hourEt < 8 || hourEt >= 18 || DRY_RUN) continue;
    if (run.lastRetryAt && now - Date.parse(run.lastRetryAt) < RETRY_GAP_MS) continue;
    // Skip while a run for the same task is still writing its log.
    const busy = existsSync(logs) && readdirSync(logs).some((f) => f.startsWith(`${run.logName}-`) && now - statSync(join(logs, f)).mtimeMs < 45 * 60_000);
    if (busy) continue;
    writeFileSync(path, JSON.stringify({ ...run, lastRetryAt: new Date(now).toISOString() }, null, 2));
    const nested = join(homedir(), 'projects', 'frodo', '.automation', run.cloneName);
    const cloneDir = existsSync(nested) ? nested : join(homedir(), 'projects', run.cloneName); // older layout
    const script = join(cloneDir, 'automation', 'run-article.ps1');
    spawn('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', script,
      '-Prompt', run.prompt, '-CloneName', run.cloneName, '-Port', String(run.port), '-LogName', run.logName],
      { detached: true, stdio: 'ignore', windowsHide: true }).unref();
    log(`missed run ${run.logName}: retrying "${run.prompt}"`);
  }
}

/* ---------- Main ---------- */

const POST_NOW = process.argv.indexOf('--post-now');

if (import.meta.main && POST_NOW >= 0) {
  const slug = process.argv[POST_NOW + 1];
  if (!slug) throw new Error('usage: bun automation/auto-publish.ts --post-now <queue-slug>');
  await postQueued(false, slug);
} else if (import.meta.main) {
  let merged = 0;
  try {
    merged = await mergeDuePullRequests();
  } catch (err) {
    log(`merge step failed: ${(err as Error).message}`);
    await alertFounder('merge-step', 'Auto-publish merge step failed', (err as Error).message);
  }
  await postQueued(merged > 0).catch((err) => log(`LinkedIn step failed: ${(err as Error).message}`));
  await pingNewArticles().catch((err) => log(`IndexNow step failed: ${(err as Error).message}`));
  await pingSitemapChanges().catch((err) => log(`IndexNow sitemap step failed: ${(err as Error).message}`));
  await deliverAudits().catch((err) => log(`audit delivery step failed: ${(err as Error).message}`));
  await followUpAudits().catch((err) => log(`audit follow-up step failed: ${(err as Error).message}`));
  await warmAccountAlerts().catch((err) => log(`warm account step skipped: ${(err as Error).message.split('\n')[0]}`));
  await bankTrackerUpdates();
  try {
    retryMissedRuns();
  } catch (err) {
    log(`missed-run retry step failed: ${(err as Error).message}`);
  }
  log('done');
}
