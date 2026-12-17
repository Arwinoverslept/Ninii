import { useState, type CSSProperties } from 'react';
import { PhotoProvider } from './components/PhotoContext';
import { Intro } from './sections/Intro';
import { Gallery } from './sections/Gallery';
import { Story } from './sections/Story';
import { Letter } from './sections/Letter';
import { Wish } from './sections/Wish';
import { Finale } from './sections/Finale';

/** Everything after the countdown. Loaded only once the birthday unlocks. */
export default function Scrapbook({ entranceDelayMs = 0 }: { entranceDelayMs?: number }) {
  // Captured once so the intro animation isn't restarted when the countdown leaves.
  const [delay] = useState(entranceDelayMs);
  return (
    <PhotoProvider>
      <main className="scrapbook" style={{ '--enter-delay': `${delay}ms` } as CSSProperties}>
        <Intro />
        <Gallery />
        <Story />
        <Letter />
        <Wish />
        <Finale />
      </main>
    </PhotoProvider>
  );
}
