# For Ninii ♡

A digital birthday scrapbook. It shows a countdown until **15 January 2027, 12:00 AM Philippine time**, then opens by itself into the scrapbook.

Built with Vite, React and TypeScript. No animation libraries: every effect is CSS.

---

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```powershell
npm install
npm run dev
```

Open the address it prints (usually http://localhost:5173). To open it on your phone over the same Wi‑Fi, use the "Network" address it prints.

| Command | What it does |
|---|---|
| `npm run dev` | Local site with live reload |
| `npm run build` | Real site, locked until the birthday, in `dist/` |
| `npm run build:unlocked` | Private preview build that is already open (don't deploy it) |
| `npm run preview` | Serve whatever is in `dist/` |
| `npm test` | Countdown and photo-layout tests |
| `npm run lint` | Code checks |

---

## Photos

**Everything about photos is in one file: `src/config/photos.ts`.**

### Add a photo
1. Put the file in `public/images/ninii/` (jpg, jpeg, png or webp). For example `photo-01.jpg`.
2. Add a line to `src/config/photos.ts`:
   ```ts
   export const photos: PhotoEntry[] = [
     { src: '/images/ninii/photo-01.jpg', cover: true },
     { src: '/images/ninii/photo-02.jpg' },
     { src: '/images/ninii/photo-03.jpg' },
   ];
   ```

### Replace a photo
Put the new file in place with the same name, or change the `src` line.

### Remove a photo
Delete its line. (You can delete the file too.)

### Order
The **first** photo in the list always comes first (it's the big cover photo on the opening page). Everything after it is shuffled into a new order on every visit. To use the exact list order instead, set `SHUFFLE_AFTER_FIRST = false` at the top of `photos.ts`.

### Photo sizes
Each line has the photo's `width` and `height` in pixels. The frame uses that exact shape, so nothing is cropped and the page doesn't jump while photos load. If you add a photo and don't know its size, leave `width`/`height` out. It still shows correctly, but the page may shift a little while it loads.

### Optional settings per photo
| Setting | Effect |
|---|---|
| `cover: true` | The big photo on the "Happy Birthday" page. Without it, the first photo is used. |
| `story: true` | Puts that photo in "A little visual story". If no photo is marked, the site divides them automatically (about 60% gallery, 40% story). |
| `focus: '50% 20%'` | Which part stays in view if a frame ever has to crop (left% top%). |
| `alt: '...'` | Description for screen readers. Default "Photo of Ninii". |

**How photos are shown:** frames take each photo's own shape, so faces and outfits are never cropped. No captions are added. A file that is missing is skipped without leaving a gap.

**Size tip:** phone photos are often 4–8 MB. Before uploading, export them at about **1600 px on the long side, JPEG quality 80–85**. That's usually 250–500 KB each and looks the same on a phone. (Squoosh.app or the Photos app's export option can do this.)

**Before you add photos:** in `npm run dev`, soft pink stand-in shapes fill the layout so you can see it. They never appear in the real build. Add `?nophotos` to the address to see the site with no photos.

---

## The video (after the final reveal)

After she taps **Find out** and the signature appears, a video shows under it with a hand-written "and one more thing ♡".

1. Put the file in `public/videos/` and name it `our-video.mp4`. (Or use any name and change `src` in `src/config/video.ts`.)
2. In `src/config/video.ts`, set `width` and `height` to the video's size. The default is 1080×1920, a normal vertical phone video.
3. Optional: set `poster` to a still image shown before she presses play.

It never autoplays, and it plays inside the page on iPhones. Use **MP4**. iPhone `.mov` files may not play in Chrome or on Android, so export or convert to MP4 first. Keep it under about 30–50 MB so it starts quickly on mobile data. If the file is missing, the video spot just doesn't appear.

---

## Preview mode (see the scrapbook before the birthday)

Preview mode is **off** by default. Ways to see the scrapbook early:

1. **Quickest, local only:** run `npm run dev` and open http://localhost:5173/?preview
2. **Always unlocked on your computer:** copy `.env.example` to `.env.local` and set `VITE_PREVIEW_MODE=true`. Restart `npm run dev`. (`.env.local` is never committed.)
3. **A private build to share with a friend:** `npm run build:unlocked`. Don't deploy this one as the real site. Run `npm run build` again before deploying.

The `?preview` style address switches only work in `npm run dev`. On the real site they're ignored.

## Testing the countdown

In `npm run dev`:

| Address | What you'll see |
|---|---|
| http://localhost:5173/ | Real countdown to 15 Jan 2027, 00:00 Manila |
| http://localhost:5173/?unlockIn=10 | Countdown reaches zero after 10 seconds, then the envelope opens into the scrapbook |
| http://localhost:5173/?now=2027-01-14T23:59:50%2B08:00 | Pretends it's 10 seconds before midnight in Manila |
| http://localhost:5173/?now=2027-01-15T09:00:00%2B08:00 | Pretends it's already the birthday |

(`%2B` is how you type `+` in an address.)

**How the unlock works:** the date is set once in `src/config/birthday.ts` as `2027-01-15T00:00:00+08:00`, which is the same instant on every device (14 Jan, 16:00 UTC). The site doesn't trust the phone's clock. It reads the time from the web server when it loads, and again whenever the tab comes back into view. It then counts with a timer that ignores changes to the device clock. If the server can't be reached, it falls back to the device clock. The numbers never go below zero. At zero, the page opens without needing a refresh.

---

## Where things live

```
public/
  favicon.svg
  images/
    ninii/            ← her photos go here
  videos/             ← the video after the reveal
    decorations/      (spare folder; all decorations are drawn in code)
src/
  config/
    birthday.ts       ← date, timezone, preview mode
    photos.ts         ← photo list
    content.ts        ← all wording (countdown, intro, letter, cake…)
    contentFinale.ts  ← final reveal wording (only file with your name)
    video.ts          ← the video after the reveal
  styles/
    theme.css         ← colours, fonts, shadows
    base.css          ← shared styles (polaroid, tape, doodles)
  sections/           ← one component + CSS per section
    Countdown  Intro  Gallery  Story  Letter  Wish  Finale
  components/         ← Polaroid, SafeImage, Lightbox, Confetti, decorations…
  hooks/              ← trusted clock, scroll reveal, reduced motion
  lib/                ← countdown maths, photo planning (+ tests)
  App.tsx             ← countdown → opening → scrapbook
  Scrapbook.tsx       ← loaded only after unlock
```

To change any wording, edit `src/config/content.ts` or `src/config/contentFinale.ts`. To change colours or fonts, edit `src/styles/theme.css`.

## Deploying

Run `npm run build` and upload the `dist/` folder to any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages). The countdown reads the time from the host's own `Date` response header, which all of these send.

## Known limits

- **It's a static site, so the lock is only a lock in the browser.** Before the birthday, the page doesn't load the scrapbook code or any photo. But someone who knows the exact file paths could still open a photo directly, for example `/images/ninii/photo-01.jpg`. If that matters, upload the photos on the morning of the 14th, or use a host with password protection for the preview.
- If the web server can't be reached when the page loads, the countdown uses the device's clock until it can.
- Photos are served as you upload them. There's no automatic resizing, so follow the size tip above.
