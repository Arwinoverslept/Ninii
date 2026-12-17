import type { CSSProperties } from 'react';

/** Small hand-drawn decorations. All are decorative: hidden from screen readers. */
type DecoProps = { className?: string; style?: CSSProperties };

export const Sparkle = ({ className = '', style }: DecoProps) => (
  <svg className={`deco sparkle ${className}`} style={style} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 1.5c.6 5.4 2.1 9 10.5 10.5-8.4 1.5-9.9 5.1-10.5 10.5C11.4 17.1 9.9 13.5 1.5 12 9.9 10.5 11.4 6.9 12 1.5z" />
  </svg>
);

export const DoodleHeart = ({ className = '', style }: DecoProps) => (
  <svg className={`deco doodle-heart ${className}`} style={style} viewBox="0 0 40 36" aria-hidden="true">
    <path d="M20.5 33C12 27 3.5 20.8 3 12.6 2.7 7.4 6.3 3.2 11.2 3.4c4 .2 6.8 3 8.6 6.6 1.8-3.9 4.9-6.9 9.1-6.8 4.7.1 8 4.3 7.6 9.3-.6 8-8.8 14.6-16.6 20.3" />
  </svg>
);

export const Sprig = ({ className = '', style }: DecoProps) => (
  <svg className={`deco sprig ${className}`} style={style} viewBox="0 0 64 120" aria-hidden="true">
    <path className="stem" d="M34 118C30 88 31 58 36 30 38 20 40 12 44 4" />
    <path className="leaf" d="M33 92c-9-3-15-10-17-19 9 2 15 9 17 19zM34 70c8-4 14-11 15-20-8 3-14 10-15 20zM35 50c-8-3-13-9-15-17 8 2 13 8 15 17z" />
    <g className="bloom">
      <circle cx="44" cy="8" r="5.5" />
      <circle cx="36" cy="28" r="4" />
      <circle cx="49" cy="40" r="3.2" />
    </g>
  </svg>
);

export const Bow = ({ className = '', style }: DecoProps) => (
  <svg className={`deco bow ${className}`} style={style} viewBox="0 0 80 60" aria-hidden="true">
    <path className="loop" d="M40 24C30 8 12 4 8 12c-4 9 12 17 32 12zM40 24c10-16 28-20 32-12 4 9-12 17-32 12z" />
    <path className="tail" d="M38 26c-6 10-12 20-20 30M42 26c6 10 12 20 20 30" />
    <circle className="knot" cx="40" cy="25" r="4.2" />
  </svg>
);

export const Tape = ({ className = '', style }: DecoProps) => (
  <span className={`tape ${className}`} style={style} aria-hidden="true" />
);
