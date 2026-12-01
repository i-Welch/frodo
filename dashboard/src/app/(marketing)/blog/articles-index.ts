// Shared blog index data: used by the blog index page and by article pages
// for related-article cross-linking.

import type { PostCategory } from '../../../content/types';
import { POSTS } from '../../../content/generated/blog-meta';

export type ArticleCategory = PostCategory;

export interface Article {
  slug: string;
  title: string;
  description: string;
  readTime: string;
  date: string;
  category: ArticleCategory;
  auditSlug?: string;
  featured?: true;
}

// Newest first. Everything but drafts (retired articles stay listed).
// Source: src/content/blog/<slug>.md, compiled by scripts/gen-content.mjs.
export const articles: Article[] = POSTS.filter((p) => p.status !== 'draft').map((p) => ({
  slug: p.slug,
  title: p.title,
  description: p.indexDescription ?? p.description,
  readTime: p.readTime,
  date: p.listMonth,
  category: p.category,
  ...(p.auditSlug ? { auditSlug: p.auditSlug } : {}),
  ...(p.featured ? { featured: true as const } : {}),
}));

/**
 * Related articles for cross-linking: same category, excluding the article
 * itself, in index order (roughly recency) starting after the article's own
 * position and wrapping around, so links vary across the category instead of
 * everything pointing at the same three newest posts.
 */
export function getRelatedArticles(slug: string, count = 3): Article[] {
  const pos = articles.findIndex((a) => a.slug === slug);
  const category = pos >= 0 ? articles[pos].category : undefined;
  const pool = articles.filter((a) => a.slug !== slug && (!category || a.category === category));
  if (pool.length <= count) return pool;
  // rotate the pool so selection starts after this article's index position
  const offset = pos >= 0 ? articles.slice(pos + 1).filter((a) => pool.includes(a)).length : pool.length;
  const start = pool.length - offset;
  return [...pool.slice(start), ...pool.slice(0, start)].slice(0, count);
}
