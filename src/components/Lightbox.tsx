import { useEffect, useRef, useState } from 'react';
import type { Photo } from '../lib/planPhotos';
import './Lightbox.css';

type Props = { list: Photo[]; start: number; onClose: () => void };

/** Full-view photo viewer: tap, swipe, arrow keys, Esc. Uses native <dialog>. */
export function Lightbox({ list, start, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(start);
  const touchX = useRef<number | null>(null);
  const photo = list[index];
  const many = list.length > 1;

  const go = (step: number) => setIndex((i) => (i + step + list.length) % list.length);

  useEffect(() => {
    const d = dialog.current;
    if (!d) return;
    d.showModal();
    document.documentElement.classList.add('no-scroll');
    return () => document.documentElement.classList.remove('no-scroll');
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % list.length);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + list.length) % list.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [list.length]);

  if (!photo) return null;

  return (
    <dialog
      ref={dialog}
      className="lightbox"
      aria-label="Photo viewer"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null || !many) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 45) go(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      <figure className="lightbox__frame" key={photo.id}>
        <img src={photo.src} alt={photo.alt} decoding="async" />
      </figure>
      <button className="lightbox__close" onClick={() => dialog.current?.close()} aria-label="Close photo">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
      </button>
      {many && (
        <div className="lightbox__nav">
          <button onClick={() => go(-1)} aria-label="Previous photo">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <span className="lightbox__count" aria-live="polite">
            {index + 1} / {list.length}
          </span>
          <button onClick={() => go(1)} aria-label="Next photo">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      )}
    </dialog>
  );
}
