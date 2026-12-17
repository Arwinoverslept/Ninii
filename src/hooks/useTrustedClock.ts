import { useCallback, useEffect, useRef, useState } from 'react';
import { offsetFromDateHeader } from '../lib/time';

type Anchor = { baseMs: number; perfMs: number };

const SYNC_TIMEOUT_MS = 3000;

/**
 * A clock that does not trust the device's date setting.
 *
 * It reads the server's HTTP `Date` header (from the site's own host) and
 * then advances with performance.now(), which ignores changes to the device
 * clock. It re-syncs whenever the tab becomes visible again (phones sleep).
 * If the server can't be reached it falls back to the device clock.
 */
export function useTrustedClock(fakeNowMs: number | null) {
  const [initial] = useState<Anchor>(() => ({ baseMs: fakeNowMs ?? Date.now(), perfMs: performance.now() }));
  const anchor = useRef<Anchor>(initial);
  const [synced, setSynced] = useState(fakeNowMs !== null);

  const now = useCallback(() => anchor.current.baseMs + (performance.now() - anchor.current.perfMs), []);

  useEffect(() => {
    if (fakeNowMs !== null) return;
    let cancelled = false;

    const sync = async () => {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), SYNC_TIMEOUT_MS);
      let offset: number | null = null;
      try {
        const sentAt = Date.now();
        const res = await fetch(`${import.meta.env.BASE_URL}?clock=${sentAt}`, {
          method: 'HEAD',
          cache: 'no-store',
          signal: controller.signal,
        });
        offset = offsetFromDateHeader(res.headers.get('date'), sentAt, Date.now());
      } catch {
        // offline or blocked: fall back to device time
      } finally {
        window.clearTimeout(timer);
      }
      if (cancelled) return;
      anchor.current = { baseMs: Date.now() + (offset ?? 0), perfMs: performance.now() };
      setSynced(true);
    };

    sync();
    const onVisible = () => document.visibilityState === 'visible' && sync();
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      cancelled = true;
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [fakeNowMs]);

  return { now, synced };
}
