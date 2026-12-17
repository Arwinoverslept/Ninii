import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { resolveTimeConfig } from './config/birthday';
import { useTrustedClock } from './hooks/useTrustedClock';
import { prefersReducedMotion } from './hooks/useReducedMotion';
import { Countdown } from './sections/Countdown';

// The scrapbook (and every photo) is not even downloaded until it unlocks.
const loadScrapbook = () => import('./Scrapbook');
const Scrapbook = lazy(loadScrapbook);

type Phase = 'countdown' | 'opening' | 'open';

const OPENING_MS = 3200;

export default function App() {
  const [config] = useState(resolveTimeConfig);
  const clock = useTrustedClock(config.fakeNowMs);
  const [phase, setPhase] = useState<Phase>(config.preview ? 'open' : 'countdown');

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  }, []);

  const handleUnlock = useCallback(() => {
    setPhase((p) => (p === 'countdown' ? 'opening' : p));
  }, []);

  useEffect(() => {
    if (phase !== 'opening') return;
    window.scrollTo(0, 0);
    const t = window.setTimeout(() => setPhase('open'), prefersReducedMotion() ? 400 : OPENING_MS);
    return () => window.clearTimeout(t);
  }, [phase]);

  return (
    <>
      {phase !== 'countdown' && (
        <Suspense fallback={null}>
          <Scrapbook entranceDelayMs={phase === 'opening' ? OPENING_MS - 700 : 0} />
        </Suspense>
      )}
      {phase !== 'open' && (
        <Countdown
          unlockAtMs={config.unlockAtMs}
          now={clock.now}
          synced={clock.synced}
          opening={phase === 'opening'}
          onUnlock={handleUnlock}
          onAlmostThere={loadScrapbook}
        />
      )}
    </>
  );
}
