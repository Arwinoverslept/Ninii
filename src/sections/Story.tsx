import { useState } from 'react';
import { storyText } from '../config/content';
import { usePhotos } from '../components/PhotoContext';
import { Polaroid } from '../components/Polaroid';
import { SafeImage } from '../components/SafeImage';
import { Bow, DoodleHeart, Sparkle, Sprig, Tape } from '../components/Decor';
import { Reveal } from '../components/Reveal';
import { useInView } from '../hooks/useInView';
import type { Photo } from '../lib/planPhotos';
import './Story.css';

const t = storyText;

/** Hands story photos out to the journal pages, skipping pages there aren't photos for. */
function layout(s: Photo[]) {
  const hero = s[0];
  const duo = s.length >= 3 ? s.slice(1, 3) : [];
  const peek = s.length >= 4 ? s[3] : undefined;
  let deck = s.slice(4, 8);
  let film = s.slice(8);
  if (deck.length === 1) {
    film = [...deck, ...film];
    deck = [];
  }
  if (film.length === 1) {
    deck = [...deck, ...film];
    film = [];
  }
  return { hero, duo, peek, deck, film };
}

export function Story() {
  const { story, openLightbox } = usePhotos();
  if (story.length === 0) return null;
  const { hero, duo, peek, deck, film } = layout(story);
  const open = (p: Photo) => openLightbox(story, story.indexOf(p));

  return (
    <section className="story" aria-labelledby="story-title">
      <Reveal className="section-head">
        <p className="eyebrow">{t.number}</p>
        <h2 id="story-title">{t.title}</h2>
        <span className="rule" />
      </Reveal>

      {hero && (
        <Reveal className="page page--hero">
          <div className="torn-sheet">
            <Bow className="hero__bow" />
            <button type="button" className="mounted" onClick={() => open(hero)} aria-label={`Open ${hero.alt}`}>
              <SafeImage photo={hero} />
              <span className="corner tl" />
              <span className="corner tr" />
              <span className="corner bl" />
              <span className="corner br" />
            </button>
            <Sparkle className="hero__s" />
          </div>
        </Reveal>
      )}

      {duo.length === 2 && (
        <div className="page page--duo">
          <Reveal className="duo__a">
            <Polaroid photo={duo[0]} rotate={-6} onOpen={() => open(duo[0])}>
              <Tape className="corner-l" />
            </Polaroid>
          </Reveal>
          <Reveal className="duo__b" delay={180}>
            <Polaroid photo={duo[1]} rotate={5} onOpen={() => open(duo[1])}>
              <Tape className="top cream" />
            </Polaroid>
          </Reveal>
          <DoodleHeart className="duo__heart" />
          <Sprig className="duo__sprig" />
        </div>
      )}

      {deck.length >= 2 && <Deck photos={deck} />}

      {peek && <Peek photo={peek} onOpen={() => open(peek)} />}

      {film.length >= 2 && (
        <Reveal className="page page--film">
          <div className="film" role="list">
            {film.map((p, i) => (
              <button
                type="button"
                role="listitem"
                className="film__frame"
                key={p.id}
                style={{ rotate: `${i % 2 ? 1.5 : -1.5}deg` }}
                onClick={() => open(p)}
                aria-label={`Open ${p.alt}`}
              >
                <SafeImage photo={p} />
              </button>
            ))}
          </div>
          <Sparkle className="film__s" />
        </Reveal>
      )}
    </section>
  );
}

/** A little stack of polaroids. Tapping sends the top one to the back. */
function Deck({ photos }: { photos: Photo[] }) {
  const [order, setOrder] = useState(() => photos.map((_, i) => i));
  const [leaving, setLeaving] = useState(false);
  const rots = [-4, 5, -8, 7, -2];

  const shuffle = () => {
    if (leaving) return;
    setLeaving(true);
    window.setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setLeaving(false);
    }, 380);
  };

  return (
    <Reveal className="page page--deck">
      <div className="deck">
        {order.map((photoIndex, depth) => {
          const top = depth === 0;
          return (
            <Polaroid
              key={photos[photoIndex].id}
              photo={photos[photoIndex]}
              rotate={rots[photoIndex % rots.length]}
              className={`deck__card ${top && leaving ? 'is-leaving' : ''}`}
              style={{ zIndex: photos.length - depth }}
              onOpen={top ? shuffle : undefined}
              label="Show the next photo"
            />
          );
        })}
      </div>
      <p className="hand deck__hint" aria-hidden="true">
        {t.shuffleHint}
      </p>
    </Reveal>
  );
}

/** A photo tucked in a paper pocket that slides up when it comes into view. */
function Peek({ photo, onOpen }: { photo: Photo; onOpen: () => void }) {
  const [ref, inView] = useInView<HTMLDivElement>({ threshold: 0.45 });
  return (
    <div className={`page page--peek ${inView ? 'is-in' : ''}`} ref={ref}>
      <div className="pocket">
        <Polaroid photo={photo} rotate={-2} onOpen={onOpen} className="pocket__photo" />
        <div className="pocket__front" aria-hidden="true">
          <Sparkle className="pocket__s" />
        </div>
      </div>
    </div>
  );
}
