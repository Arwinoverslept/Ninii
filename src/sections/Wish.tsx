import { useEffect, useState, type CSSProperties } from 'react';
import { wishText } from '../config/content';
import { Confetti } from '../components/Confetti';
import { Sparkle } from '../components/Decor';
import { useReducedMotion } from '../hooks/useReducedMotion';
import './Wish.css';

const t = wishText;
const CANDLES = 5;

export function Wish() {
  const [lit, setLit] = useState<boolean[]>(() => Array(CANDLES).fill(true));
  const [celebrating, setCelebrating] = useState(false);
  const [party, setParty] = useState(0); // remounts confetti for replays
  const reduced = useReducedMotion();
  const allOut = lit.every((l) => !l);

  useEffect(() => {
    if (!allOut) return;
    const start = window.setTimeout(() => {
      setCelebrating(true);
      setParty((n) => n + 1);
    }, reduced ? 0 : 650);
    return () => window.clearTimeout(start);
  }, [allOut, reduced]);

  useEffect(() => {
    if (!party) return;
    const stop = window.setTimeout(() => setParty(0), 6000);
    return () => window.clearTimeout(stop);
  }, [party]);

  const blowOne = (i: number) => setLit((l) => l.map((v, j) => (j === i ? false : v)));

  const blowAll = () => {
    if (reduced) return setLit(Array(CANDLES).fill(false));
    // a little left-to-right gust
    lit.forEach((on, i) => on && window.setTimeout(() => blowOne(i), i * 110));
  };

  const relight = () => {
    setCelebrating(false);
    setParty(0);
    setLit(Array(CANDLES).fill(true));
  };

  return (
    <section className={`wish ${allOut ? 'is-out' : ''} ${celebrating ? 'is-celebrating' : ''}`} aria-labelledby="wish-title">
      <div className="wish__glow" aria-hidden="true" />
      {party > 0 && <Confetti key={party} />}

      <div className="wish__inner">
        <h2 id="wish-title" className="wish__title">{t.title}</h2>
        <p className="wish__prompt">{t.prompt}</p>

        <div className="cake">
          <div className="cake__candles">
            {lit.map((on, i) => (
              <button
                key={i}
                type="button"
                className={`candle ${on ? 'is-lit' : 'is-out'}`}
                onClick={() => on && blowOne(i)}
                aria-label={on ? `Blow out candle ${i + 1}` : `Candle ${i + 1} is out`}
                aria-disabled={!on}
                style={{ '--i': i } as CSSProperties}
              >
                <span className="candle__flame" aria-hidden="true" />
                <span className="candle__smoke" aria-hidden="true">
                  <i /><i /><i />
                </span>
                <span className="candle__stick" aria-hidden="true" />
              </button>
            ))}
          </div>
          <div className="cake__top" aria-hidden="true" />
          <div className="cake__bottom" aria-hidden="true" />
          <div className="cake__plate" aria-hidden="true" />
          <Sparkle className="cake__s1" />
          <Sparkle className="cake__s2" />
          <Sparkle className="cake__s3" />
        </div>

        <div className="wish__controls">
          {!allOut ? (
            <>
              <p className="hand wish__hint">{t.hint}</p>
              <button type="button" className="pill" onClick={blowAll}>
                {t.button}
              </button>
            </>
          ) : (
            <button type="button" className="pill pill--ghost" onClick={relight}>
              {t.relight}
            </button>
          )}
        </div>

        <div className="wish__message" aria-live="polite">
          {celebrating && <p>{t.message}</p>}
        </div>
      </div>
    </section>
  );
}
