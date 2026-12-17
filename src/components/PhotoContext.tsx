import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { photos as configuredPhotos, SHUFFLE_AFTER_FIRST } from '../config/photos';
import { normalizePhotos, planPhotos, shuffleAfterFirst, type Photo, type PhotoPlan } from '../lib/planPhotos';
import { devPlaceholders } from '../dev/placeholders';
import { Lightbox } from './Lightbox';

type Ctx = PhotoPlan & {
  markFailed: (id: string) => void;
  openLightbox: (list: Photo[], index: number) => void;
};

const PhotoCtx = createContext<Ctx | null>(null);

function sourcePhotos() {
  if (configuredPhotos.length > 0) return configuredPhotos;
  if (import.meta.env.DEV && !new URLSearchParams(window.location.search).has('nophotos')) {
    return devPlaceholders();
  }
  return [];
}

export function PhotoProvider({ children }: { children: ReactNode }) {
  // Shuffled once per visit, so the order stays put while she scrolls.
  const [all] = useState(() => {
    const list = normalizePhotos(sourcePhotos());
    return SHUFFLE_AFTER_FIRST ? shuffleAfterFirst(list) : list;
  });
  const [failed, setFailed] = useState<ReadonlySet<string>>(new Set());
  const [box, setBox] = useState<{ list: Photo[]; index: number } | null>(null);

  const markFailed = useCallback((id: string) => {
    setFailed((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
    if (import.meta.env.DEV) console.warn(`[photos] could not load ${id.split('-').slice(1).join('-')} — skipped`);
  }, []);

  const openLightbox = useCallback((list: Photo[], index: number) => setBox({ list, index }), []);

  const plan = useMemo(() => planPhotos(all.filter((p) => !failed.has(p.id))), [all, failed]);
  const value = useMemo(() => ({ ...plan, markFailed, openLightbox }), [plan, markFailed, openLightbox]);

  return (
    <PhotoCtx.Provider value={value}>
      {children}
      {box && <Lightbox list={box.list} start={box.index} onClose={() => setBox(null)} />}
    </PhotoCtx.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePhotos() {
  const ctx = useContext(PhotoCtx);
  if (!ctx) throw new Error('usePhotos must be used inside PhotoProvider');
  return ctx;
}
