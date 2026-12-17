import type { CSSProperties, ReactNode } from 'react';
import type { Photo } from '../lib/planPhotos';
import { SafeImage } from './SafeImage';

type Props = {
  photo: Photo;
  rotate?: number;
  onOpen?: () => void;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  eager?: boolean;
  /** Accessible name when it is a button. */
  label?: string;
};

/**
 * A blank-bottomed polaroid (no captions, by design). It is a button when
 * it can be opened, so it works by tap, click and keyboard.
 */
export function Polaroid({ photo, rotate = 0, onOpen, className = '', style, children, eager, label }: Props) {
  const body = (
    <>
      <span className="polaroid__window">
        <SafeImage photo={photo} eager={eager} />
      </span>
      {children}
    </>
  );
  const cls = `polaroid ${className}`;
  const st = { ...style, '--rot': `${rotate}deg` } as CSSProperties;

  return onOpen ? (
    <button type="button" className={cls} style={st} onClick={onOpen} aria-label={label ?? `Open ${photo.alt}`}>
      {body}
    </button>
  ) : (
    <div className={cls} style={st}>
      {body}
    </div>
  );
}
