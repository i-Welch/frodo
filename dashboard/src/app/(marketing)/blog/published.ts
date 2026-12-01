// Which blog articles are PUBLISHED (indexed in the sitemap, RSS and llms.txt).
// Derived from each article's front matter in src/content/blog/<slug>.md
// (`status`, `publishedOn`, `listedOn`, `updatedOn`), compiled by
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
