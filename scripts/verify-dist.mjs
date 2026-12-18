#!/usr/bin/env node
// verify-dist.mjs: sanity checks on the built site (run `npm run build` first).
//
//   - every route in src/seo/routes.mjs has its prerendered HTML in dist/
//   - every <script type="application/ld+json"> block parses as JSON
//   - every indexable page has a canonical link, og:title, og:image and a description
//   - sitemap.xml lists every indexable route, and every guide
//   - every internal href="/..." points at a page or file that exists in dist/
//     (redirect stubs count; anchors, queries and mailto/tel/external links are skipped)
//
// Exits 1 when anything fails.

import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { routes, SITE_URL } from '../src/seo/routes.mjs';
import { guides, guidePath } from '../src/data/guides.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');
const errors = [];
const fail = (msg) => errors.push(msg);

const exists = (p) => fs.stat(p).then(() => true, () => false);
const htmlFileFor = (routePath) =>
  routePath === '/' ? path.join(DIST, 'index.html') : path.join(DIST, `${routePath.replace(/^\//, '')}.html`);

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

/** Does an internal path resolve to something Pages would serve? */
async function resolves(p) {
  const clean = decodeURIComponent(p.split(/[?#]/)[0]).replace(/\/+$/, '') || '/';
  if (clean === '/') return true;
  const rel = clean.replace(/^\//, '');
  return (
    (await exists(path.join(DIST, `${rel}.html`))) ||
    (await exists(path.join(DIST, rel, 'index.html'))) ||
    ((await exists(path.join(DIST, rel))) && !(await fs.stat(path.join(DIST, rel))).isDirectory())
  );
}

const has = (html, re) => re.test(html);

let jsonLdBlocks = 0;
let pagesChecked = 0;
let linksChecked = 0;

for (const route of routes) {
  const file = htmlFileFor(route.path);
  if (!(await exists(file))) {
    fail(`missing page: ${route.path} (${path.relative(ROOT, file)})`);
    continue;
  }
  pagesChecked++;
  const html = await fs.readFile(file, 'utf8');
  const indexable = !route.noindex;

  for (const m of html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    jsonLdBlocks++;
    try {
      JSON.parse(m[1]);
    } catch (e) {
      fail(`${route.path}: invalid JSON-LD (${e.message})`);
    }
  }

  if (indexable) {
    if (!has(html, /<link rel="canonical" href="https:\/\/[^"]+"/)) fail(`${route.path}: no canonical link`);
    if (!has(html, /<meta property="og:title" content="[^"]+"/)) fail(`${route.path}: no og:title`);
    if (!has(html, /<meta property="og:image" content="https?:\/\/[^"]+"/)) fail(`${route.path}: no og:image`);
    if (!has(html, /<meta name="description" content="[^"]+"/)) fail(`${route.path}: no description`);
  }
}

// Sitemap
const sitemap = await fs.readFile(path.join(DIST, 'sitemap.xml'), 'utf8');
const locs = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
for (const g of guides) {
  const loc = `${SITE_URL}${guidePath(g.slug)}`;
  if (!locs.has(loc)) fail(`sitemap is missing guide ${g.slug}`);
}
for (const route of routes.filter((r) => !r.noindex)) {
  const loc = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
  if (!locs.has(loc)) fail(`sitemap is missing ${route.path}`);
}

// Internal links, from every HTML file (prerendered bodies and redirect stubs alike)
const broken = new Map();
for (const file of (await walk(DIST)).filter((f) => f.endsWith('.html'))) {
  const html = await fs.readFile(file, 'utf8');
  for (const m of html.matchAll(/\shref="(\/[^"/][^"]*|\/)"/g)) {
    const href = m[1].replace(/&amp;/g, '&');
    if (href.startsWith('//')) continue;
    linksChecked++;
    if (!(await resolves(href))) {
      const key = href.split(/[?#]/)[0];
      broken.set(key, [...(broken.get(key) ?? []), path.relative(DIST, file)]);
    }
  }
}
for (const [href, from] of broken) fail(`broken internal link ${href} (from ${[...new Set(from)].slice(0, 3).join(', ')})`);

console.log(
  `verify-dist: ${pagesChecked}/${routes.length} routes present, ${jsonLdBlocks} JSON-LD blocks parsed, ` +
    `${guides.length} guides in sitemap check, ${linksChecked} internal links checked.`,
);
if (errors.length) {
  console.error(`\n${errors.length} problem(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('verify-dist: all checks passed.');
