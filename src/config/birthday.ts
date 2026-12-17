/**
 * Birthday + unlock configuration. This is the ONLY place the date lives.
 *
 * The Philippines (Asia/Manila) is UTC+8 all year with no daylight saving,
 * so a fixed +08:00 offset is exact and needs no timezone database.
 */
export const BIRTHDAY = {
  /** Local date-time of the unlock, in the birthday timezone. */
  localDateTime: '2027-01-15T00:00:00',
  timeZone: 'Asia/Manila',
  utcOffset: '+08:00',
} as const;

/** Absolute unlock instant: 2027-01-14T16:00:00Z. Same moment on every device. */
export const UNLOCK_AT_MS = Date.parse(`${BIRTHDAY.localDateTime}${BIRTHDAY.utcOffset}`);

/**
 * Preview mode unlocks the scrapbook before the birthday.
 * OFF by default. Turn it on with VITE_PREVIEW_MODE=true in .env.local
 * (local only) or with `npm run build:unlocked` (a private preview build).
 */
export const PREVIEW_MODE = import.meta.env.VITE_PREVIEW_MODE === 'true';

/** URL test switches (?preview, ?unlockIn=10, ?now=...) only work in `npm run dev`. */
export const URL_TEST_SWITCHES = import.meta.env.DEV;

export type TimeConfig = {
  unlockAtMs: number;
  /** Skip the countdown entirely. */
  preview: boolean;
  /** Pretend "now" is this instant (dev testing only). */
  fakeNowMs: number | null;
};

/**
 * Resolves the effective time configuration.
 * Dev-only URL switches:
 *   ?preview               open the scrapbook straight away
 *   ?unlockIn=10           countdown hits zero 10 seconds after load
 *   ?now=2027-01-14T23:59:50+08:00   pretend the clock reads this
 */
export function resolveTimeConfig(search: string = window.location.search): TimeConfig {
  const config: TimeConfig = { unlockAtMs: UNLOCK_AT_MS, preview: PREVIEW_MODE, fakeNowMs: null };
  if (!URL_TEST_SWITCHES) return config;

  const params = new URLSearchParams(search);
  if (params.has('preview')) config.preview = true;

  const unlockIn = Number(params.get('unlockIn'));
  if (params.has('unlockIn') && Number.isFinite(unlockIn)) {
    config.unlockAtMs = Date.now() + unlockIn * 1000;
  }

  const now = params.get('now');
  if (now) {
    const parsed = Date.parse(now);
    if (Number.isFinite(parsed)) config.fakeNowMs = parsed;
  }
  return config;
}
