/**
 * ─────────────────────────────────────────────────────────────
 *  PHOTOS — the only file you edit to add, remove or reorder.
 * ─────────────────────────────────────────────────────────────
 * 1. Put the image in  public/images/ninii/   (jpg, jpeg, png, webp)
 * 2. Add a line below with its width and height in pixels.
 *
 * Order: the FIRST photo always stays first (it's the cover on the
 * opening page). When SHUFFLE_AFTER_FIRST is true, all the others are
 * shuffled into a new order on every visit.
 *
 * Optional fields:
 *   width/height → the photo's real size; the frame takes that exact shape
 *                  (never cropped) and the page doesn't jump while loading
 *   story: true  → used in "A little visual story" instead of the gallery
 *                  (if no photo is marked, the site splits them for you)
 *   focus: '50% 20%' → which part to keep in view if a frame ever crops
 *   alt          → description for screen readers (default "Photo of Ninii")
 *
 * Missing files are skipped quietly.
 */
export type PhotoEntry = {
  src: string;
  width?: number;
  height?: number;
  alt?: string;
  cover?: boolean;
  story?: boolean;
  focus?: string;
};

/** true = photos 2…N appear in a random order each visit. false = list order. */
export const SHUFFLE_AFTER_FIRST = true;

export const photos: PhotoEntry[] = [
  { src: '/images/ninii/1.jpg', width: 720, height: 1280, cover: true },
  { src: '/images/ninii/2.jpg', width: 720, height: 960 },
  { src: '/images/ninii/3.jpg', width: 720, height: 960 },
  { src: '/images/ninii/4.jpg', width: 720, height: 960 },
  { src: '/images/ninii/5.jpg', width: 3024, height: 4032 },
  { src: '/images/ninii/6.jpg', width: 1242, height: 2208 },
  { src: '/images/ninii/7.jpg', width: 1080, height: 1440 },
  { src: '/images/ninii/8.jpg', width: 720, height: 960 },
  { src: '/images/ninii/9.jpg', width: 720, height: 960 },
  { src: '/images/ninii/10.jpg', width: 1608, height: 2144 },
  { src: '/images/ninii/11.jpg', width: 720, height: 1280 },
  { src: '/images/ninii/12.jpg', width: 1080, height: 1920 },
  { src: '/images/ninii/13.jpg', width: 720, height: 1280 },
  { src: '/images/ninii/14.jpg', width: 720, height: 1280 },
  { src: '/images/ninii/15.jpg', width: 720, height: 960 },
  { src: '/images/ninii/16.jpg', width: 960, height: 1280 },
  { src: '/images/ninii/17.jpg', width: 720, height: 1280 },
  { src: '/images/ninii/18.jpg', width: 720, height: 1280 },
  { src: '/images/ninii/19.jpg', width: 720, height: 960 },
  { src: '/images/ninii/20.jpg', width: 3024, height: 4032 },
];
