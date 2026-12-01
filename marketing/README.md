# Marketing working files

Logs and topic lists are **one file per entry**, so two PRs that each add an
entry never edit the same file (and never conflict). Read a log by listing its
folder: file names sort by date.

| Folder | One file per | File name | Contents |
|---|---|---|---|
| `article-log/` | published article | `<publish-date>-<slug>.md` | one row: `\| Publish date \| Type \| Slug \| Subject \|` |
| `scorecard-log/` | `/scorecard-update` run | `<date>-<run>-<product>.md` (add `-2` for a second run that day) | one row: `\| Date \| Run \| Product \| Change \|` |
| `visibility-log/` | `/visibility-check` run | `<date>.md` | `## <date>` section: results table, new topics, outreach targets, what was not added |
| `topic-ideas/` | topic | `<added-date>-<first-words-of-title>.md` | one line: `- [ ] <title> \| type N \| target query \| why winnable \| added <date>`; check it off in place (`- [x] ... \| published <slug>`) |
| `linkedin/queue/` | LinkedIn post | `<slug>.md`, `<slug>-followup.md` | front matter plus post text |

`cat marketing/article-log/*.md` prints the whole log in date order. To find
open topics: `grep -l '^- \[ \]' marketing/topic-ideas/*.md` (oldest first).

`topic-ideas/notes-<date>.md` files hold the free-text notes (outreach targets, topics not added) that the old single `topic-ideas.md` carried, moved there by the layout migration. New runs put those notes in their `visibility-log/<date>.md` entry instead.
