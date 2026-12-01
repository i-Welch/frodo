---
description: Add each covered bank's newest quarterly results to its article, ROI model and audit, then ship it as an auto-publish PR
argument-hint: "[auto]"
---

# /earnings-refresh

Bank deep dives and audits go stale every quarter. Search engines and AI answers favor pages with the latest numbers, so after each earnings release the covered bank's pages should carry it. Run weekly; most weeks outside earnings season will find nothing.

Arguments: `$ARGUMENTS`. Empty or `auto`: unattended run, no questions; record every decision in the PR body.

Start by branching: `git fetch origin`, then `git checkout -b earnings/<YYYY-MM-DD> "$(bun automation/base-branch.ts earnings/)"`. It prints `origin/<newest open earnings/ PR branch>`, or `origin/master` when there is none: the previous run's PR may still be open, and stacking on it avoids conflicting with it (auto-publish merges the base first).

## 1. Find new releases

Covered banks are the ROI models in `dashboard/src/content/roi/<inst-slug>.ts` that have an `articleSlug` whose article (`dashboard/src/content/blog/<articleSlug>.md`) has `status: published`, plus the audits in `dashboard/src/content/audits/<inst-slug>.json`. For each one, find its holding company's most recent quarterly earnings release (SEC EDGAR 8-K exhibit 99.1, the company's investor relations site, or PR Newswire / GlobeNewswire). Only use a release you actually read; secondary write-ups are not sources. Skip credit unions (they don't publish earnings releases) and private banks with no release.

A release is **new** when its quarter is later than the newest quarter the article already cites (check the article's `*Q… update:*` note and its body). Ignore anything older.

## 2. Update, for each new release

- **Article** (`dashboard/src/content/blog/<slug>.md`): directly under the existing `*Updated …*` note (after any `# Title` and `*Published…*` lines, never before them), add or replace one italic paragraph:
  `*Q<n> <year> update: <Bank> reported <quarter> net income of $X million, or $Y per diluted share, on <release date>. <Two or three more figures from the release: total assets, loans/deposits growth, net interest margin, ROA, nonperforming assets>. (company release).*`
  Keep only the newest quarter's update paragraph (replace an older one). Then set `updatedOn: <today, YYYY-MM-DD>` in the article's front matter, and make the `*Updated …*` note's date today and mention the added quarter. Don't rewrite the body; if a release contradicts a body claim outright (a sale, a closed branch, a new CEO), fix that sentence and say so in the note.
- **ROI model** (`dashboard/src/content/roi/<inst-slug>.ts`): update the `Total assets` stat value to the release's figure with its quarter, e.g. `'$4.88B (Q3 2026)'`.
- **Audit** (`dashboard/src/content/audits/<inst-slug>.json`): update the total-assets stat and any `$X.XB` asset mentions in that audit's text to match (rounded the same way it already uses).
- **Tech stack** (`dashboard/src/app/(marketing)/bank-tech-stack/stack-data.ts`, if present): update that row's `assets` the same way.

Use only figures printed in the release. No em dashes. Numbers keep the article's existing style.

## 3. Verify and ship

From `dashboard/`: `bun run gen:content` (front matter check), `bun run typecheck`, `bun run lint`, and `LEAD_ENRICHMENT=off bunx vitest run test/content` pass. Start the dev server on `$ARTICLE_DEV_PORT` (default 3000) and confirm each changed `/blog/<slug>` returns 200 with one `<h1>`.

If nothing was new, stop without a PR and report "no new releases". Otherwise commit on the `earnings/<YYYY-MM-DD>` branch (`Add latest quarterly results (<YYYY-MM-DD>)`, body listing each bank, quarter and release URL), push, and `gh pr create --label auto-publish` titled `Earnings refresh: <YYYY-MM-DD>` with the same list. Always add the label when opening the PR, in auto mode or not. Report the PR URL.
