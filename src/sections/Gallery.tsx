import { galleryText } from '../config/content';
import { usePhotos } from '../components/PhotoContext';
import { Polaroid } from '../components/Polaroid';
import { DoodleHeart, Sparkle, Tape } from '../components/Decor';
import { Reveal } from '../components/Reveal';
import type { Photo } from '../lib/planPhotos';
import './Gallery.css';

const t = galleryText;

/** Repeating rhythm of scrapbook rows. Each row says how many photos it holds. */
const ROWS = [
  { kind: 'solo-l', count: 1 },
  { kind: 'pair', count: 2 },
  { kind: 'solo-r', count: 1 },
  { kind: 'pair-b', count: 2 },
  { kind: 'solo-c', count: 1 },
] as const;

const ROTATIONS = [-3, 4, -2.5, 2, -4, 3, -1.5, 2.5, -3.5, 1.5];
const TAPES = ['top', 'corner-l', '', 'corner-r', 'top', '', 'corner-l', 'top'];

function chunk(photos: Photo[]) {
  const rows: { kind: string; items: Photo[] }[] = [];
  let i = 0;
  let r = 0;
  while (i < photos.length) {
    const row = ROWS[r % ROWS.length];
    const items = photos.slice(i, i + row.count);
    rows.push({ kind: items.length < row.count ? 'solo-c' : row.kind, items });
    i += row.count;
    r += 1;
  }
  return rows;
}

export function Gallery() {
  const { gallery, openLightbox } = usePhotos();
  if (gallery.length === 0) return null;

  let n = 0;
  return (
    <section className="gallery" id="collection" aria-labelledby="gallery-title">
      <Reveal className="section-head">
        <p className="eyebrow">{t.number}</p>
        <h2 id="gallery-title">{t.title}</h2>
        <span className="rule" />
        <p className="hand">{t.accent}</p>
      </Reveal>

      <div className="gallery__rows">
        {chunk(gallery).map((row, r) => (
          <div className={`g-row ${row.kind}`} key={r}>
            {row.kind === 'solo-c' && <span className="g-paper" aria-hidden="true" />}
            {row.items.map((photo) => {
              const index = n++;
              const tape = TAPES[index % TAPES.length];
              return (
                <Reveal className={`g-item v${index % 6}`} key={photo.id} delay={row.items.length > 1 ? (index % 2) * 140 : 0}>
                  <Polaroid
                    photo={photo}
                    rotate={ROTATIONS[index % ROTATIONS.length]}
                    onOpen={() => openLightbox(gallery, gallery.indexOf(photo))}
                  >
                    {tape && <Tape className={`${tape} ${index % 3 === 2 ? 'cream' : ''}`} />}
                  </Polaroid>
                  {index % 4 === 1 && <Sparkle className="g-spark" />}
                  {index % 6 === 4 && <DoodleHeart className="g-heart" />}
                </Reveal>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
