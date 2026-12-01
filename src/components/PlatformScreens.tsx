import React, { useRef, useState } from 'react';
import ScreensCarousel from './ScreensCarousel';

export interface ScreenSet {
  /** Segment label, for example "iPhone". */
  label: string;
  slides: string[];
  /** Alt text per slide, in slide order. */
  alts?: string[];
}

interface PlatformScreensProps {
  sets: ScreenSet[];
  /** Name used in alt-text fallbacks and the control's label. */
  name: string;
  accentColor?: string;
  loaded: Record<number, boolean>;
  markLoaded: (i: number) => void;
  desktopRef?: React.RefObject<HTMLDivElement | null>;
  mobileRef?: React.RefObject<HTMLDivElement | null>;
}

/**
 * A screenshot carousel with a segmented control that switches between
 * platforms' screenshot sets (iPhone, iPad, iPhone Duo...). The control is a
 * group of toggle buttons (aria-pressed): Tab moves between them, Space or
 * Enter picks one, and the arrow keys move along the row. With one set it
 * shows only the carousel. Each set's slides keep their own loaded flags.
 */
const PlatformScreens: React.FC<PlatformScreensProps> = ({
  sets,
  name,
  accentColor = '#F2542D',
  loaded,
  markLoaded,
  desktopRef,
  mobileRef,
}) => {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const current = sets[Math.min(active, sets.length - 1)];
  // Loaded flags are keyed by index, so each set gets its own range.
  const offset = sets.slice(0, active).reduce((n, set) => n + set.slides.length, 0);

  const onKeyDown = (e: React.KeyboardEvent, i: number) => {
    let next = i;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % sets.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + sets.length) % sets.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = sets.length - 1;
    else return;
    e.preventDefault();
    buttons.current[next]?.focus();
  };

  return (
    <>
      {sets.length > 1 && (
        <div className="mb-6 flex justify-center px-4">
          <div role="group" aria-label={`${name} screenshots by device`} className="inline-flex rounded-full bg-panel p-1 ring-1 ring-line/15">
            {sets.map((set, i) => {
              const on = i === active;
              return (
                <button
                  key={set.label}
                  ref={(el) => {
                    buttons.current[i] = el;
                  }}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  style={on ? { backgroundColor: accentColor } : undefined}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal ${
                    on ? 'text-[#1C1B1A]' : 'text-muted hover:text-ink'
                  }`}
                >
                  {set.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
      <ScreensCarousel
        key={current.label}
        slides={current.slides}
        alts={current.alts}
        loaded={loaded}
        offset={offset}
        markLoaded={markLoaded}
        desktopRef={desktopRef}
        mobileRef={mobileRef}
        altPrefix={`${name} on ${current.label}`}
      />
    </>
  );
};

export default PlatformScreens;
