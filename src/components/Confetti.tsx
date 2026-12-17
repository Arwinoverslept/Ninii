import { useMemo, type CSSProperties } from 'react';
import './Confetti.css';

const COLORS = ['#D8A0A7', '#EBCFD0', '#9C626B', '#FFF9F4', '#E9C9A9'];

/** Lightweight CSS confetti: ~40 elements, removed by the parent when done. */
export function Confetti({ count = 40 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        // deterministic pseudo-random so renders are stable
        const r = (k: number) => ((Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1 + 1) % 1;
        return {
          style: {
            left: `${r(1) * 100}%`,
            background: COLORS[i % COLORS.length],
            '--drift': `${(r(2) - 0.5) * 140}px`,
            '--spin': `${360 + r(3) * 540}deg`,
            animationDelay: `${r(4) * 0.9}s`,
            animationDuration: `${2.8 + r(5) * 2}s`,
            width: `${6 + r(6) * 6}px`,
            height: `${8 + r(7) * 8}px`,
          } as CSSProperties,
          round: i % 4 === 0,
        };
      }),
    [count],
  );
  return (
    <div className="confetti" aria-hidden="true">
      {pieces.map((p, i) => (
        <span key={i} className={p.round ? 'round' : ''} style={p.style} />
      ))}
    </div>
  );
}
