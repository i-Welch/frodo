import { describe, it, expect } from 'vitest';
import robots from '../../src/app/robots';

const PRIVATE_PATHS = ['/dashboard/', '/sign-in/', '/sign-up/', '/api/'];
const THROTTLED = ['ShapBot', 'AhrefsBot', 'ExaSearchBot'];

const list = (v?: string | string[]): string[] => (v === undefined ? [] : [v].flat());

/** The group a crawler obeys (RFC 9309): the one naming it, else the * group. */
function groupFor(crawler: string) {
  const rules = [robots().rules].flat();
  const named = rules.find((r) => list(r.userAgent).some((ua) => ua.toLowerCase() === crawler.toLowerCase()));
  return named ?? rules.find((r) => list(r.userAgent).includes('*'));
}

describe('robots.txt', () => {
  it.each(THROTTLED)('asks %s to pause between requests', (crawler) => {
    expect(groupFor(crawler)?.crawlDelay).toBeGreaterThan(0);
  });

  // A crawler with its own group ignores the * group, so that group must
  // repeat every private path.
  it.each([...THROTTLED, 'Googlebot'])('keeps %s out of private pages', (crawler) => {
    expect(list(groupFor(crawler)?.disallow)).toEqual(expect.arrayContaining(PRIVATE_PATHS));
  });

  it.each(['Googlebot', 'Bingbot'])('lets %s crawl at full speed', (crawler) => {
    expect(groupFor(crawler)?.crawlDelay).toBeUndefined();
  });
});
