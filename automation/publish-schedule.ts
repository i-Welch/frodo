// When auto-publish may merge content PRs and post to LinkedIn (ET).

// Articles go live once a day at 10am ET on weekdays, so the site and the
// LinkedIn launch post land together. Later runs catch a missed or delayed one.
// Later runs in the window pick up a PR that had to rerun CI after a merge
// earlier in the day (a stacked PR, or one master was merged into), so it
// still goes out the same day instead of slipping a weekday.
const PUBLISH_WINDOW = { startHour: 10, endHour: 16 };
// LinkedIn: three posts a week, one each on Tuesday, Wednesday and Thursday
// (the days new articles publish), from 10am ET when bankers are reading.
// Queued posts wait for the next posting day, newest launch post first.
const POST_DAYS = [2, 3, 4]; // Tue, Wed, Thu (0 = Sunday)
const POST_WINDOW = { startHour: 10, endHour: 17 };

function easternTime(now: Date): Date {
  return new Date(now.toLocaleString('en-US', { timeZone: 'America/New_York' }));
}

function isWeekend(et: Date): boolean {
  return et.getDay() === 0 || et.getDay() === 6;
}

/** Why a ready PR can't merge right now, or undefined when it can. */
export function publishWindowOpen(now: Date): string | undefined {
  const et = easternTime(now);
  if (isWeekend(et)) return 'weekend';
  if (et.getHours() < PUBLISH_WINDOW.startHour || et.getHours() >= PUBLISH_WINDOW.endHour) return 'outside the 10am-4pm ET publish window';
  return undefined;
}

/** Why a queued LinkedIn post can't go out right now, or undefined when it can. */
export function postingSlotOpen(now: Date, lastPosted: Date | undefined): string | undefined {
  const et = easternTime(now);
  if (!POST_DAYS.includes(et.getDay())) return 'not a posting day (Tue, Wed, Thu)';
  if (et.getHours() < POST_WINDOW.startHour || et.getHours() >= POST_WINDOW.endHour) return 'outside business hours';
  if (lastPosted && easternDate(lastPosted) === easternDate(now)) return 'posted today';
  return undefined;
}

// A De Novo Watch update re-verifies the whole tracker, so once a newer one is
// open or merged, an older open one is obsolete and only conflicts with it.
const REPLACED_BY_NEWER = ['de-novo/'];

export interface PullRequestRef {
  number: number;
  headRefName: string;
  createdAt: string;
}

export function supersedingPullRequest(pr: PullRequestRef, others: PullRequestRef[]): number | undefined {
  const prefix = REPLACED_BY_NEWER.find((p) => pr.headRefName.startsWith(p));
  if (!prefix) return undefined;
  return others.find(
    (other) => other.number !== pr.number && other.headRefName.startsWith(prefix) && Date.parse(other.createdAt) > Date.parse(pr.createdAt),
  )?.number;
}

/** Today's date in ET, YYYY-MM-DD. */
export function easternDate(now: Date): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now);
}

/** A `Publish-On: YYYY-MM-DD` line in a PR description, if any. */
export function publishOnFromBody(body: string | undefined): string | undefined {
  return body?.match(/^[\s*]*Publish-On[:*\s]*(\d{4}-\d{2}-\d{2})\b/im)?.[1];
}

/** `status` and listing date (`listedOn`, else `publishedOn`) from a blog article's front matter. */
export function postSchedule(markdown: string): { status?: string; date?: string } {
  const fm = markdown.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
  const get = (key: string) => fm.match(new RegExp(`^${key}:\\s*"?([^"\\n]+?)"?\\s*$`, 'm'))?.[1];
  return { status: get('status'), date: get('listedOn') ?? get('publishedOn') };
}

/**
 * The date a PR may publish: the latest of its `Publish-On:` line and the date
 * of every article it publishes for the first time. Undefined = no hold.
 */
export function scheduledDate(body: string | undefined, newlyPublished: { date?: string }[]): string | undefined {
  return [publishOnFromBody(body), ...newlyPublished.map((p) => p.date)]
    .filter((d): d is string => !!d && /^\d{4}-\d{2}-\d{2}$/.test(d))
    .sort()
    .at(-1);
}
