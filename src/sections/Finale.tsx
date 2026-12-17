import { useEffect, useRef, useState } from 'react';
import { finaleText } from '../config/contentFinale';
import { useInView } from '../hooks/useInView';
import { Bow, DoodleHeart, Sparkle } from '../components/Decor';
import { VideoMemory } from '../components/VideoMemory';
import './Finale.css';

const t = finaleText;

/**
 * The scrapbook closes into a cover; tapping "Find out" opens it to the
 * reveal. The signature is not rendered into the page until that tap.
 */
export function Finale() {
  const [ref, inView] = useInView<HTMLElement>({ threshold: 0.4 });
  const [revealed, setRevealed] = useState(false);
  const revealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (revealed) revealRef.current?.focus({ preventScroll: true });
  }, [revealed]);

  return (
    <section
      ref={ref}
      className={`finale ${inView ? 'is-closing' : ''} ${revealed ? 'is-revealed' : ''}`}
      aria-labelledby="finale-question"
    >
      <div className="book" aria-hidden={revealed}>
        <div className="book__page book__page--left" />
        <div className="book__page book__page--right">
          <div className="book__face book__face--inside" />
          <div className="book__face book__face--cover">
            <Bow className="book__bow" />
            <span className="book__title">{t.coverTitle}</span>
            <span className="book__rule" />
            <span className="book__year">{t.coverYear}</span>
            <Sparkle className="book__s" />
          </div>
        </div>
      </div>

      {!revealed ? (
        <div className="finale__ask">
          <h2 id="finale-question" className="finale__question">{t.question}</h2>
          <button type="button" className="finale__btn" onClick={() => setRevealed(true)}>
            {t.button}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" /></svg>
          </button>
        </div>
      ) : (
        <div className="reveal-card" ref={revealRef} tabIndex={-1}>
          <h2 id="finale-question" className="sr-only">{t.question}</h2>
          {t.lines.map((line, i) => (
            <p key={line} className={`reveal-card__line l${i}`}>{line}</p>
          ))}
          <span className="reveal-card__divider" aria-hidden="true">
            <Sparkle /> <Sparkle /> <Sparkle />
          </span>
          <div className="reveal-card__closing">
            {t.closing.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <p className="reveal-card__sign">
            <span>{t.signoffLead}</span>
            <span className="hand">{t.signature}</span>
          </p>
          <DoodleHeart className="reveal-card__heart" />
          <VideoMemory lead={t.videoLead} />
          <button type="button" className="finale__again" onClick={() => window.scrollTo({ top: 0 })}>
            {t.again}
          </button>
        </div>
      )}
    </section>
  );
}
