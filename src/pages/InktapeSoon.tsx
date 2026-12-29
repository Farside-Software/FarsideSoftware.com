import { useCallback, useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { useRouteMeta } from '../hooks';
import { INKTAPE_RELEASE_DATE, INKTAPE_STORE_URL } from '../config/site';
import { appStoreLink, siteChannel } from '../utils/appStore';
import AppStoreBadge from '../components/AppStoreBadge';
import GlassButton from '../components/GlassButton';
import Reels, { type ReelsLine } from '../components/ReelsMascot';

// Where the home page's Inktape icon goes until the app is out (January 2027): Reels, Inktape's mascot, and one line.
// He idles, says the line in his own voice a second after the page loads, and says it again (with a giggle) when tapped. The audio and word times were rendered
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
  // How many words of the heading are showing; null shows them all. The line stays hidden (on the server too) until
  // Reels says it, a second after the page loads.
  const [shown, setShown] = useState<number | null>(0);
  const reveal = useCallback((count: number | null) => setShown(count), []);

  return (
    <section className="flex min-h-[80vh] items-center justify-center bg-well px-4 pt-28 pb-16 lg:pt-36 lg:pb-24">
      <div className="text-center">
        <Reels line={LINE} audioSrc={AUDIO} onReveal={reveal} speakAfter={1} className="mx-auto w-72 sm:w-96" />
        <h1 className="mt-8 text-4xl font-extrabold tracking-[-0.02em] text-ink sm:text-5xl">
          {HEADING.map((word, i) => (
            <span key={word} className={shown !== null && i >= shown ? 'opacity-0' : undefined}>
              {word}
              {i < HEADING.length - 1 ? ' ' : ''}
            </span>
          ))}
        </h1>
        <div className="mt-8 flex flex-col items-center">
          <AppStoreBadge href={appStoreLink(INKTAPE_STORE_URL, siteChannel('inktape-soon'))} appName="Inktape" preorder />
          <p className="mt-3 text-sm font-semibold text-ink">Out {INKTAPE_RELEASE_DATE}</p>
        </div>
        <div className="mt-6">
          <GlassButton to="/inktape-beta" tone="ghost" size="md">But I can't wait that long</GlassButton>
        </div>
        <LaunchWaitlist />
      </div>
    </section>
  );
}

const WAITLIST_EMAIL = 'nick@farsidesoftware.com';
const EMAILJS = {
  service: import.meta.env.VITE_EMAILJS_SERVICE as string | undefined,
  template: import.meta.env.VITE_EMAILJS_TEMPLATE as string | undefined,
  key: import.meta.env.VITE_EMAILJS_PUBLIC as string | undefined,
};

/** One-field "tell me when it's out" signup, sent through the same EmailJS template and spam guard as the Contact form. */
function LaunchWaitlist() {
  const formRef = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [email, setEmail] = useState('');

  // Set after mount so the prerendered HTML and hydration agree.
  const [ts, setTs] = useState('0');
  useEffect(() => setTs(String(Date.now())), []);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const website = String(formData.get('website') || '');
    const tooFast = Date.now() - Number(formData.get('ts') || 0) < 3000;
    if (website.trim().length > 0 || tooFast) {
      setState('sent');
      return;
    }
    // Local builds without the EmailJS keys show the fallback instead of throwing.
    if (!EMAILJS.service || !EMAILJS.template || !EMAILJS.key) {
      setState('error');
      return;
    }

    setState('sending');
    emailjs
      .sendForm(EMAILJS.service, EMAILJS.template, formRef.current, EMAILJS.key)
      .then(() => setState('sent'))
      .catch(() => setState('error'));
  }

  if (state === 'sent') {
    return (
      <p role="status" aria-live="polite" className="mx-auto mt-10 max-w-sm text-base font-semibold text-ink">
        You're on the list. One email when Inktape is out, nothing else.
      </p>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="mx-auto mt-10 max-w-sm text-left">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <input type="hidden" name="ts" value={ts} />
      <input type="hidden" name="name" value="Inktape launch waitlist" />
      <input type="hidden" name="to_email" value={WAITLIST_EMAIL} />
      <input type="hidden" name="subject" value="Inktape launch waitlist" />
      <input type="hidden" name="title" value="Inktape launch waitlist" />
      <input type="hidden" name="message" value={`Notify ${email} when Inktape launches. Sent from farsidesoftware.com/inktape-soon.`} />

      <label htmlFor="waitlist-email" className="mb-2 block text-center text-sm font-medium text-muted">
        Get one email when Inktape launches in January
      </label>
      <div className="flex gap-2">
        <input
          id="waitlist-email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          required
          autoComplete="email"
          aria-describedby="waitlist-help"
          disabled={state === 'sending'}
          className="min-w-0 flex-1 rounded-xl border border-line/20 bg-panel px-4 py-3 text-base text-ink placeholder:text-muted/70 outline-none transition focus:border-signal focus:ring-2 focus:ring-signal/20"
        />
        <GlassButton type="submit" size="md" disabled={state === 'sending' || !email.trim()} className="shrink-0 disabled:cursor-not-allowed disabled:opacity-40">
          {state === 'sending' ? 'Sending…' : 'Notify me'}
        </GlassButton>
      </div>
      <p id="waitlist-help" className="mt-2 text-center text-xs text-muted/80">
        Used only for the launch note. Never shared.
      </p>
      <div aria-live="polite">
        {state === 'error' && (
          <p className="mt-2 text-center text-sm text-ink">
            That didn't send. Email{' '}
            <a href={`mailto:${WAITLIST_EMAIL}?subject=Inktape%20launch`} className="text-link underline underline-offset-4">
              {WAITLIST_EMAIL}
            </a>{' '}
            instead.
          </p>
        )}
      </div>
    </form>
  );
}
