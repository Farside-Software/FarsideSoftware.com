import type { ScreenSet } from '../components/PlatformScreens';

// Every app's extra screenshot sets (src/assets/<app>/screens-<name>/), made by `npm run assets` from each app's
// `extraScreens` in scripts/app-assets.config.mjs. The page's own `screens` folder is the first segment of the
// platform switch; these follow in the order below. An app with no extra sets shows a plain gallery.
const IMAGE_EXT = /\.(png|jpe?g|webp)$/i;
const naturalCompare = new Intl.Collator('en', { numeric: true, sensitivity: 'base' }).compare;

const modules = import.meta.glob('../assets/*/screens-*/*.{webp,png,jpg,jpeg}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;

/** Segment labels, by set name. */
const LABELS: Record<string, string> = {
  iphone: 'iPhone',
  ipad: 'iPad',
  duo: 'iPhone Duo',
  mac: 'Mac',
  vision: 'Vision Pro',
  tv: 'Apple TV',
  watch: 'Apple Watch',
};

/** Label of each app's first (`screens`) set, when it is not iPhone. */
const FIRST_LABEL: Record<string, string> = {
  maestro: 'Mac',
  backstamp: 'Mac',
};

/** Order of the extra segments; a set not listed here goes last, by name. */
const ORDER = ['iphone', 'ipad', 'duo', 'mac', 'vision', 'tv', 'watch'];

const byApp: Record<string, Record<string, string[]>> = {};
for (const key of Object.keys(modules).sort(naturalCompare)) {
  if (!IMAGE_EXT.test(key)) continue;
  const m = key.match(/\/assets\/([^/]+)\/screens-([^/]+)\//);
  if (!m) continue;
  const [, app, set] = m;
  ((byApp[app] ??= {})[set] ??= []).push(modules[key]);
}

/** Label of the app's own `screens` set. */
export function firstScreensLabel(slug: string | undefined): string {
  return (slug && FIRST_LABEL[slug]) || 'iPhone';
}

/** The app's extra screenshot sets, in switch order (empty when it has none). */
export function extraScreenSetsFor(slug: string | undefined): ScreenSet[] {
  const sets = (slug && byApp[slug]) || {};
  const rank = (name: string) => (ORDER.includes(name) ? ORDER.indexOf(name) : ORDER.length);
  return Object.keys(sets)
    .sort((a, b) => rank(a) - rank(b) || a.localeCompare(b))
    .map((name) => ({ label: LABELS[name] ?? name, slides: sets[name] }));
}
