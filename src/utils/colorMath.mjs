// Pure color math for the contrast checker (no DOM, no network). Plain ESM so
// scripts/check-color-math.mjs can run it with node.
//
// Colors are objects { r, g, b } with channels 0..255 (sRGB, possibly
// fractional while converting). Everything contrast-related works on the
// 8-bit-rounded color the browser would actually draw.

/** Clamp a number into [lo, hi]. */
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

/** sRGB channel (0..255) to linear light (0..1), IEC 61966-2-1 piecewise curve. */
const toLinear = (c) => {
  const v = c / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};

/** Linear light (0..1) to an sRGB channel (0..255). */
const fromLinear = (v) => 255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);

// ---------------------------------------------------------------- parsing

/** Reads "0..255", "50%" or a number; returns a channel 0..255, or null. */
function channel(token) {
  const m = /^([+-]?\d*\.?\d+)(%?)$/.exec(token);
  if (!m) return null;
  const n = parseFloat(m[1]);
  return clamp(m[2] ? (n / 100) * 255 : n, 0, 255);
}

/** Splits "a, b, c", "a b c" (and an optional "/ alpha", which is ignored) into tokens. */
function tokens(inner) {
  return inner
    .replace(/\s*\/\s*[^\s,)]+\s*$/, '')
    .split(/[\s,]+/)
    .filter(Boolean);
}

/** Linear-light sRGB (0..1, unclamped) to OKLab. */
function linearToOklab(r, g, b) {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return {
    L: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    a: 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    b: 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  };
}

/** OKLab to linear-light sRGB (0..1, unclamped). */
function oklabToLinear(L, a, b) {
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return {
    r: 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    g: -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    b: -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  };
}

/**
 * Parse a color typed by a person: #rgb, #rrggbb, rgb(...) / rgb with plain
 * numbers, and oklch(L C H). Returns
 *   { ok: true, color: {r,g,b}, clipped: boolean }   (clipped: the OKLCH color was outside sRGB)
 *   { ok: false, error: string }
 */
export function parseColor(input) {
  const text = String(input ?? '').trim();
  if (!text) return { ok: false, error: 'Enter a color.' };

  // Hex, with or without the leading #.
  const hex = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(text);
  if (hex) {
    let h = hex[1];
    if (h.length === 3) h = [...h].map((c) => c + c).join('');
    const n = parseInt(h, 16);
    return { ok: true, color: { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 }, clipped: false };
  }

  const fn = /^(rgba?|oklch)\(\s*([^)]*?)\s*\)$/i.exec(text);
  const bare = /^\d+(\.\d+)?%?[\s,]+\d+(\.\d+)?%?[\s,]+\d+(\.\d+)?%?$/.test(text);
  if (fn?.[1].toLowerCase().startsWith('rgb') || bare) {
    const parts = tokens(fn ? fn[2] : text);
    if (parts.length !== 3) return { ok: false, error: 'rgb() needs three values, like rgb(255, 122, 61).' };
    const rgb = parts.map(channel);
    if (rgb.some((v) => v === null)) return { ok: false, error: 'rgb() values are numbers from 0 to 255, or percentages.' };
    return { ok: true, color: { r: rgb[0], g: rgb[1], b: rgb[2] }, clipped: false };
  }

  if (fn) {
    const parts = tokens(fn[2]);
    if (parts.length !== 3) return { ok: false, error: 'oklch() needs lightness, chroma and hue, like oklch(0.7 0.18 40).' };
    const [lt, ct, ht] = parts;
    const lm = /^([+-]?\d*\.?\d+)(%?)$/.exec(lt);
    const cm = /^([+-]?\d*\.?\d+)(%?)$/.exec(ct);
    const hm = /^([+-]?\d*\.?\d+)(deg)?$/i.exec(ht);
    if (!lm || !cm || !hm) return { ok: false, error: 'oklch() values are numbers: lightness 0 to 1 (or a percentage), chroma, hue in degrees.' };
    const L = clamp(lm[2] ? parseFloat(lm[1]) / 100 : parseFloat(lm[1]), 0, 1);
    const C = Math.max(0, cm[2] ? (parseFloat(cm[1]) / 100) * 0.4 : parseFloat(cm[1]));
    const H = (parseFloat(hm[1]) * Math.PI) / 180;
    const lin = oklabToLinear(L, C * Math.cos(H), C * Math.sin(H));
    const eps = 0.0005;
    const clipped = [lin.r, lin.g, lin.b].some((v) => v < -eps || v > 1 + eps);
    return {
      ok: true,
      clipped,
      color: {
        r: clamp(fromLinear(clamp(lin.r, 0, 1)), 0, 255),
        g: clamp(fromLinear(clamp(lin.g, 0, 1)), 0, 255),
        b: clamp(fromLinear(clamp(lin.b, 0, 1)), 0, 255),
      },
    };
  }

  return { ok: false, error: 'Use a hex code (#FF7A3D), rgb(255, 122, 61), or oklch(0.7 0.18 40).' };
}

// ---------------------------------------------------------------- formatting

const to8 = (v) => clamp(Math.round(v), 0, 255);

/** "#RRGGBB" */
export function toHex({ r, g, b }) {
  return '#' + [r, g, b].map((v) => to8(v).toString(16).padStart(2, '0')).join('').toUpperCase();
}

