import { memo, useEffect, useRef } from 'react';

// Reels, Inktape's cassette-tape mascot, drawn and moved the way the app does it (ReelsMascot.swift, ReelsEye.swift):
// the same shapes and colours in the same 900 x 700 design space, the idle "waiting" mood (a small bob, looking around,
// blinks with both eyes together, slowly turning reels), the tap reaction (a wobble, a spin of the reels and a grin),
// and a talking mouth that follows his words. The server-rendered markup is one calm, complete pose; everything moves
// only after hydration, straight on the DOM from one requestAnimationFrame loop.

const INK = '#4F5BD5';
const LID = '#B0ABEC';
const PUPIL = '#262E73';
const EYES = [201, 523] as const;
const EYE_Y = 193;

export interface ReelsWord { word: string; start: number; syllables: number }
export interface ReelsLine { length: number; words: ReelsWord[] }

const BLIP = 0.074;

function pick(n: number, count: number) {
  const mask = (1n << 64n) - 1n;
  let z = (BigInt(n) * 0x9e3779b97f4a7c15n) & mask;
  z = ((z ^ (z >> 30n)) * 0xbf58476d1ce4e5b9n) & mask;
  z ^= z >> 27n;
  return Number(z % BigInt(count));
}

function isBlinking(t: number) {
  const spell = 3.6;
  const n = Math.floor(t / spell);
  const phase = t - n * spell;
  const at = 0.3 + (pick(n + 7919, 100) / 100) * 2.6;
  const twice = pick(n + 104729, 5) === 0;
  return (phase >= at && phase < at + 0.13) || (twice && phase >= at + 0.3 && phase < at + 0.43);
}

function easeOutBack(p: number) {
  const c = 1.9;
  const q = Math.min(1, Math.max(0, p)) - 1;
  return 1 + (c + 1) * q * q * q + c * q * q;
}

// How far open the mouth is `elapsed` seconds into a word (ReelsSpeech.mouth).
function mouthOpen(w: ReelsWord, elapsed: number) {
  const length = w.syllables * BLIP;
  if (elapsed < 0 || elapsed >= length) return 0;
  const within = (elapsed % BLIP) / BLIP;
  const pulse = Math.sin(Math.PI * Math.min(1, within / 0.8));
  const v = (w.word.toLowerCase().match(/[aeiou]/) ?? ['e'])[0];
  const wide = ({ a: 1, o: 0.9, e: 0.76, i: 0.64 } as Record<string, number>)[v] ?? 0.56;
  const ends = Math.min(1, elapsed / 0.03, (length - elapsed) / 0.03);
  return wide * ends * (0.42 + 0.58 * pulse);
}

const SHAPE = [0.3, 0.5, 1, 0.45, 0.9, 0.35, 0.8, 0.5, 1, 0.4, 0.3];
const GIGGLE = 0.95;

interface Pose {
  body: string;
  mouth: string;
  smiling: boolean;
  shut: boolean;
  pupils: [number, number][];
  spin: [number, number];
}

interface Input {
  live: boolean;
  t: number;
  giggleAt: number | null;
  speaking: boolean;
  said: { word: ReelsWord; start: number } | null;
}

