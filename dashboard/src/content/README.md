# Content, one file per entry

Everything a content PR adds lives in its own file, so two PRs never edit the
same file and never conflict. `scripts/gen-content.mjs` compiles these folders
into `generated/` (gitignored) before `dev`, `build`, `typecheck`, `lint`,
`test` and after `install`; run `npm run gen:content` by hand after editing
while a dev server is up. It fails on a bad file with the file name and reason.

| Folder | Entry | Read by |
|---|---|---|
| `blog/<slug>.md` | an article: front matter, then Markdown | `blog/[slug]/page.tsx`, `articles-index.ts`, `published.ts`, glossary related articles, RSS, sitemap, llms.txt |
| `roi/<slug>.ts` | a `BankRoiInput` (default export) | `roi/roi-data.ts` (`ROI_BANKS`) |
| `audits/<slug>.json` | an `AuditContent` record | `_config/audit-data.ts` (`AUDITS`) |
| `../app/(whitelabel)/_config/banks/<slug>.ts` | a `WhiteLabelConfig` (default export) | `_config/registry.ts` (`WL_CONFIGS`) |

File names are the entry's slug. The lists that used to be edited by hand
(the `articles` map, `articles-index.ts`, `BLOG_SLUGS`, `BLOG_DATES`,
`BLOG_UPDATED`, glossary `relatedArticles`, `ROI_BANKS`, `bank-audits.json`,
the white-label registry) are now views of these folders.

## Article front matter

```
---
title: "United Fidelity's $2.1 Billion of Bad Loans Were Current"
description: "..."
publishedOn: 2026-11-30
readTime: 7 min read
category: bank
status: published
glossary: ["cre-concentration", "net-interest-margin"]
---
# United Fidelity's $2.1 Billion of Bad Loans Were Current

*Published November 30, 2026*
...
```

Required: `title`, `description`, `publishedOn`, `readTime`, `category`
(`bank` `fintech` `guide` `platform` `denovo` `creditunion`), `status`.
Optional: `updatedOn` (last substantive correction), `listedOn` (date it
entered the sitemap and RSS, when later than `publishedOn`, e.g. a released
draft), `listMonth`, `indexDescription`, `note`, `auditSlug`, `featured`,
`glossary`.

`status`: `published` is listed everywhere; `draft` renders at its URL only;
`retired` stays in the blog listing but leaves the sitemap, RSS and llms.txt.

The auto-publisher holds a PR that newly publishes an article until that
article's `listedOn` (else `publishedOn`) date, so the date in the file is the
publish date.
