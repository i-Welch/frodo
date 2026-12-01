---
description: Monthly search and AI-citation visibility check; logs where reportraven.tech shows up and feeds content gaps to /article
argument-hint: "[auto]"
---

# /visibility-check

Measure whether the banks RAVEN works for can find it, then turn the gaps into article topics. Run monthly. `$ARGUMENTS` empty or `auto`: unattended, no questions.

Background: `marketing/seo-aeo-playbook.md` (read its "Where we are" and "evidence" sections first). Authority, not on-page SEO, is the binding constraint, and third-party listicles and directories dominate AI citations for commercial queries. So this check tracks two things: whether our pages rank, and who ranks instead (the outreach targets).

Branch before reading anything: `git fetch origin`, then `git checkout -b visibility/<YYYY-MM-DD> "$(bun automation/base-branch.ts visibility/)"`. It prints `origin/<newest open visibility/ PR branch>`, or `origin/master` when there is none: the previous run's PR may still be open, and stacking on it avoids conflicting with it (auto-publish merges the base first).

## 1. Run the queries

Queries live in `marketing/visibility-queries.md` (one per line under `## Queries`; create the file from the seed list below if missing). For each query, run WebSearch and record:
- whether any reportraven.tech page appears in the results, its position, and which page;
- the top three results (domain and page type: vendor page, listicle, directory, news, forum).

Seed queries (buyer language first; consulting queries first since the 2026-11 pivot; avoid "bank verification software", which the market reads as payee validation):
```
de novo bank consultant
bank technology consultant
AI governance for banks
core banking conversion consultant
Finxact implementation
Vesta LOS review
fintech bank partnership consultant
digital account opening software for community banks
income verification for community banks
employment verification for banks
borrower verification software
MANTL alternatives
The Work Number alternatives for banks
digital loan application credit union
community bank digital lending
de novo banks 2026
new bank charters Florida 2026
South Carolina de novo bank
community bank fraud account opening
how long does it take to close a mortgage community bank
fintech vs community bank personal loans
credit union digital lending audit
```

Data-page queries: make sure these are also in `marketing/visibility-queries.md`, appending any that are missing. They track the free bank data pages (`/bank-snapshot`, `/bank-rankings`), which target questions about specific banks and states rather than software:
```
most efficient banks in South Carolina
Georgia bank rankings ROA
Conway National Bank return on assets
community bank peer comparison tool
```

## 2. Log it

Write this run's section to `marketing/visibility-log/<YYYY-MM-DD>.md` (one file per run; the previous run is the newest file in the folder):

```
## <YYYY-MM-DD>
Visible on <n> of <total> queries.
| Query | RAVEN (position, page) | Top 3 |
|---|---|---|
...
Changes since last check: <queries gained or lost, in one or two lines>
```

Step 3's new topics, "not added" notes and outreach targets go in the same file, below the table.

## 3. Turn gaps into topics

Topics live one per file in `marketing/topic-ideas/` (see `marketing/README.md`). Keep at most five open (unchecked) topics there in all, where a RAVEN article could realistically win: queries where we are absent but the results are weak (thin vendor pages, stale listicles, forum threads, no data-backed answer). Add each new topic as its own file, `marketing/topic-ideas/<YYYY-MM-DD>-<first-words-of-title>.md`, containing one line:

```
- [ ] <working title> | type <article type # from /article> | target query: "<query>" | why winnable: <one line> | added <YYYY-MM-DD>
```

List the open ones with `grep -l '^- \[ \]' marketing/topic-ideas/*.md`. Leave an unchecked topic that is still a gap as it is; one we now rank for, edit in place to `- [x] ... | dropped <YYYY-MM-DD>: <reason>`. Never delete topic files or edit checked ones. Never propose topics that would require claims the data cannot support, and never propose a topic an existing article already covers (check the titles in `dashboard/src/content/blog/*.md`). Note any gap you did not add, and why, in the log file.

Also list in the log file, under `## Outreach targets`, the directories, listicles and publications that ranked for three or more queries: they are the off-site targets Isaac should prioritize (the playbook's off-site checklist).

## 4. Ship

Commit on the `visibility/<YYYY-MM-DD>` branch: the log file, any new or edited topic files, and `visibility-queries.md` if it changed (`Visibility check <YYYY-MM-DD>: visible on <n>/<total>`). Push, then `gh pr create --label auto-publish` titled the same with the summary, the new topics, and the outreach targets in the body. Always add the label when opening the PR, in auto mode or not. These are internal files with no site change, so the PR only needs CI to pass.
