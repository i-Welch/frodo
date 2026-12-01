---
description: Refresh one held-back article against current data and release it (or retire it), shipped as an auto-publish PR
argument-hint: "[auto] [slug]"
---

# /release-draft

A held draft is an article file `dashboard/src/content/blog/<slug>.md` with `status: draft` (left over from a phased rollout from summer 2026 that stalled). It renders at its URL but is missing from the blog index, sitemap, RSS and llms.txt. Find them with `grep -l '^status: draft' dashboard/src/content/blog/*.md`; if there are none (the case since November 2026), report "no drafts" and stop. Release them one at a time, each re-verified first: they were written months ago and a stale number or an outdated claim costs more credibility than the article earns.

Arguments: `$ARGUMENTS`. Empty or `auto`: unattended, no questions; record every decision in the PR body. A slug picks that article instead of the next one.

Read `.claude/commands/article.md` first: its voice, data source, markdown, wiring, LinkedIn and verify rules all apply here.

## 1. Pick the article

Skip any slug that an open PR already releases: check `gh pr list --state open --json number,title,headRefName` and whether any `release/*` PR's diff touches `dashboard/src/content/blog/<slug>.md` (`gh pr diff <n> --name-only`; a run can start before an earlier release PR has auto-merged).

Take the draft with the earliest `publishedOn`. Evergreen guides (AI lending, white-label portal, digital account opening, open banking, Jack Henry, Fiserv, Chime) age best. Bank deep dives need the most refreshing. A draft that was never reviewed gets a full editorial pass, not just a fact check.

## 2. Check it is still true

Read the article body in `dashboard/src/content/blog/<slug>.md` and list every dated claim, number and forward-looking statement. Then:

- **Overtaken by events?** Check `dashboard/src/content/blog/` for a published article on the same institution (for example `first-reliance-sells-at-the-top` vs `first-reliance-outgrew-florence`) and search for news since the article's date: mergers, sales, failures, leadership changes, enforcement actions. If the article's thesis no longer holds and a refresh would mean a new article, **retire it**: set `status: retired` and add `note: "Retired <YYYY-MM-DD>: <reason>"` in its front matter, leave the body alone, and ship only that change (step 5, no LinkedIn files). A retired article stays in the blog listing but stays out of the sitemap, RSS and llms.txt. Then stop.
- **Refresh the numbers.** Re-pull each figure from its primary source (FDIC BankFind `financials` for the latest call report quarter, NCUA 5300, HMDA, SEC filings, vendor documentation for the platform guides). Update figures, quarter labels and any sentence whose meaning changes, keeping the article's structure and voice. If a number cannot be re-sourced, cut the sentence. Never present an old quarter as current.
- **Distrust the draft itself, not just its dates.** The first six releases (October 2026) turned up a superseded regulation presented as current (SR 11-7 after SR 26-2), "examiner requirements" attributed to guidance that does not contain them, FDIC loan categories swapped (LNRERES vs LNRENRES), a renamed Army base (Fort Gordon is Fort Eisenhower), a closed merger described as pending, and industry statistics with no source. Check every regulatory citation against the primary text, every call report figure against its field name, every "largest/first/only" claim against an independent source (or attribute it to the bank), and cut any statistic introduced with "industry data" or no citation.
- **Check the FDIC records, not just news.** `api.fdic.gov/banks/institutions` (`ACTIVE`, `ENDEFYMD`) and `/locations` (offices, `ACQDATE`) show closed mergers, branch sales and new offices before the press does.
- For bank deep dives with an ROI entry or audit record, update the matching stats in `dashboard/src/content/roi/<inst-slug>.ts` / `dashboard/src/content/audits/<inst-slug>.json` so the article and its audit agree.
- Keep the original `publishedOn` (the byline date). Set `updatedOn` and `listedOn` to the release date (tomorrow in auto mode; the auto-publisher holds the PR until `listedOn`), and `listMonth` to the release month (`listMonth: November 2026`).

## 3. Wire it in

- Set `status: published` in the article's front matter. Nothing else to wire: the blog index, sitemap, RSS and llms.txt are generated from the file. Check that its other front matter matches article.md (`category`, `readTime`, `glossary`, `auditSlug`).
- Do not touch other drafts.

## 4. LinkedIn

Write `marketing/linkedin/queue/<slug>.md` (and the `-followup.md` one week later) exactly as article.md describes, built around the refreshed numbers. Do not call it new research if it is a refresh; "updated with Q2 call report data" is fine.

## 5. Verify and ship

Run article.md's verify steps (`bun run gen:content`, typecheck, lint, `bunx vitest run test/content`, dev server on `$ARTICLE_DEV_PORT`, editor re-read, no em dashes).

Branch `release/<slug>` from an up-to-date `master`, commit (`Release <short title> (refreshed)`, body listing every changed number with its source), push, `gh pr create --label auto-publish` titled `Release: <title>` with: what was stale and what changed, the full source list, and both LinkedIn post texts. For a retirement, title it `Retire draft: <slug>` and explain why. Always add the label when opening the PR, in auto mode or not; the release date in `listedOn` sets when it merges. Report the PR URL and one line on what changed.
