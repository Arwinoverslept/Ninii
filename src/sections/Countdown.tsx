import { useEffect, useRef, useState } from 'react';
import { countdownText } from '../config/content';
import { getRemaining, pad2 } from '../lib/time';
import { DoodleHeart, Sparkle, Sprig } from '../components/Decor';
import './Countdown.css';

type Props = {
  unlockAtMs: number;
  now: () => number;
  synced: boolean;
  opening: boolean;
  onUnlock: () => void;
  onAlmostThere: () => void;
};

const t = countdownText;
const UNITS = ['days', 'hours', 'minutes', 'seconds'] as const;

export function Countdown({ unlockAtMs, now, synced, opening, onUnlock, onAlmostThere }: Props) {
  const [, setTick] = useState(0);
  const preloaded = useRef(false);
  const remaining = getRemaining(unlockAtMs, now());
  const done = synced && remaining.totalMs === 0;

  // Re-render on each second boundary (and when the tab comes back).
  useEffect(() => {
    if (opening) return;
    let timer = 0;
    const loop = () => {
      setTick((n) => n + 1);
      const msToNextSecond = (unlockAtMs - now()) % 1000;
      timer = window.setTimeout(loop, (msToNextSecond > 0 ? msToNextSecond : 1000) + 15);
    };
    loop();
    const onVisible = () => document.visibilityState === 'visible' && setTick((n) => n + 1);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [opening, unlockAtMs, now]);

  useEffect(() => {
    if (synced && remaining.totalMs < 90_000 && !preloaded.current) {
      preloaded.current = true;
      onAlmostThere();
    }
    if (done) onUnlock();
  });

  const label = synced
    ? `${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes and ${remaining.seconds} seconds left`
    : 'Loading the countdown';

  return (
    <section className={`countdown ${opening || done ? 'is-opening' : ''}`} aria-label="Birthday countdown">
      <div className="countdown__floaters" aria-hidden="true">
        <Sparkle className="f1" />
        <Sparkle className="f2" />
        <DoodleHeart className="f3" />
        <Sparkle className="f4" />
        <DoodleHeart className="f5" />
        <Sparkle className="f6" />
      </div>

      <div className="countdown__inner">
        <p className="eyebrow countdown__eyebrow">
          <span className="line" /> {t.eyebrow} <span className="line" />
        </p>

        <div className="envelope" aria-hidden="true">
          <div className="envelope__back" />
          <div className="envelope__card">
            <span className="hand">{t.opening}</span>
            <DoodleHeart className="envelope__heart" />
          </div>
          <div className="envelope__pocket" />
          <div className="envelope__flap" />
          <div className="envelope__seal">N</div>
          <Sprig className="envelope__sprig" />
        </div>

        <h1 className="countdown__title">{t.title}</h1>

        <div className="countdown__clock" role="timer" aria-label={label}>
          {UNITS.map((unit) => (
            <div className="countdown__unit" key={unit}>
              <span className="countdown__num">{synced ? pad2(remaining[unit]) : '--'}</span>
              <span className="countdown__label">{t.labels[unit]}</span>
            </div>
          ))}
        </div>

        <p className="hand countdown__note">{t.note}</p>
      </div>
    </section>
  );
}