function pose({ live, t, giggleAt, speaking, said }: Input): Pose {
  const T = live ? t : 0;
  let e = -1;
  if (live && giggleAt !== null) {
    const since = t - giggleAt;
    if (since >= 0 && since < GIGGLE) e = since;
  }
  const giggling = e >= 0;
  const talking = live && speaking;

  let lift = 0, tilt = 0, squash = 0;
  let gx = 0, gy = 0;
  let spinL = T * 0.5, spinR = T * 0.5;
  if (talking) {
    lift = -Math.abs(Math.sin(T * 5)) * 7;
    tilt = Math.sin(T * 2) * 1.5;
    gy = -4;
  } else {
    lift = Math.sin(T * 1.6) * 5;
    tilt = Math.sin(T * 0.8) * 1.2;
    gx = Math.cos(T * 0.6) * 12;
    gy = Math.sin(T * 0.9) * 7;
  }

  const shut = live && isBlinking(T);

  // Idle fidgets: every few seconds, one small thing.
  if (live && !talking && !giggling) {
    const spell = 6.5;
    const n = Math.floor(T / spell);
    const phase = T - n * spell;
    const k = pick(n, 6);
    if (k === 0 && phase > 2.0 && phase < 3.3) gy = 18;
    else if (k === 1 && phase > 1.0 && phase < 2.6) { gx = phase < 1.8 ? -24 : 24; gy = 0; }
    else if (k === 2 && phase > 1.5 && phase < 2.4) { const turn = easeOutBack((phase - 1.5) / 0.9) * 2 * Math.PI; spinL += turn; spinR += turn; }
    else if (k === 3 && phase > 3.0 && phase < 3.45) lift -= Math.sin((Math.PI * (phase - 3.0)) / 0.45) * 18;
    else if (k === 4 && phase > 2.2 && phase < 3.4) { gx = 0; gy = -22; }
  }

  if (giggling) {
    tilt += Math.sin(e * 2 * Math.PI * 6) * 5 * (1 - e / 0.95);
    squash = Math.sin(e * 2 * Math.PI * 4) * 0.045;
    spinL += e * 12; spinR -= e * 12;
  }

  // The mouth.
  let talk = 1;
  if (talking) talk = 0.14 + 0.86 * (said ? mouthOpen(said.word, t - said.start) : 0);
  let size = 16, smile = 16;
  if (talking) { size = 44 * talk; smile = giggling ? 20 : 6; }
  else if (giggling) { size = 10; smile = 34; }
  const travel = talking ? T * 4 : T * 0.7;
  const pts = SHAPE.map((weight, i) => {
    const u = i / (SHAPE.length - 1);
    return [201 + u * 322, 193 + Math.sin(i * 2.1 + travel) * size * weight + smile * (1 - (u * 2 - 1) ** 2)] as const;
  });
  let mouth = `M${pts[0][0]} ${pts[0][1]}`;
  for (let j = 0; j < pts.length - 1; j++) {
    const p0 = pts[Math.max(0, j - 1)], p1 = pts[j], p2 = pts[j + 1], p3 = pts[Math.min(pts.length - 1, j + 2)];
    mouth += `C${p1[0] + (p2[0] - p0[0]) / 5} ${p1[1] + (p2[1] - p0[1]) / 5} ${p2[0] - (p3[0] - p1[0]) / 5} ${p2[1] - (p3[1] - p1[1]) / 5} ${p2[0]} ${p2[1]}`;
  }

  // The pupils sit a touch toward each other and a touch low, kept inside the white.
  const pupils = [1, -1].map((inward) => {
    const lx = gx + inward * 5, ly = gy + 3;
    const sc = Math.min(1, 25 / Math.max(1, Math.hypot(lx, ly)));
    return [lx * sc, ly * sc] as [number, number];
  });

  const body = `translate(450 ${630 + lift}) rotate(${tilt}) scale(${1 + squash * 0.7} ${1 - squash}) translate(-362 -500)`;
  return { body, mouth, smiling: giggling, shut, pupils, spin: [(spinL * 180) / Math.PI, (spinR * 180) / Math.PI] };
}

const STATIC: Pose = pose({ live: false, t: 0, giggleAt: null, speaking: false, said: null });

// The raised foot: a trapezoid with 18-unit rounded corners.
const FOOT = (() => {
  const c = [[162, 366], [562, 366], [596, 494], [128, 494]];
  const r = 18;
  const toward = (a: number[], b: number[]) => {
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
    return [a[0] + ((b[0] - a[0]) / d) * r, a[1] + ((b[1] - a[1]) / d) * r];
  };
  return c.map((p, i) => {
    const a = toward(p, c[(i + 3) % 4]), b = toward(p, c[(i + 1) % 4]);
    return `${i ? 'L' : 'M'}${a[0]} ${a[1]}Q${p[0]} ${p[1]} ${b[0]} ${b[1]}`;
  }).join('') + 'Z';
})();

interface Props {
  line: ReelsLine;
  audioSrc: string;
  /** Called with how many words are said so far, then null when done; only on the first time, and never under Reduce Motion. */
  onReveal?: (count: number | null) => void;
  /**
   * Say the line on his own this many seconds after mounting (no giggle). Browsers may refuse sound before the visitor
   * has interacted with the page; he then mouths the line silently, and a tap still plays it.
   */
  speakAfter?: number;
  className?: string;
}

