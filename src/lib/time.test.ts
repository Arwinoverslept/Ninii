import { describe, expect, it } from 'vitest';
import { getRemaining, offsetFromDateHeader } from './time';
import { UNLOCK_AT_MS } from '../config/birthday';

describe('unlock instant', () => {
  it('is midnight Jan 15 2027 in Manila (16:00 UTC on Jan 14)', () => {
    expect(new Date(UNLOCK_AT_MS).toISOString()).toBe('2027-01-14T16:00:00.000Z');
  });
});

describe('getRemaining', () => {
  const target = UNLOCK_AT_MS;
  it('splits days/hours/minutes/seconds', () => {
    const now = target - ((2 * 86400 + 3 * 3600 + 4 * 60 + 5) * 1000);
    expect(getRemaining(target, now)).toMatchObject({ days: 2, hours: 3, minutes: 4, seconds: 5 });
  });
  it('rounds partial seconds up so 00 shows only at the target', () => {
    expect(getRemaining(target, target - 200).seconds).toBe(1);
    expect(getRemaining(target, target).seconds).toBe(0);
  });
  it('never goes negative after the target', () => {
    const r = getRemaining(target, target + 99_999_999);
    expect(r).toEqual({ totalMs: 0, days: 0, hours: 0, minutes: 0, seconds: 0 });
  });
});

describe('offsetFromDateHeader', () => {
  it('computes offset from server Date header', () => {
    const sent = Date.parse('2027-01-14T15:59:00.000Z');
    const offset = offsetFromDateHeader('Thu, 14 Jan 2027 16:00:00 GMT', sent, sent + 200);
    expect(offset).toBe(60_000 + 500 - 100);
  });
  it('ignores missing or bad headers', () => {
    expect(offsetFromDateHeader(null, 0, 0)).toBeNull();
    expect(offsetFromDateHeader('nonsense', 0, 0)).toBeNull();
  });
});
