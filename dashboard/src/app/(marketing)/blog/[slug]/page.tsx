import type { Metadata } from 'next';
import { articles as ARTICLE_INDEX, getRelatedArticles } from '../articles-index';
import { notFound } from 'next/navigation';
import { CalendlyButton } from '../../calendly-button';
import { LeadCapture } from '../../lead-capture';
import { ROI_BANKS } from '../../roi/roi-data';
import { linkGlossaryTerms } from '../glossary-autolink';
import { POSTS } from '../../../../content/generated/blog-meta';
import { CONTENT } from '../../../../content/generated/blog-content';

/* ---------- Markdown-to-HTML helper ---------- */

function convertMarkdown(md: string): string {
  let html = md;

  // Horizontal rules (--- on its own line)
  html = html.replace(/^---$/gm, '<hr />');

  // Headers: ### before ## before #
  html = html.replace(/^### (.+)$/gm, '<h3>$1</h3>');
  html = html.replace(/^## (.+)$/gm, '<h2>$1</h2>');
  html = html.replace(/^# (.+)$/gm, '<h1>$1</h1>');

  // Bold: **text**
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

  // Italic: *text* (but not inside strong tags)
  html = html.replace(/(?<!\*)\*([^*]+?)\*(?!\*)/g, '<em>$1</em>');

  // Links: [text](url)
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

  // Tables: consecutive lines starting with "|"; the second line is the |---| separator
  html = html.replace(/((?:^\|.+\|[ \t]*$\n?)+)/gm, (match) => {
    const rows = match
      .trim()
      .split('\n')
      .map((line) => line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
    if (rows.length < 2 || !rows[1].every((c) => /^:?-{3,}:?$/.test(c))) return match;
    const head = rows[0].map((c) => `<th>${c}</th>`).join('');
    const body = rows
      .slice(2)
      .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`)
      .join('\n');
    return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>\n${body}\n</tbody></table></div>\n`;
  });

  // Process unordered lists: consecutive lines starting with "- "
  html = html.replace(/((?:^- .+$\n?)+)/gm, (match) => {
    const items = match
      .trim()
      .split('\n')
      .map((line) => `<li>${line.replace(/^- /, '')}</li>`)
      .join('\n');
    return `<ul>\n${items}\n</ul>`;
  });

  // Process ordered lists: consecutive lines starting with "1. ", "2. ", etc.
  html = html.replace(/((?:^\d+\. .+$\n?)+)/gm, (match) => {
    const items = match
      .trim()
      .split('\n')
      .map((line) => `<li>${line.replace(/^\d+\. /, '')}</li>`)
      .join('\n');
    return `<ol>\n${items}\n</ol>`;
  });

  // Pull quotes: :::pullquote ... ::: (must be on its own paragraph)
  html = html.replace(/^:::pullquote\n([\s\S]+?)\n:::/gm, (_match, inner) => {
    return `<blockquote class="pullquote">${inner.trim()}</blockquote>`;
  });

  // Stat callouts: :::stat ... ::: — first **bold** becomes the headline number
  html = html.replace(/^:::stat\n([\s\S]+?)\n:::/gm, (_match, inner) => {
    return `<div class="stat-callout">${inner.trim()}</div>`;
  });

  // Paragraphs: wrap remaining non-tag lines separated by blank lines
  const blocks = html.split(/\n\n+/);
  html = blocks
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return '';
      // Don't wrap blocks that are already HTML elements
      if (/^<(h[1-3]|ul|ol|hr|p|div|section|blockquote)[ />]/i.test(trimmed)) {
        return trimmed;
      }
      return `<p>${trimmed.replace(/\n/g, ' ')}</p>`;
    })
    .join('\n\n');

  return html;
}

/* ---------- Article data ---------- */

interface Article {
  title: string;
  description: string;
  content: string;
  publishedDate: string;
  /** Set only when the body gets a real content update; drives dateModified.
   *  AI engines diff content, so never bump this without a substantive edit. */
  updatedDate?: string;
  readTime: string;
}

// Every article, drafts included (they render at their URL for preview).
// Source: src/content/blog/<slug>.md, compiled by scripts/gen-content.mjs.
const articles: Record<string, Article> = Object.fromEntries(
  POSTS.map((p) => [
    p.slug,
    {
      title: p.title,
      description: p.description,
      content: CONTENT[p.slug],
      publishedDate: p.publishedDate,
      updatedDate: p.updatedDate,
      readTime: p.readTime,
    },
  ]),
);

/* ---------- Static generation ---------- */

export function generateStaticParams() {
  return Object.keys(articles).map((slug) => ({ slug }));
}

// 'June 26, 2026' → '2026-06-26'. Google's structured-data parser requires
// ISO 8601; human-readable dates are silently dropped.
function toIsoDate(publishedDate: string): string {
  const d = new Date(`${publishedDate} UTC`);
  return d.toISOString().slice(0, 10);
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articles[slug];
  if (!article) {
    return { title: 'Article Not Found' };
  }
  return {
    title: article.title,
    description: article.description,
    alternates: {
      canonical: `https://reportraven.tech/blog/${slug}`,
    },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `https://reportraven.tech/blog/${slug}`,
      siteName: 'RAVEN',
      type: 'article',
      publishedTime: toIsoDate(article.publishedDate),
      modifiedTime: toIsoDate(article.updatedDate ?? article.publishedDate),
      authors: ['Isaac Welch'],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
    },
  };
}

/* ---------- Page component ---------- */

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articles[slug];

  if (!article) {
    notFound();
  }

  const cleanContent = article.content
    .replace(/^[\s]*# [^\n]+\n+/, '')
    .replace(/^\*Published[^\n]+\*\n+/, '');
  const html = linkGlossaryTerms(convertMarkdown(cleanContent));
  const roiBank = ROI_BANKS.find((b) => b.articleSlug === slug);
  const related = getRelatedArticles(slug);
  // De novo readers are organizers and trackers, not banks with a call report to audit.
  const isDeNovo = ARTICLE_INDEX.find((a) => a.slug === slug)?.category === 'denovo';

  // Split the article at its middle <h2> so a CTA can sit mid-read.
  // Articles with fewer than 3 sections render in one piece (no mid CTA).
  const sections = html.split(/(?=<h2>)/);
  const splitAt = sections.length >= 3 ? Math.ceil(sections.length / 2) : sections.length;
  const firstHalf = sections.slice(0, splitAt).join('');
  const secondHalf = sections.slice(splitAt).join('');

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.description,
        url: `https://reportraven.tech/blog/${slug}`,
        image: 'https://reportraven.tech/opengraph-image',
        datePublished: toIsoDate(article.publishedDate),
        dateModified: toIsoDate(article.updatedDate ?? article.publishedDate),
        author: {
          '@type': 'Person',
          name: 'Isaac Welch',
          url: 'https://reportraven.tech/about',
          sameAs: [
            'https://www.linkedin.com/in/isaac-welch-22a463179',
            'https://github.com/i-Welch',
          ],
        },
        publisher: {
          '@type': 'Organization',
          name: 'RAVEN',
          url: 'https://reportraven.tech',
          logo: {
            '@type': 'ImageObject',
            url: 'https://reportraven.tech/icon.png',
          },
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': `https://reportraven.tech/blog/${slug}`,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://reportraven.tech' },
          { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://reportraven.tech/blog' },
          {
            '@type': 'ListItem',
            position: 3,
            name: article.title,
            item: `https://reportraven.tech/blog/${slug}`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <style>{`
        .article-wrap {
          max-width: 720px;
          margin: 0 auto;
          padding: 4rem 1.5rem 2rem;
        }
        .article-back {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          font-size: 0.8rem;
          color: var(--gray-500);
          text-decoration: none;
          margin-bottom: 2.5rem;
          transition: color 200ms;
        }
        .article-back:hover { color: var(--white); }
        .article-body .article-meta-author { color: var(--gray-300); text-decoration: none; font-weight: 500; transition: color 200ms; }
        .article-body .article-meta-author:hover { color: var(--white); }
        .article-body .article-meta-audit { color: var(--gray-300); text-decoration: none; }
        .article-body .article-meta-audit:hover { color: var(--white); }
        .article-meta-audit {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          color: var(--gray-300);
          text-decoration: none;
          font-weight: 500;
          transition: color 200ms;
        }
        .article-meta-audit:hover { color: var(--white); }
        .article-audit-callout {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 2rem;
          margin: 3.5rem 0 1rem;
          padding: 2rem 2.25rem;
          border: 1px solid rgba(255,255,255,0.18);
          border-radius: 14px;
          background: linear-gradient(135deg, rgba(255,255,255,0.07), rgba(255,255,255,0.02));
          box-shadow: 0 12px 48px rgba(0,0,0,0.4);
        }
        .article-audit-tag {
          display: inline-block;
          font-size: 0.65rem;
          font-weight: 600;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: var(--gray-400);
          margin-bottom: 0.6rem;
        }
        .article-audit-callout h2 {
          font-size: 1.3rem;
          font-weight: 600;
          letter-spacing: -0.015em;
          color: var(--white);
          margin: 0 0 0.5rem;
        }
        .article-audit-callout p {
          font-size: 0.88rem;
          color: var(--gray-400);
          line-height: 1.6;
          margin: 0;
        }
        .article-body .article-audit-btn, .article-body .article-audit-btn:hover {
          color: var(--black);
          text-decoration: none;
        }
        .article-audit-btn {
          flex-shrink: 0;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
          font-weight: 500;
          padding: 0.8rem 1.5rem;
          border-radius: 8px;
          background: var(--white);
          color: var(--black);
          text-decoration: none;
          white-space: nowrap;
          transition: opacity 200ms, transform 200ms;
        }
        .article-audit-btn:hover { opacity: 0.85; transform: translateX(2px); }
        @media (max-width: 768px) {
          .article-audit-callout { flex-direction: column; align-items: flex-start; padding: 1.75rem 1.5rem; }
        }
        .article-related { margin-top: 3.5rem; padding-top: 2.25rem; border-top: 1px solid rgba(255,255,255,0.08); }
        .article-related-label { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.15em; color: var(--gray-500); margin-bottom: 1.25rem; }
        .article-related-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; }
        .article-related-card { display: flex; flex-direction: column; gap: 0.6rem; padding: 1.25rem; border: 1px solid rgba(255,255,255,0.08); border-radius: 12px; background: rgba(255,255,255,0.015); text-decoration: none; transition: background 200ms, border-color 200ms; }
        .article-related-card:hover { background: rgba(255,255,255,0.035); border-color: rgba(255,255,255,0.16); }
        .article-related-title { font-size: 0.92rem; font-weight: 600; line-height: 1.4; color: var(--white); letter-spacing: -0.01em; }
        .article-related-meta { font-size: 0.75rem; color: var(--gray-500); margin-top: auto; }
        @media (max-width: 700px) {
          .article-related-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <article className="article-wrap">
        <a href="/blog" className="article-back">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          All articles
        </a>

        <div className="article-body">
          <h1>{article.title}</h1>
          <div className="article-meta">
            <span>
              By{' '}
              <a href="/about" className="article-meta-author">
                Isaac Welch
              </a>
            </span>
            <span className="article-meta-dot" />
            <span>{article.publishedDate}</span>
            {article.updatedDate && (
              <>
                <span className="article-meta-dot" />
                <span>Updated {article.updatedDate}</span>
              </>
            )}
            <span className="article-meta-dot" />
            <span>{article.readTime}</span>
            {roiBank && (
              <>
                <span className="article-meta-dot" />
                <a href={`/audit/${roiBank.slug}`} className="article-meta-audit">
                  What RAVEN would save {roiBank.shortName}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </a>
              </>
            )}
          </div>
          <div dangerouslySetInnerHTML={{ __html: firstHalf }} />
          {secondHalf && (
            <>
              {isDeNovo ? (
              <aside className="article-mid-cta">
                <h2>Organizing a bank?</h2>
                <p>
                  RAVEN helps de novo banks choose, sequence and stand up their technology between
                  conditional approval and opening day, with the documentation examiners will ask for.
                </p>
                <CalendlyButton source="mid-article-denovo" label="Book a call" buttonClassName="article-mid-cta-btn" />
                <p className="article-mid-cta-alt">
                  See how it works: <a href="/services/new-bank-launch">new bank launch</a>.
                </p>
                <p className="article-mid-cta-alt">
                  Following new charters? <a href="/de-novo-watch">De Novo Watch</a> tracks every
                  filing, approval and opening.
                </p>
              </aside>
              ) : (
              <aside className="article-mid-cta">
                <h2>Need help with your bank&apos;s technology?</h2>
                <p>
                  RAVEN is run by Isaac Welch, who built the banking arm of Upstart and Affirm.
                  Book a 20-minute call about your core, lending stack, AI plans or next exam.
                </p>
                <CalendlyButton source="mid-article" label="Book a call" buttonClassName="article-mid-cta-btn" />
                {roiBank && (
                  <p className="article-mid-cta-alt">
                    Not ready to talk? We calculated what automation would save{' '}
                    {roiBank.shortName} every year:{' '}
                    <a href={`/audit/${roiBank.slug}`}>see the numbers</a>
                  </p>
                )}
              </aside>
              )}
              <div dangerouslySetInnerHTML={{ __html: secondHalf }} />
            </>
          )}
          {roiBank && (
            <aside className="article-audit-callout">
              <div className="article-audit-text">
                <span className="article-audit-tag">RAVEN Analysis</span>
                <h2>What would automated verification save {roiBank.shortName}?</h2>
                <p>
                  We ran the numbers using public FDIC and HMDA data: staff hours recovered,
                  dollar value by lending line, and the full methodology behind every figure.
                </p>
              </div>
              <a href={`/audit/${roiBank.slug}`} className="article-audit-btn">
                See the numbers
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
              </a>
            </aside>
          )}
          {isDeNovo ? (
            <LeadCapture variant="subscribe" source={`article:${slug}`} title="Get De Novo Watch updates by email" />
          ) : (
            <>
              <LeadCapture variant="audit" source={`article:${slug}`} />
              <LeadCapture variant="subscribe" source={`article:${slug}`} />
            </>
          )}
          {related.length > 0 && (
            <nav className="article-related" aria-label="Related articles">
              <div className="article-related-label">Related reading</div>
              <div className="article-related-grid">
                {related.map((r) => (
                  <a key={r.slug} href={`/blog/${r.slug}`} className="article-related-card">
                    <span className="article-related-title">{r.title}</span>
                    <span className="article-related-meta">{r.readTime}</span>
                  </a>
                ))}
              </div>
            </nav>
          )}
        </div>
      </article>
    </>
  );
}
