import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Eye, EyeOff, Shuffle } from 'lucide-react';
import ToolShell from '../components/tools/ToolShell';
import { actionClass, fieldClass } from '../components/tools/styles';
import { TIMER_CHOICES, TWISTS, WORD_CATEGORIES, WORD_COUNT } from '../data/drawingWords.mjs';

const STORAGE_KEY = 'farside.tools.drawing-word-generator.v1';

type Difficulty = 'easy' | 'medium' | 'hard' | 'mixed';
const LEVELS: { id: Difficulty; label: string; level: number | null }[] = [
  { id: 'easy', label: 'Easy', level: 1 },
  { id: 'medium', label: 'Medium', level: 2 },
  { id: 'hard', label: 'Hard', level: 3 },
  { id: 'mixed', label: 'Mixed', level: null },
];

interface Prefs {
  category: string;
  difficulty: Difficulty;
  timerOn: boolean;
  seconds: number;
  twistOn: boolean;
}
const DEFAULT_PREFS: Prefs = { category: 'all', difficulty: 'mixed', timerOn: false, seconds: 60, twistOn: false };

function loadPrefs(): Prefs {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const p = JSON.parse(raw) as Partial<Prefs>;
    return {
      category: p.category === 'all' || WORD_CATEGORIES.some((c) => c.id === p.category) ? (p.category as string) : 'all',
      difficulty: LEVELS.some((l) => l.id === p.difficulty) ? (p.difficulty as Difficulty) : 'mixed',
      timerOn: p.timerOn === true,
      seconds: TIMER_CHOICES.includes(p.seconds as number) ? (p.seconds as number) : 60,
      twistOn: p.twistOn === true,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

const pick = <T,>(list: T[]): T => list[Math.floor(Math.random() * list.length)];
const clock = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

export default function DrawingWordGenerator() {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  const [ready, setReady] = useState(false);
  const [word, setWord] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [twist, setTwist] = useState<(typeof TWISTS)[number] | null>(null);
  const [timeLeft, setTimeLeft] = useState<number | null>(null);
  const [running, setRunning] = useState(false);
  const recent = useRef<string[]>([]);
  const endsAt = useRef(0);

  useEffect(() => {
    setPrefs(loadPrefs());
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // Storage can be blocked; the generator still works.
    }
  }, [prefs, ready]);

  const pool = useMemo(() => {
    const level = LEVELS.find((l) => l.id === prefs.difficulty)?.level ?? null;
    return WORD_CATEGORIES.filter((c) => prefs.category === 'all' || c.id === prefs.category)
      .flatMap((c) => c.words)
      .filter(([, d]) => level === null || d === level)
      .map(([w]) => w);
  }, [prefs.category, prefs.difficulty]);

  // Countdown: derived from a deadline, so a throttled background tab cannot drift.
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((endsAt.current - Date.now()) / 1000));
      setTimeLeft(left);
      if (left === 0) setRunning(false);
    }, 250);
    return () => window.clearInterval(id);
  }, [running]);

  const stopTimer = () => {
    setRunning(false);
    setTimeLeft(null);
  };

  const draw = useCallback(() => {
    if (pool.length === 0) return;
    const avoid = new Set(recent.current);
    const fresh = pool.filter((w) => !avoid.has(w));
    const next = pick(fresh.length > 0 ? fresh : pool);
    recent.current = [...recent.current, next].slice(-Math.min(12, Math.max(0, pool.length - 1)));
    setWord(next);
    setRevealed(false);
    setTwist(prefs.twistOn ? pick(TWISTS) : null);
    setRunning(false);
    setTimeLeft(null);
  }, [pool, prefs.twistOn]);

  const startTimer = () => {
    endsAt.current = Date.now() + prefs.seconds * 1000;
    setTimeLeft(prefs.seconds);
    setRunning(true);
  };

  const update = (patch: Partial<Prefs>) => setPrefs((p) => ({ ...p, ...patch }));
  const timesUp = timeLeft === 0 && !running;

  return (
    <ToolShell
      slug="drawing-word-generator"
      title="Drawing word generator"
      lead="Get a secret word for the next person to draw. Pick a category and a difficulty, keep the word hidden until the artist is ready, and add a timer or a silly twist if the table wants one."
      privacyNote="Words are picked in this page. Your choices are kept in this browser’s local storage, and nothing is sent anywhere."
      cta={{
        heading: 'Play the whole game in Bad Artist',
        body: (
          <>
            <p>
              Bad Artist is the drawing and guessing party game, on iPhone Duo, iPhone and iPad. One player draws a secret word and everyone else shouts guesses. Nobody has to draw well.
            </p>
            <p>The game has four modes, five twists, and over 4,000 words in 21 themed packs. All four modes and all five twists are free, along with 11 of the word packs.</p>
          </>
        ),
        button: 'Get Bad Artist',
      }}
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <section aria-labelledby="options" className="lg:col-span-4">
          <h2 id="options" className="text-2xl font-extrabold tracking-[-0.02em] text-ink">
            Options
          </h2>

          <div className="mt-5">
            <label htmlFor="category" className="text-sm font-bold text-ink">
              Category
            </label>
            <select id="category" value={prefs.category} onChange={(e) => update({ category: e.target.value })} className={`${fieldClass} mt-2`}>
              <option value="all">Everything</option>
              {WORD_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <fieldset className="mt-6">
            <legend className="text-sm font-bold text-ink">Difficulty</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {LEVELS.map((l) => (
                <label key={l.id} className="cursor-pointer">
                  <input
                    type="radio"
                    name="difficulty"
                    value={l.id}
                    checked={prefs.difficulty === l.id}
                    onChange={() => update({ difficulty: l.id })}
                    className="peer sr-only"
                  />
                  <span className="inline-block rounded-full border border-line/20 px-4 py-2 font-bold text-muted transition-colors hover:border-line/50 hover:text-ink peer-checked:border-ink peer-checked:bg-line/10 peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal">
                    {l.label}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-6 space-y-3">
            <label className="flex cursor-pointer items-center gap-3 text-ink">
              <input type="checkbox" checked={prefs.twistOn} onChange={(e) => update({ twistOn: e.target.checked })} className="h-5 w-5 accent-[rgb(var(--signal))]" />
              Add a silly drawing twist
            </label>
            <label className="flex cursor-pointer items-center gap-3 text-ink">
              <input type="checkbox" checked={prefs.timerOn} onChange={(e) => update({ timerOn: e.target.checked })} className="h-5 w-5 accent-[rgb(var(--signal))]" />
              Use a countdown timer
            </label>
            {prefs.timerOn && (
              <div className="flex items-center gap-2 pl-8">
                {TIMER_CHOICES.map((s) => (
                  <label key={s} className="cursor-pointer">
                    <input type="radio" name="seconds" checked={prefs.seconds === s} onChange={() => update({ seconds: s })} className="peer sr-only" />
                    <span className="inline-block rounded-full border border-line/20 px-3 py-1 text-sm font-bold tabular-nums text-muted peer-checked:border-ink peer-checked:bg-line/10 peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal">
                      {s} s
                    </span>
                  </label>
                ))}
              </div>
            )}
          </div>

          <p className="mt-6 text-sm text-muted">
            {pool.length} words in this pool, from a list of {WORD_COUNT}. Words you just had are skipped until the pool runs low.
          </p>
        </section>

        <section aria-labelledby="word" className="lg:col-span-8">
          <h2 id="word" className="sr-only">
            Your word
          </h2>
          <div className="rounded-3xl border border-line/10 bg-panel p-6 sm:p-10">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted/70">Secret word</p>
            <div className="mt-4 flex min-h-[5.5rem] items-center" aria-live="polite">
              {word === null ? (
                <p className="text-xl text-muted">Press New word to start.</p>
              ) : revealed ? (
                <p className="text-5xl font-extrabold leading-tight tracking-[-0.03em] text-ink [text-wrap:balance] sm:text-6xl">{word}</p>
              ) : (
                <p className="text-5xl font-extrabold tracking-[0.2em] text-muted/70" aria-label="Word hidden">
                  ••••••
                </p>
              )}
            </div>

            {twist && (
              <div className="mt-6 border-t border-line/10 pt-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted/70">Twist</p>
                <p className="mt-2 text-xl text-ink">
                  <span className="font-extrabold">{twist.name}.</span> <span className="text-muted">{twist.rule}</span>
                </p>
              </div>
            )}

            {prefs.timerOn && word !== null && (
              <div className="mt-6 border-t border-line/10 pt-5">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-muted/70">Timer</p>
                <div className="mt-2 flex flex-wrap items-center gap-4">
                  <p role="timer" aria-live="off" className="min-w-[5ch] text-4xl font-extrabold tabular-nums tracking-[-0.03em] text-ink">
                    {clock(timeLeft ?? prefs.seconds)}
                  </p>
                  {running ? (
                    <button type="button" onClick={stopTimer} className={actionClass}>
                      Stop
                    </button>
                  ) : (
                    <button type="button" onClick={startTimer} className={actionClass}>
                      {timesUp ? 'Start again' : `Start ${prefs.seconds} s`}
                    </button>
                  )}
                  <p role="status" className="font-extrabold text-ink">
                    {timesUp ? 'Time’s up. Pens down.' : ''}
                  </p>
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={draw} disabled={pool.length === 0} className={actionClass}>
                <Shuffle size={18} aria-hidden="true" />
                New word
              </button>
              <button type="button" onClick={() => setRevealed((r) => !r)} disabled={word === null} className={actionClass} aria-pressed={revealed}>
                {revealed ? <EyeOff size={18} aria-hidden="true" /> : <Eye size={18} aria-hidden="true" />}
                {revealed ? 'Hide word' : 'Show word'}
              </button>
              {prefs.twistOn && word !== null && (
                <button type="button" onClick={() => setTwist(pick(TWISTS))} className={actionClass}>
                  New twist
                </button>
              )}
            </div>
          </div>
          <p className="mt-4 max-w-2xl text-sm text-muted">
            Pass the phone to the artist, press Show word, and hide it again before anyone else looks. Everyone else shouts guesses. The twists here are house rules
            for this page; they are not the twists inside Bad Artist.
          </p>
        </section>
      </div>
    </ToolShell>
  );
}
