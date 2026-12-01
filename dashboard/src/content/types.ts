// Shapes of the generated content registries (scripts/gen-content.mjs).

export type PostCategory = 'bank' | 'fintech' | 'guide' | 'platform' | 'denovo' | 'creditunion';

/**
 * published: listed, in the sitemap, RSS and llms.txt.
 * draft:     renders at its URL for preview; listed nowhere.
 * retired:   renders and stays in the blog listing, but is out of the
 *            sitemap, RSS and llms.txt (`note` says why).
 */
export type PostStatus = 'published' | 'draft' | 'retired';

/** One blog article's front matter (src/content/blog/<slug>.md), normalized. */
export interface PostMeta {
  slug: string;
  title: string;
  description: string;
  /** Blog listing description, when it differs from the page's. */
  indexDescription?: string;
  /** Byline date, ISO, and the same date spelled out ('November 30, 2026'). */
  publishedOn: string;
  publishedDate: string;
  /** Last substantive content update (drives dateModified). */
  updatedOn?: string;
  updatedDate?: string;
  /** Date it entered the sitemap and RSS (defaults to publishedOn). */
  listedOn: string;
  /** Blog listing month ('November 2026'). */
  listMonth: string;
  readTime: string;
  category: PostCategory;
  status: PostStatus;
  note?: string;
  auditSlug?: string;
  featured?: true;
  /** Glossary term slugs whose pages link back to this article. */
  glossary: string[];
}