/** "rgb(255, 122, 61)" */
export function toRgbString({ r, g, b }) {
  return `rgb(${to8(r)}, ${to8(g)}, ${to8(b)})`;
}

/** { L, C, H } with L 0..1, C chroma, H degrees 0..360. */
export function toOklch({ r, g, b }) {
  const lab = linearToOklab(toLinear(to8(r)), toLinear(to8(g)), toLinear(to8(b)));
  const C = Math.hypot(lab.a, lab.b);
  let H = (Math.atan2(lab.b, lab.a) * 180) / Math.PI;
  if (H < 0) H += 360;
  return { L: lab.L, C, H: C < 0.0004 ? 0 : H };
}

/** "oklch(0.7 0.18 40)" */
export function toOklchString(color) {
  const { L, C, H } = toOklch(color);
  const trim = (n, d) => String(parseFloat(n.toFixed(d)));
  return `oklch(${trim(L, 3)} ${trim(C, 3)} ${trim(H, 1)})`;
}

// ---------------------------------------------------------------- WCAG 2.1

/** Relative luminance, WCAG 2.1 definition, of the 8-bit color. */
export function relativeLuminance({ r, g, b }) {
  return 0.2126 * toLinear(to8(r)) + 0.7152 * toLinear(to8(g)) + 0.0722 * toLinear(to8(b));
}

/** WCAG 2.1 contrast ratio, 1..21, unrounded. */
export function wcagRatio(a, b) {
  const la = relativeLuminance(a);
  const lb = relativeLuminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Thresholds from WCAG 2.1 success criteria 1.4.3 (AA) and 1.4.6 (AAA). */
export const WCAG_LEVELS = [
  { id: 'aa-normal', label: 'AA, normal text', min: 4.5 },
  { id: 'aa-large', label: 'AA, large text', min: 3 },
  { id: 'aaa-normal', label: 'AAA, normal text', min: 7 },
  { id: 'aaa-large', label: 'AAA, large text', min: 4.5 },
];

/** Pass/fail for every level, judged on the unrounded ratio (4.499 is not 4.5). */
export function wcagResults(ratio) {
  return WCAG_LEVELS.map((level) => ({ ...level, pass: ratio >= level.min }));
}

/** Display form that never rounds up across a threshold: 4.499 shows as 4.49. */
export function formatRatio(ratio) {
  return `${(Math.floor(ratio * 100 + 1e-9) / 100).toFixed(2)}:1`;
}

// ---------------------------------------------------------------- APCA

// APCA-W3 0.0.98G-4g (the "G-4g" constants), the draft method.
const APCA = {
  trc: 2.4,
  coeff: [0.2126729, 0.7151522, 0.072175],
  normBG: 0.56,
  normTXT: 0.57,
  revTXT: 0.62,
  revBG: 0.65,
  blkThrs: 0.022,
  blkClmp: 1.414,
  scaleBoW: 1.14,
  scaleWoB: 1.14,
  loBoWoffset: 0.027,
  loWoBoffset: 0.027,
  deltaYmin: 0.0005,
  loClip: 0.1,
};

/** APCA's own luminance (plain 2.4 power, not the piecewise sRGB curve), with the soft black clamp. */
function apcaY({ r, g, b }) {
  const [kr, kg, kb] = APCA.coeff;
  const y =
    kr * (to8(r) / 255) ** APCA.trc + kg * (to8(g) / 255) ** APCA.trc + kb * (to8(b) / 255) ** APCA.trc;
  return y >= APCA.blkThrs ? y : y + (APCA.blkThrs - y) ** APCA.blkClmp;
}

/**
 * APCA lightness contrast Lc for text over a background. Positive for dark
 * text on a light background, negative for light text on dark; its size is
 * what matters. Not symmetrical: swapping the colors changes the number.
 */
export function apcaLc(text, background) {
  const yTxt = apcaY(text);
  const yBg = apcaY(background);
  if (Math.abs(yBg - yTxt) < APCA.deltaYmin) return 0;
  let out;
  if (yBg > yTxt) {
    const sapc = (yBg ** APCA.normBG - yTxt ** APCA.normTXT) * APCA.scaleBoW;
    out = sapc < APCA.loClip ? 0 : sapc - APCA.loBoWoffset;
  } else {
    const sapc = (yBg ** APCA.revBG - yTxt ** APCA.revTXT) * APCA.scaleWoB;
    out = sapc > -APCA.loClip ? 0 : sapc + APCA.loWoBoffset;
  }
  return out * 100;
}

/**
 * Rule-of-thumb reading guide from the APCA draft: Lc 90 preferred for body
 * text, 75 as a minimum for body text, 60 for larger content text, 45 for
 * large headlines, 30 for incidental text. Not a standard.
 */
export const APCA_GUIDE = [
  { min: 90, label: 'Body text, preferred' },
  { min: 75, label: 'Body text, minimum' },
  { min: 60, label: 'Larger content text' },
  { min: 45, label: 'Large headlines' },
  { min: 30, label: 'Incidental text only' },
];

/** The first guide row an Lc value reaches, or null. */
export function apcaGuide(lc) {
  return APCA_GUIDE.find((row) => Math.abs(lc) >= row.min) ?? null;
}
