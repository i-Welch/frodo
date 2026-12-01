// Prints the ref a scheduled job should branch from, so it builds on its own
// unmerged work instead of conflicting with it.
//
// Jobs that rewrite the same data every run (scorecards, visibility checks,
// De Novo Watch) used to branch from master while last run's PR was still
// open. Both PRs then changed the same lines, and whichever merged second was
// stuck. Starting from the newest open PR of the same kind stacks the new run
// on it; auto-publish merges the stack bottom-up (a stacked PR waits for its
// base to merge).
//
// Usage: bun automation/base-branch.ts <branch-prefix>     e.g. scorecards/
//   git fetch origin && git checkout -b scorecards/2026-12-03 "$(bun automation/base-branch.ts scorecards/)"
// Prints origin/<branch> of the newest open PR whose head branch starts with
// the prefix, or origin/master when there is none.

import { execFileSync } from 'node:child_process';

const prefix = process.argv[2];
if (!prefix) {
  console.error('usage: bun automation/base-branch.ts <branch-prefix>');
  process.exit(2);
}

const open: { headRefName: string; createdAt: string }[] = JSON.parse(
  execFileSync('gh', ['pr', 'list', '--state', 'open', '--limit', '100', '--json', 'headRefName,createdAt'], { encoding: 'utf8' }),
);
const newest = open
  .filter((pr) => pr.headRefName.startsWith(prefix))
  .sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt))[0];

if (newest) {
  execFileSync('git', ['fetch', '-q', 'origin', newest.headRefName], { stdio: 'ignore' });
  console.log(`origin/${newest.headRefName}`);
} else {
  console.log('origin/master');
}
