export type Remaining = {
  totalMs: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

/** Time left until `targetMs`. Never negative: everything is 0 once reached. */
export function getRemaining(targetMs: number, nowMs: number): Remaining {
  const totalMs = Math.max(0, targetMs - nowMs);
  // Round up to whole seconds so the display hits 00 exactly at the target.
  const totalSec = Math.ceil(totalMs / 1000);
  return {
    totalMs,
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
  };
}

export const pad2 = (n: number) => String(n).padStart(2, '0');

/**
 * Offset (ms) to add to the device clock to get server time, from an HTTP
 * Date header. The header has 1 s resolution, so we aim for the middle of
 * that second and of the request round trip.
 */
export function offsetFromDateHeader(dateHeader: string | null, sentAt: number, receivedAt: number): number | null {
  if (!dateHeader) return null;
  const server = Date.parse(dateHeader);
  if (!Number.isFinite(server)) return null;
  const midpoint = sentAt + (receivedAt - sentAt) / 2;
  return server + 500 - midpoint;
}
