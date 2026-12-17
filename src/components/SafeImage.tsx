import { useState, type CSSProperties } from 'react';
import type { Photo } from '../lib/planPhotos';
import { usePhotos } from './PhotoContext';

type Props = {
  photo: Photo;
  /** 'natural' keeps the photo's own shape (never crops). 'cover' fills a fixed frame. */
  fit?: 'natural' | 'cover';
  eager?: boolean;
  sizes?: string;
  className?: string;
};

/**
 * One image, done carefully: lazy loads, fades in, keeps its real aspect
 * ratio, and quietly removes itself (via PhotoContext) if the file is missing.
 */
export function SafeImage({ photo, fit = 'natural', eager = false, className = '' }: Props) {
  const { markFailed } = usePhotos();
  const known = photo.width && photo.height ? photo.width / photo.height : null;
  const [loaded, setLoaded] = useState(false);
  const [ratio, setRatio] = useState<number | null>(known);

  const style: CSSProperties =
    fit === 'natural'
      ? { aspectRatio: ratio ? String(ratio) : '4 / 5' }
      : { objectPosition: photo.focus ?? '50% 30%' };

  return (
    <img
      className={`safe-img ${fit} ${loaded ? 'is-loaded' : ''} ${className}`}
      src={photo.src}
      alt={photo.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
      style={style}
      onLoad={(e) => {
        const img = e.currentTarget;
        if (img.naturalWidth && img.naturalHeight) setRatio(img.naturalWidth / img.naturalHeight);
        setLoaded(true);
      }}
      onError={() => markFailed(photo.id)}
    />
  );
}
