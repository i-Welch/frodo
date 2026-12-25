import type { MetadataRoute } from 'next';

const PRIVATE_PATHS = ['/dashboard/', '/sign-in/', '/sign-up/', '/api/'];

// Crawlers that have fetched thousands of bank snapshot pages in minutes.
// Each page renders on demand, so ask them to pause between requests. A
// crawler with its own group ignores the * group, so this group repeats
// the private paths.
const THROTTLED_CRAWLERS = ['ShapBot', 'AhrefsBot', 'ExaSearchBot'];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: THROTTLED_CRAWLERS,
        allow: '/',
        disallow: PRIVATE_PATHS,
        crawlDelay: 10,
      },
      {
        userAgent: '*',
        allow: '/',
        disallow: PRIVATE_PATHS,
      },
    ],
    sitemap: 'https://reportraven.tech/sitemap.xml',
  };
}
