import type { PhotoEntry } from '../config/photos';

export type Photo = PhotoEntry & { id: string; alt: string };

export type PhotoPlan = { cover: Photo | null; gallery: Photo[]; story: Photo[] };

/**
 * Decides which photo goes where, so components never hard-code photos.
 * - cover: marked `cover`, else the first photo
 * - story: marked `story`; if none marked, the later ~40% (when there are enough)
 * - gallery: everything else
 * With only a few photos, photos are reused rather than leaving pages empty.
 */
export function planPhotos(all: Photo[]): PhotoPlan {
  if (all.length === 0) return { cover: null, gallery: [], story: [] };

  const cover = all.find((p) => p.cover) ?? all[0];
  const rest = all.length >= 6 ? all.filter((p) => p !== cover) : all;

  const marked = rest.filter((p) => p.story);
  let story: Photo[];
  let gallery: Photo[];
  if (marked.length > 0) {
    story = marked;
    gallery = rest.filter((p) => !p.story);
  } else if (rest.length >= 8) {
    const storyCount = Math.min(9, Math.round(rest.length * 0.4));
    gallery = rest.slice(0, rest.length - storyCount);
    story = rest.slice(rest.length - storyCount);
  } else {
    gallery = rest;
    story = rest.length >= 3 ? [...rest].reverse().slice(0, 4) : [];
  }
  if (gallery.length === 0) gallery = rest;
  return { cover, gallery, story };
}

/** Keeps the first photo where it is and shuffles the rest (Fisher–Yates). */
export function shuffleAfterFirst<T>(list: T[], random: () => number = Math.random): T[] {
  const rest = list.slice(1);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return list.length ? [list[0], ...rest] : [];
}

export function normalizePhotos(entries: PhotoEntry[]): Photo[] {
  return entries.map((p, i) => ({ ...p, id: `${i}-${p.src}`, alt: p.alt ?? 'Photo of Ninii' }));
}
