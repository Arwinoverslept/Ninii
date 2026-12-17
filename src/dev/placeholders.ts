import type { PhotoEntry } from '../config/photos';

/**
 * DEV ONLY: neutral stand-ins so layouts can be checked before real photos
 * are added. Never used in a production build (see PhotoContext).
 */
const shapes: [number, number][] = [
  [3, 4], [4, 5], [2, 3], [4, 3], [1, 1], [3, 4], [4, 5], [9, 16], [3, 2], [4, 5], [2, 3], [1, 1], [3, 4], [4, 3], [4, 5],
];
const tones = ['#EBCFD0', '#D8A0A7', '#E7D6C8', '#F1DCD6', '#CFAEA6', '#E4C3BF'];

export function devPlaceholders(): PhotoEntry[] {
  return shapes.map(([w, h], i) => {
    const W = w * 200;
    const H = h * 200;
    const tone = tones[i % tones.length];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="100%" height="100%" fill="${tone}"/><circle cx="${W / 2}" cy="${H * 0.38}" r="${Math.min(W, H) * 0.16}" fill="#fff9f4" opacity=".7"/><rect x="${W * 0.28}" y="${H * 0.58}" width="${W * 0.44}" height="${H * 0.5}" rx="${W * 0.2}" fill="#fff9f4" opacity=".55"/><text x="50%" y="${H * 0.93}" font-family="sans-serif" font-size="${Math.min(W, H) * 0.07}" fill="#806B64" text-anchor="middle">placeholder ${i + 1} · ${w}:${h}</text></svg>`;
    return { src: `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`, alt: `Placeholder ${i + 1}` };
  });
}
