import { letterText } from '../config/content';
import { Reveal } from '../components/Reveal';
import { DoodleHeart, Sprig } from '../components/Decor';
import './Letter.css';

const t = letterText;

export function Letter() {
  return (
    <section className="letter" aria-labelledby="letter-title">
      <Reveal className="section-head">
        <p className="eyebrow">{t.number}</p>
        <h2 id="letter-title">{t.title}</h2>
        <span className="rule" />
      </Reveal>

      <Reveal as="article" className="letter__paper">
        <span className="letter__clip" aria-hidden="true" />
        <Sprig className="letter__sprig" />
        <p className="hand letter__greeting">{t.greeting}</p>
        {t.paragraphs.map((p, i) => (
          <Reveal as="p" key={i} delay={80}>
            {p}
          </Reveal>
        ))}
        <Reveal as="p" className="letter__closing">
          {t.closing}
        </Reveal>
        <Reveal as="p" className="hand letter__signoff">
          {t.signoff}
        </Reveal>
        <DoodleHeart className="letter__heart" />
      </Reveal>
    </section>
  );
}
