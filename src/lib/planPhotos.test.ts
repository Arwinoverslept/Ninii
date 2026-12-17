import { describe, expect, it } from 'vitest';
import { normalizePhotos, planPhotos } from './planPhotos';

const make = (n: number, extra: Record<number, object> = {}) =>
  normalizePhotos(Array.from({ length: n }, (_, i) => ({ src: `/p${i}.jpg`, ...extra[i] })));

describe('planPhotos', () => {
  it('handles no photos', () => {
    expect(planPhotos([])).toEqual({ cover: null, gallery: [], story: [] });
  });
  it('splits 15 photos without duplicates', () => {
    const plan = planPhotos(make(15));
    expect(plan.cover?.src).toBe('/p0.jpg');
    const ids = [...plan.gallery, ...plan.story].map((p) => p.id);
    expect(new Set(ids).size).toBe(14);
    expect(plan.story.length).toBeGreaterThan(3);
  });
  it('respects cover and story flags', () => {
    const plan = planPhotos(make(10, { 4: { cover: true }, 7: { story: true } }));
    expect(plan.cover?.src).toBe('/p4.jpg');
    expect(plan.story.map((p) => p.src)).toEqual(['/p7.jpg']);
    expect(plan.gallery.find((p) => p.src === '/p7.jpg')).toBeUndefined();
  });
  it('fills pages even with few photos', () => {
    const plan = planPhotos(make(4));
    expect(plan.gallery.length).toBe(4);
    expect(plan.story.length).toBe(4);
  });
});

import { shuffleAfterFirst } from './planPhotos';

describe('shuffleAfterFirst', () => {
  it('keeps the first item first and keeps every item', () => {
    const list = Array.from({ length: 20 }, (_, i) => i + 1);
    for (let run = 0; run < 25; run++) {
      const out = shuffleAfterFirst(list);
      expect(out[0]).toBe(1);
      expect([...out].sort((a, b) => a - b)).toEqual(list);
    }
  });
  it('handles empty lists', () => {
    expect(shuffleAfterFirst([])).toEqual([]);
  });
});
