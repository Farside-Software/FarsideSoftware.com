import { useCallback, useState } from 'react';
import { useRouteMeta } from '../hooks';
import GlassButton from '../components/GlassButton';
import Reels, { type ReelsLine } from '../components/ReelsMascot';

// Where the home page's Inktape icon goes until the app is out (January 2027): Reels, Inktape's mascot, and one line.
// He idles, and a tap makes him giggle and say the line in his own voice. The audio and word times were rendered
// offline from the app's own synth (TapeSynth.babble, ReelsSpeech); see public/audio.
const HEADING = ['See', 'ya', 'in', 'January!'];
const LINE: ReelsLine = {
  length: 0.714,
  words: [
    { word: 'See', start: 0.18, syllables: 1 },
    { word: 'ya', start: 0.284, syllables: 1 },
    { word: 'in', start: 0.388, syllables: 1 },
    { word: 'January!', start: 0.492, syllables: 3 },
  ],
};
const AUDIO = `${import.meta.env.BASE_URL}audio/reels-see-ya-in-january.m4a`;

export default function InktapeSoon() {
  useRouteMeta();
  // How many words of the heading are showing while he says it the first time; null shows them all (always on the server).
  const [shown, setShown] = useState<number | null>(null);
  const reveal = useCallback((count: number | null) => setShown(count), []);

  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-well px-4 pt-28 pb-16 lg:pt-36 lg:pb-24">
      <div className="text-center">
        <Reels line={LINE} audioSrc={AUDIO} onReveal={reveal} className="mx-auto w-72 sm:w-96" />
        <p aria-hidden="true" className="mt-2 text-sm text-muted">Tap Reels</p>
        <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.02em] text-ink sm:text-5xl">
          {HEADING.map((word, i) => (
            <span key={word} className={shown !== null && i >= shown ? 'opacity-0' : undefined}>
              {word}
              {i < HEADING.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h1>
        <div className="mt-8">
          <GlassButton to="/inktape-beta" size="md">But I can't wait that long</GlassButton>
        </div>
      </div>
    </section>
  );
}
