// Free browser tools (src/pages/*). Plain ESM so the route table, the build
// scripts and the pages share one source. Every tool runs entirely in the
// browser: no network calls, no accounts, nothing uploaded.

import { SITE_URL } from './catalog.mjs';

export const TOOLS_PATH = '/tools';

/** @type {import('./tools.d.mts').Tool[]} */
export const tools = [
  {
    slug: 'contrast-checker',
    app: 'opalite',
    ct: 'tool_contrast',
    name: 'Color Contrast Checker',
    short: 'Color contrast checker',
    title: 'Color Contrast Checker: WCAG 2.1 and APCA',
    description:
      'Free color contrast checker. Enter two colors as hex, rgb() or oklch() for the WCAG 2.1 ratio with AA and AAA results, plus APCA Lc. Runs in your browser.',
    summary: 'WCAG 2.1 ratio with AA and AAA results, and APCA Lc, for any two colors.',
    og: '/og/opalite.png',
    applicationCategory: 'DesignApplication',
  },
  {
    slug: 'tesla-light-show-checklist',
    app: 'maestro',
    ct: 'tool_maestro_usb',
    name: 'Tesla Light Show USB Checklist',
    short: 'Tesla light show USB checklist',
    title: 'Tesla Light Show USB Drive Checklist',
    description:
      'Free pre-flight checklist for a Tesla light show USB drive: format, LightShow folder, file names, audio rate, multi-car steps, and fixes for common errors.',
    summary: 'A pre-flight checklist for the drive, the files, and the car, with fixes for common errors.',
    og: '/og/maestro.png',
    applicationCategory: 'UtilitiesApplication',
  },
  {
    slug: 'drawing-word-generator',
    app: 'badartist',
    ct: 'tool_badartist_words',
    name: 'Drawing Word Generator',
    short: 'Drawing word generator',
    title: 'Drawing Word Generator for Game Night',
    description:
      'Free random word generator for drawing and guessing games. Pick a category and difficulty, hide the secret word, add a countdown timer and a silly drawing twist.',
    summary: 'Secret words, a countdown timer, and silly drawing twists for game night.',
    og: '/og/badartist.png',
    applicationCategory: 'GameApplication',
  },
];

export const toolPath = (slug) => `${TOOLS_PATH}/${slug}`;
export const findTool = (slug) => tools.find((t) => t.slug === slug);

/** schema.org WebApplication for one tool, baked into its prerendered <head>. */
export function toolJsonLd(tool) {
  const url = `${SITE_URL}${toolPath(tool.slug)}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.name,
    url,
    description: tool.description,
    applicationCategory: tool.applicationCategory,
    operatingSystem: 'Any (modern web browser)',
    browserRequirements: 'Requires JavaScript',
    inLanguage: 'en',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: { '@type': 'Organization', name: 'Farside Software', url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'Farside Software', url: SITE_URL },
  };
}

/** The index page's structured data: a list of the tools. */
export function toolsIndexJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Free tools',
    url: `${SITE_URL}${TOOLS_PATH}`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: tools.map((t, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: t.name,
        url: `${SITE_URL}${toolPath(t.slug)}`,
      })),
    },
  };
}