function Reels({ line, audioSrc, onReveal, speakAfter, className }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const trigger = useRef<() => void>(() => {});

  useEffect(() => {
    const root = svg.current;
    if (!root) return;
    const q = (s: string) => root.querySelector<SVGElement>(`[data-r="${s}"]`)!;
    const body = q('body'), mouth = q('mouth');
    const eyes = [0, 1].map((i) => ({
      shut: q(`shut${i}`), open: q(`open${i}`), arc: q(`arc${i}`), pupil: q(`pupil${i}`), spin: q(`spin${i}`),
    }));
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const audio = new Audio(audioSrc);
    audio.preload = 'auto';

    let giggleAt: number | null = null;
    let speakAt: number | null = null;
    let revealed = false;
    let revealing = false;
    let raf = 0;
    const now = () => performance.now() / 1000;

    const apply = (p: Pose) => {
      body.setAttribute('transform', p.body);
      mouth.setAttribute('d', p.mouth);
      eyes.forEach((eye, i) => {
        const hideOpen = p.shut || p.smiling;
        eye.open.style.display = hideOpen ? 'none' : '';
        eye.shut.style.display = p.shut && !p.smiling ? '' : 'none';
        eye.arc.style.display = p.smiling ? '' : 'none';
        eye.pupil.setAttribute('transform', `translate(${p.pupils[i][0]} ${p.pupils[i][1]})`);
        eye.spin.setAttribute('transform', `rotate(${p.spin[i]})`);
      });
    };

    const frame = () => {
      const t = now();
      let speaking = false;
      let said: Input['said'] = null;
      if (speakAt !== null) {
        const el = t - speakAt;
        if (el > line.length + 0.1) {
          speakAt = null;
          if (revealing) { revealing = false; onReveal?.(null); }
        } else {
          speaking = true;
          let count = 0;
          line.words.forEach((w, i) => { if (el >= w.start) { count = i + 1; said = { word: w, start: speakAt! + w.start }; } });
          if (revealing) onReveal?.(count);
        }
      }
      apply(pose({ live: true, t, giggleAt, speaking, said }));
      raf = requestAnimationFrame(frame);
    };

    const speak = (giggle: boolean) => {
      // Sound always plays (when the browser allows it); Reduce Motion only holds him still.
      audio.currentTime = 0;
      void audio.play().catch(() => {});
      if (motion.matches) {
        // Held still, so nothing paces the words: show the whole line at once.
        if (!revealed && onReveal) { revealed = true; onReveal(null); }
        return;
      }
      const t = now();
      if (giggle) giggleAt = t;
      speakAt = t;
      if (!revealed && onReveal) { revealed = true; revealing = true; onReveal(0); }
    };
    trigger.current = () => speak(true);
    const auto = speakAfter === undefined ? 0 : window.setTimeout(() => speak(false), speakAfter * 1000);

    const run = () => {
      cancelAnimationFrame(raf);
      if (motion.matches) apply(STATIC);
      else raf = requestAnimationFrame(frame);
    };
    run();
    motion.addEventListener('change', run);
    return () => {
      window.clearTimeout(auto);
      cancelAnimationFrame(raf);
      motion.removeEventListener('change', run);
      audio.pause();
      trigger.current = () => {};
    };
  }, [line, audioSrc, onReveal, speakAfter]);

  const eye = (i: number) => {
    const cx = EYES[i];
    return (
      <g key={i}>
        <circle cx={cx} cy={EYE_Y} r={74} fill={LID} />
        <g data-r={`open${i}`}>
          <circle cx={cx} cy={EYE_Y} r={74} fill="#fff" />
          <g data-r={`pupil${i}`} transform={`translate(${STATIC.pupils[i][0]} ${STATIC.pupils[i][1]})`}>
            <g transform={`translate(${cx} ${EYE_Y})`}>
              <circle r={48} fill={PUPIL} />
              <g data-r={`spin${i}`} transform={`rotate(${STATIC.spin[i]})`} stroke={INK} strokeOpacity={0.5} strokeWidth={6.24} strokeLinecap="round">
                {[0, 1, 2, 3, 4, 5].map((n) => {
                  const a = (n * Math.PI) / 3;
                  return <line key={n} x1={Math.cos(a) * 19.2} y1={Math.sin(a) * 19.2} x2={Math.cos(a) * 31.7} y2={Math.sin(a) * 31.7} />;
                })}
              </g>
              <circle cx={-17.3} cy={-18.2} r={13} fill="#fff" />
              <circle cx={20.2} cy={21.1} r={4.8} fill="#fff" fillOpacity={0.8} />
            </g>
          </g>
        </g>
        <path data-r={`shut${i}`} display="none" d={`M${cx - 44} ${EYE_Y + 2}Q${cx} ${EYE_Y + 30} ${cx + 44} ${EYE_Y + 2}`} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <path data-r={`arc${i}`} display="none" d={`M${cx - 46} ${EYE_Y + 16}Q${cx} ${EYE_Y - 52} ${cx + 46} ${EYE_Y + 16}`} fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" />
      </g>
    );
  };

  return (
    <button
      type="button"
      aria-label="Hear Reels"
      onClick={() => trigger.current()}
      className={`block cursor-pointer rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 ${className ?? ''}`}
    >
      <svg ref={svg} viewBox="0 0 900 700" width={900} height={700} aria-hidden="true" className="block h-auto w-full">
        <defs>
          <filter id="reels-shadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="10" stdDeviation="7" floodColor="#000" floodOpacity="0.18" />
          </filter>
          <filter id="reels-foot" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="3" floodColor="#C98B1F" floodOpacity="0.35" />
          </filter>
        </defs>
        <g data-r="body" transform={STATIC.body}>
          <rect width={724} height={500} rx={96} fill="#F1E2BC" filter="url(#reels-shadow)" />
          {[[54, 54], [670, 54], [54, 446], [670, 446]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r={13} fill="#D8C594" />)}
          <rect x={86} y={78} width={552} height={230} rx={115} fill="#C1BDF4" />
          <path data-r="mouth" d={STATIC.mouth} fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" />
          {eye(0)}
          {eye(1)}
          <path d={FOOT} fill="#F5BC45" filter="url(#reels-foot)" />
          {[226, 498].map((x) => <circle key={x} cx={x} cy={444} r={17} fill="#C98B1F" />)}
          {[296, 428].map((x) => <rect key={x} x={x - 12} y={414} width={24} height={24} rx={6} fill="#C98B1F" />)}
          <circle cx={362} cy={402} r={12} fill="#C98B1F" />
        </g>
      </svg>
    </button>
  );
}

export default memo(Reels);
