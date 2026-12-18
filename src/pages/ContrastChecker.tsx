import { useId, useState } from 'react';
import { ArrowLeftRight, Check, X } from 'lucide-react';
import ToolShell from '../components/tools/ToolShell';
import { actionClass, fieldClass } from '../components/tools/styles';
import {
  apcaGuide,
  apcaLc,
  formatRatio,
  parseColor,
  toHex,
  toOklchString,
  toRgbString,
  wcagRatio,
  wcagResults,
  type Rgb,
} from '../utils/colorMath.mjs';

const START_TEXT = '#6B7280';
const START_BACKGROUND = '#FFFFFF';

interface FieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
}

/** One color: a text box that takes hex, rgb() or oklch(), a native picker, and the same color in all three forms. */
function ColorField({ label, value, onChange }: FieldProps) {
  const id = useId();
  const parsed = parseColor(value);
  const pickerValue = parsed.ok ? toHex(parsed.color).toLowerCase() : '#000000';
  return (
    <div className="rounded-3xl border border-line/10 bg-panel p-5 sm:p-6">
      <label htmlFor={id} className="text-lg font-extrabold text-ink">
        {label}
      </label>
      <div className="mt-3 flex items-stretch gap-3">
        <input
          type="color"
          aria-label={`${label}, color picker`}
          value={pickerValue}
          onChange={(e) => onChange(e.target.value.toUpperCase())}
          className="h-12 w-14 shrink-0 cursor-pointer rounded-xl border border-line/20 bg-well p-1"
        />
        <input
          id={id}
          type="text"
          inputMode="text"
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-invalid={!parsed.ok}
          aria-describedby={`${id}-help`}
          placeholder="#6B7280, rgb(107 114 128), or oklch(0.55 0.02 260)"
          className={`${fieldClass} min-w-0 font-mono`}
        />
      </div>
      <div id={`${id}-help`} className="mt-3 min-h-[1.5rem] text-sm">
        {parsed.ok ? (
          <>
            <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 font-mono text-muted">
              <dt>Hex</dt>
              <dd className="text-ink">{toHex(parsed.color)}</dd>
              <dt>RGB</dt>
              <dd className="text-ink">{toRgbString(parsed.color)}</dd>
              <dt>OKLCH</dt>
              <dd className="text-ink">{toOklchString(parsed.color)}</dd>
            </dl>
            {parsed.clipped && (
              <p className="mt-2 text-muted">That OKLCH color is outside sRGB. The checker uses the nearest sRGB color shown above.</p>
            )}
          </>
        ) : (
          <p role="alert" className="text-ink">
            {parsed.error}
          </p>
        )}
      </div>
    </div>
  );
}

