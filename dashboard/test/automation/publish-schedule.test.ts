import { describe, it, expect } from 'vitest';
import {
  easternDate,
  postSchedule,
  postingSlotOpen,
  publishOnFromBody,
  publishWindowOpen,
  scheduledDate,
  supersedingPullRequest,
} from '../../../automation/publish-schedule';

// Times are UTC. Nov 4, 2026 is a Wednesday in EST (UTC-5); Oct 28 is in EDT (UTC-4).
describe('publishWindowOpen', () => {
  it('opens at 10am ET on a weekday', () => {
    expect(publishWindowOpen(new Date('2026-11-04T15:05:00Z'))).toBeUndefined();
    expect(publishWindowOpen(new Date('2026-10-28T14:05:00Z'))).toBeUndefined();
  });

  it('lets later runs catch a missed or delayed one until 4pm', () => {
    expect(publishWindowOpen(new Date('2026-11-04T16:05:00Z'))).toBeUndefined();
    expect(publishWindowOpen(new Date('2026-11-04T20:05:00Z'))).toBeUndefined();
  });

  it('stays closed at other hours', () => {
    expect(publishWindowOpen(new Date('2026-11-04T14:05:00Z'))).toBe('outside the 10am-4pm ET publish window');
    expect(publishWindowOpen(new Date('2026-11-04T21:05:00Z'))).toBe('outside the 10am-4pm ET publish window');
  });

  it('stays closed on weekends', () => {
    expect(publishWindowOpen(new Date('2026-11-07T15:05:00Z'))).toBe('weekend');
  });
});

describe('postingSlotOpen', () => {
  it('opens with the publish window, not before', () => {
    expect(postingSlotOpen(new Date('2026-11-04T14:05:00Z'), undefined)).toBe('outside business hours');
    expect(postingSlotOpen(new Date('2026-11-04T15:05:00Z'), undefined)).toBeUndefined();
  });

  it('posts once a day', () => {
    const last = new Date('2026-11-04T15:05:00Z'); // Wed 10:05am ET
    expect(postingSlotOpen(new Date('2026-11-04T21:05:00Z'), last)).toBe('posted today');
    expect(postingSlotOpen(new Date('2026-11-05T15:05:00Z'), last)).toBeUndefined(); // Thu
  });

  it('posts only on Tuesday, Wednesday and Thursday', () => {
    expect(postingSlotOpen(new Date('2026-11-02T15:05:00Z'), undefined)).toBe('not a posting day (Tue, Wed, Thu)'); // Mon
    expect(postingSlotOpen(new Date('2026-11-03T15:05:00Z'), undefined)).toBeUndefined(); // Tue
    expect(postingSlotOpen(new Date('2026-11-06T15:05:00Z'), undefined)).toBe('not a posting day (Tue, Wed, Thu)'); // Fri
    expect(postingSlotOpen(new Date('2026-11-07T15:05:00Z'), undefined)).toBe('not a posting day (Tue, Wed, Thu)'); // Sat
  });
});

describe('supersedingPullRequest', () => {
  const older = { number: 38, headRefName: 'de-novo/2026-11-09', createdAt: '2026-11-09T11:13:15Z' };
  const newer = { number: 49, headRefName: 'de-novo/2026-11-23', createdAt: '2026-11-23T11:00:00Z' };

  it('names a newer De Novo Watch update', () => {
    expect(supersedingPullRequest(older, [older, newer])).toBe(49);
  });

  it('leaves the newest update alone', () => {
    expect(supersedingPullRequest(newer, [older, newer])).toBeUndefined();
  });

  it('never closes other kinds of PR', () => {
    const visibility = { number: 42, headRefName: 'visibility/2026-11-16', createdAt: '2026-11-16T13:00:00Z' };
    const laterVisibility = { number: 50, headRefName: 'visibility/2026-11-23', createdAt: '2026-11-23T13:34:56Z' };
    expect(supersedingPullRequest(visibility, [laterVisibility, newer])).toBeUndefined();
  });
});

describe('scheduledDate', () => {
  it('holds a PR until the date of the article it publishes', () => {
    const post = postSchedule('---\ntitle: "X"\npublishedOn: 2026-11-30\nstatus: published\n---\nBody');
    expect(post).toEqual({ status: 'published', date: '2026-11-30' });
    expect(scheduledDate('', [post])).toBe('2026-11-30');
  });

  it('uses listedOn for a re-released article', () => {
    expect(postSchedule('---\npublishedOn: 2026-06-01\nlistedOn: 2026-12-03\nstatus: "published"\n---\n').date).toBe('2026-12-03');
  });

  it('takes the later of a Publish-On line and the article dates', () => {
    expect(publishOnFromBody('Notes\n**Publish-On:** 2026-12-01\n')).toBe('2026-12-01');
    expect(publishOnFromBody('Publish-On: 2026-12-02')).toBe('2026-12-02');
    expect(publishOnFromBody('no date here')).toBeUndefined();
    expect(scheduledDate('Publish-On: 2026-12-01', [{ date: '2026-11-30' }])).toBe('2026-12-01');
    expect(scheduledDate(undefined, [])).toBeUndefined();
  });

  it('reads the date in ET', () => {
    expect(easternDate(new Date('2026-11-30T03:00:00Z'))).toBe('2026-11-29');
    expect(easternDate(new Date('2026-11-30T15:00:00Z'))).toBe('2026-11-30');
  });
});
