import { introText } from '../config/content';
import { usePhotos } from '../components/PhotoContext';
import { Polaroid } from '../components/Polaroid';
import { DoodleHeart, Sparkle, Sprig, Tape } from '../components/Decor';
import './Intro.css';

const t = introText;

export function Intro() {
  const { cover, openLightbox } = usePhotos();

  return (
    <section className="intro" aria-labelledby="intro-title">
      <div className="intro__text">
        <p className="eyebrow intro__eyebrow">{t.eyebrow}</p>
        <h1 id="intro-title" className="intro__title">
          <span className="intro__hb">{t.title}</span>
          <span className="intro__name">{t.name}</span>
        </h1>
        <p className="intro__body">{t.body}</p>
      </div>

      {cover && (
        <div className="intro__photo">
          <span className="intro__paper" aria-hidden="true" />
          <Polaroid photo={cover} rotate={3} eager onOpen={() => openLightbox([cover], 0)}>
            <Tape className="top" />
          </Polaroid>
          <Sparkle className="intro__s1" />
          <Sparkle className="intro__s2" />
          <Sprig className="intro__sprig" />
          <DoodleHeart className="intro__heart" />
        </div>
      )}

      <a className="intro__cue" href="#collection">
        <span className="hand">{t.accent}</span>
        <svg viewBox="0 0 24 40" aria-hidden="true"><path d="M12 2c-1 12 1 24 0 34M5 29l7 8 7-8" /></svg>
      </a>
    </section>
  );
}
