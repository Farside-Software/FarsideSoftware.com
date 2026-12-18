import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import ToolShell from '../components/tools/ToolShell';
import { actionClass } from '../components/tools/styles';
import { FIXES, MODELS, SECTIONS } from '../data/lightShowChecklist.mjs';

const STORAGE_KEY = 'farside.tools.tesla-light-show-checklist.v1';

type Switch = 'multiShow' | 'xlights' | 'multiCar';

interface Saved {
  checked: string[];
  model: string | null;
  switches: Record<Switch, boolean>;
}

const EMPTY: Saved = { checked: [], model: null, switches: { multiShow: false, xlights: false, multiCar: false } };

/** The data keeps source tags like [USB, NW] for review; people never see them. */
const clean = (text: string) => text.replace(/\s*\[[A-Z, ]+\]/g, '').trim();

function load(): Saved {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY;
    const data = JSON.parse(raw) as Partial<Saved>;
    return {
      checked: Array.isArray(data.checked) ? data.checked.filter((x): x is string => typeof x === 'string') : [],
      model: typeof data.model === 'string' ? data.model : null,
      switches: { ...EMPTY.switches, ...(data.switches ?? {}) },
    };
  } catch {
    return EMPTY;
  }
}

export default function TeslaLightShowChecklist() {
  const [state, setState] = useState<Saved>(EMPTY);
  const [ready, setReady] = useState(false);

  // Read the saved ticks after mount, so the prerendered page and the first client render match.
  useEffect(() => {
    setState(load());
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage can be blocked; the checklist still works for this visit.
    }
  }, [state, ready]);

  const sections = useMemo(
    () =>
      SECTIONS.filter((s) => !s.when || state.switches[s.when]).map((s) => ({
        ...s,
        items: s.items.filter((i) => !i.when || state.switches[i.when]),
      })),
    [state.switches],
  );
  const visibleIds = sections.flatMap((s) => s.items.map((i) => i.id));
  const done = visibleIds.filter((id) => state.checked.includes(id)).length;
  const model = MODELS.find((m) => m.id === state.model);

  const toggle = (id: string) =>
    setState((s) => ({ ...s, checked: s.checked.includes(id) ? s.checked.filter((x) => x !== id) : [...s.checked, id] }));
  const setSwitch = (key: Switch, on: boolean) => setState((s) => ({ ...s, switches: { ...s.switches, [key]: on } }));
  const reset = () => setState(EMPTY);

  return (
    <ToolShell
      slug="tesla-light-show-checklist"
      title="Tesla light show USB checklist"
      lead="Tick through the drive, the files, and the car before you plug in. If the car does not accept the show, the fixes underneath cover the usual causes."
      privacyNote="Nothing leaves this page. Your ticks and choices are kept in this browser’s local storage so you can come back to them; Reset clears them."
      cta={{
        heading: 'Let Maestro check the drive for you',
        body: (
          <>
            <p>
              On the Mac, Maestro’s Install to USB checks the drive for these problems before it writes anything. It then writes the .fseq and a matching 44.1 kHz WAV into a top-level LightShow folder and reads them back.
              Multi-car export builds a folder for each car.
            </p>
            <p>
              Maestro makes light shows for every Tesla model that supports them, on iPhone, iPad and Mac. A sample show and your first two exports are free.
            </p>
          </>
        ),
        button: 'Get Maestro',
        notice: 'Maestro is independent and is not affiliated with or endorsed by Tesla, Inc.',
      }}
    >
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <fieldset>
            <legend className="text-xs font-bold uppercase tracking-[0.18em] text-muted/70">Your car</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {MODELS.map((m) => (
                <label key={m.id} className="cursor-pointer">
                  <input
                    type="radio"
                    name="model"
                    value={m.id}
                    checked={state.model === m.id}
                    onChange={() => setState((s) => ({ ...s, model: m.id }))}
                    className="peer sr-only"
                  />
                  <span className="inline-block rounded-full border border-line/20 px-4 py-2 font-bold text-muted transition-colors hover:border-line/50 hover:text-ink peer-checked:border-ink peer-checked:bg-line/10 peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal">
                    {m.name}
                  </span>
                </label>
              ))}
            </div>
            <p className="mt-4 min-h-[3rem] max-w-2xl text-muted" aria-live="polite">
              {model ? (
                <>
                  <span className="font-bold text-ink">{model.name}.</span> {clean(model.note)}
                </>
              ) : (
                'Pick your model for notes that apply to it. The drive rules are the same for every model.'
              )}
            </p>
          </fieldset>

          <fieldset className="mt-8">
            <legend className="text-xs font-bold uppercase tracking-[0.18em] text-muted/70">Your setup</legend>
            <div className="mt-3 space-y-2">
              {(
                [
                  ['multiShow', 'More than one show on the drive'],
                  ['multiCar', 'Running more than one car'],
                  ['xlights', 'I built the show in xLights'],
                ] as [Switch, string][]
              ).map(([key, label]) => (
                <label key={key} className="flex cursor-pointer items-center gap-3 text-ink">
                  <input type="checkbox" checked={state.switches[key]} onChange={(e) => setSwitch(key, e.target.checked)} className="h-5 w-5 accent-[rgb(var(--signal))]" />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-line/10 pt-6">
            <div className="min-w-[12rem] flex-1">
              <p className="font-extrabold tabular-nums text-ink" aria-live="polite">
                {done} of {visibleIds.length} done
              </p>
              <div
                role="progressbar"
                aria-label="Checklist progress"
                aria-valuemin={0}
                aria-valuemax={visibleIds.length}
                aria-valuenow={done}
                className="mt-2 h-1.5 w-full max-w-sm overflow-hidden rounded-full bg-line/10"
              >
                <div className="h-full rounded-full bg-signal" style={{ width: `${visibleIds.length ? (done / visibleIds.length) * 100 : 0}%` }} />
              </div>
            </div>
            <button type="button" onClick={reset} className={actionClass}>
              Reset
            </button>
          </div>

          {sections.map((section) => (
            <section key={section.id} aria-labelledby={`sec-${section.id}`} className="mt-10">
              <h2 id={`sec-${section.id}`} className="text-2xl font-extrabold tracking-[-0.02em] text-ink">
                {section.title}
              </h2>
              <ul className="mt-4 list-none p-0">
                {section.items.map((item) => {
                  const checked = state.checked.includes(item.id);
                  const detail = clean(item.detail);
                  return (
                    <li key={item.id} className="border-t border-line/10 last:border-b">
                      <label className="flex cursor-pointer items-start gap-4 py-4">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggle(item.id)}
                          className="mt-1 h-5 w-5 shrink-0 accent-[rgb(var(--signal))]"
                        />
                        <span className="min-w-0">
                          <span className={`block text-lg font-bold ${checked ? 'text-muted line-through decoration-line/30' : 'text-ink'}`}>{item.text}</span>
                          {detail && <span className="mt-1 block text-muted">{detail}</span>}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <section aria-labelledby="fixes" className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <h2 id="fixes" className="text-2xl font-extrabold tracking-[-0.02em] text-ink">
              If something goes wrong
            </h2>
            <div className="mt-4 border-b border-line/10">
              {FIXES.map((fix) => (
                <details key={fix.id} className="group border-t border-line/10 py-4">
                  <summary className="cursor-pointer list-none font-bold text-ink marker:hidden [&::-webkit-details-marker]:hidden">
                    <span className="mr-2 inline-block text-muted transition-transform group-open:rotate-90" aria-hidden="true">
                      ›
                    </span>
                    {fix.symptom}
                  </summary>
                  <ol className="mt-3 list-decimal space-y-2 pl-6 text-muted marker:text-muted/70">
                    {fix.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </details>
              ))}
            </div>
            <p className="mt-4 text-sm text-muted">
              Written from Tesla’s published light show requirements. The full walk-through is in the{' '}
              <Link to="/guides/tesla-light-show-usb-drive" className="text-link underline underline-offset-4">
                USB drive guide
              </Link>{' '}
              and the{' '}
              <Link to="/guides/tesla-light-show-not-working" className="text-link underline underline-offset-4">
                troubleshooting checklist
              </Link>
              .
            </p>
          </div>
        </section>
      </div>
    </ToolShell>
  );
}