export default function ContrastChecker() {
  const [fgText, setFgText] = useState(START_TEXT);
  const [bgText, setBgText] = useState(START_BACKGROUND);

  // While a box holds something unreadable, keep using the last color that parsed.
  const [lastFg, setLastFg] = useState<Rgb>(() => (parseColor(START_TEXT) as { color: Rgb }).color);
  const [lastBg, setLastBg] = useState<Rgb>(() => (parseColor(START_BACKGROUND) as { color: Rgb }).color);

  const setFg = (value: string) => {
    setFgText(value);
    const p = parseColor(value);
    if (p.ok) setLastFg(p.color);
  };
  const setBg = (value: string) => {
    setBgText(value);
    const p = parseColor(value);
    if (p.ok) setLastBg(p.color);
  };
  const swap = () => {
    setFgText(bgText);
    setBgText(fgText);
    setLastFg(lastBg);
    setLastBg(lastFg);
  };

  const fg = lastFg;
  const bg = lastBg;
  const ratio = wcagRatio(fg, bg);
  const results = wcagResults(ratio);
  const lc = apcaLc(fg, bg);
  const guide = apcaGuide(lc);
  const preview = { color: toHex(fg), backgroundColor: toHex(bg) };

  return (
    <ToolShell
      slug="contrast-checker"
      title="Color contrast checker"
      lead="Type or pick a text color and a background color. See the WCAG 2.1 contrast ratio with AA and AAA results, and the APCA lightness contrast (Lc), as you type."
      privacyNote="Everything is worked out in this page. No colors are sent anywhere or saved."
      cta={{
        heading: 'Export palettes to SwiftUI, CSS, Procreate and Adobe with Opalite',
        body: (
          <>
            <p>
              Opalite is a color manager for iPhone, iPad, Mac, Apple Watch, Apple TV and Vision Pro. It checks WCAG and APCA contrast, works in OKLCH and Display P3, and keeps every palette in sync over iCloud.
            </p>
            <p>The contrast checker in Opalite is free. The SwiftUI, CSS, Procreate and Adobe ASE exports are part of Onyx, Opalite’s one-time purchase.</p>
          </>
        ),
        button: 'Get Opalite',
        notice: 'Opalite is not affiliated with or endorsed by the W3C.',
      }}
    >
      <div className="grid items-start gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <ColorField label="Text color" value={fgText} onChange={setFg} />
        <div className="flex justify-center lg:pt-16">
          <button type="button" onClick={swap} className={actionClass} aria-label="Swap text and background colors">
            <ArrowLeftRight size={18} aria-hidden="true" />
            <span className="lg:sr-only">Swap</span>
          </button>
        </div>
        <ColorField label="Background color" value={bgText} onChange={setBg} />
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <section aria-labelledby="results" className="lg:col-span-5">
          <h2 id="results" className="text-2xl font-extrabold tracking-[-0.02em] text-ink">
            Results
          </h2>

          <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-muted/70">WCAG 2.1 contrast ratio</p>
          <p className="mt-1 text-6xl font-extrabold tabular-nums tracking-[-0.04em] text-ink" aria-live="polite">
            {formatRatio(ratio)}
          </p>
          <ul className="mt-5 list-none divide-y divide-line/10 border-y border-line/10 p-0">
            {results.map((r) => (
              <li key={r.id} className="flex items-center justify-between gap-4 py-3">
                <span className="text-ink">
                  {r.label}
                  <span className="ml-2 text-sm tabular-nums text-muted">needs {r.min}:1</span>
                </span>
                <span className="inline-flex items-center gap-1.5 font-extrabold text-ink">
                  {r.pass ? <Check size={18} aria-hidden="true" /> : <X size={18} aria-hidden="true" />}
                  {r.pass ? 'Pass' : 'Fail'}
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-muted">
            Large text means at least 24 px, or at least 18.66 px and bold. Results use the exact ratio, so 4.499 does not round up to 4.5.
          </p>

          <p className="mt-8 text-xs font-bold uppercase tracking-[0.18em] text-muted/70">APCA lightness contrast</p>
          <p className="mt-1 text-4xl font-extrabold tabular-nums tracking-[-0.03em] text-ink" aria-live="polite">
            Lc {lc.toFixed(1)}
          </p>
          <p className="mt-2 text-muted">
            {guide ? `Rule of thumb: ${guide.label.toLowerCase()} (Lc ${guide.min} or more).` : 'Below Lc 30. Too faint for text.'}
          </p>
          <p className="mt-3 text-sm text-muted">
            APCA (version 0.0.98G-4g) is a draft method and is not part of WCAG 2.1. It depends on which color is the text, so swapping the colors changes
            the number: positive Lc is dark text on a light background, negative is light text on dark. The guide is a rule of thumb for body text (90 preferred,
            75 minimum), content text (60), large headlines (45) and incidental text (30), not a pass or fail.
          </p>
        </section>

        <section aria-labelledby="preview" className="lg:col-span-7">
          <h2 id="preview" className="text-2xl font-extrabold tracking-[-0.02em] text-ink">
            Preview
          </h2>
          <div className="mt-5 rounded-3xl border border-line/20 p-6 sm:p-8" style={preview}>
            <p className="text-[1.5rem] leading-tight">Large text, 24 px</p>
            <p className="mt-1 text-[1.1666rem] font-bold leading-snug">Bold large text, 18.66 px</p>
            <p className="mt-5 text-base leading-relaxed">
              Body text, 16 px. The quick brown fox jumps over the lazy dog, and the rest of the line goes on long enough to wrap, so you can judge how a
              paragraph reads in these two colors.
            </p>
            <p className="mt-4 text-sm leading-relaxed">Small text, 14 px. Fine print, captions and labels need the most contrast.</p>
          </div>
          <p className="mt-3 text-sm text-muted">
            This panel uses your two colors exactly. Contrast depends on font size and weight as well as color, so judge the sample at the size you plan to use.
          </p>
        </section>
      </div>
    </ToolShell>
  );
}
