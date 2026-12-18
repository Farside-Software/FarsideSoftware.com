// Tracked campaign links for posts, bios and ads.
//
//   node scripts/campaign-links.mjs                      Markdown table, campaign "evergreen"
//   node scripts/campaign-links.mjs --campaign spring    another campaign
//   node scripts/campaign-links.mjs --csv                CSV instead of Markdown
//
// Each link is https://farsidesoftware.com/go/<slug>?ct=<channel>_<campaign>.
// The campaign is sanitized the same way src/pages/Go.tsx sanitizes `ct`
// (characters outside [a-z0-9_-] removed, at most 40 characters in all).
// Apps marked comingSoon are skipped.

import { apps, SITE_URL } from '../src/data/catalog.mjs';

const CHANNELS = ['x_bio', 'x_post', 'x_ads', 'youtube', 'instagram', 'linkedin', 'tiktok', 'reddit', 'press'];

const args = process.argv.slice(2);
const csv = args.includes('--csv');
const i = args.indexOf('--campaign');
const rawCampaign = i >= 0 && args[i + 1] && !args[i + 1].startsWith('--') ? args[i + 1] : 'evergreen';
// Go.tsx lets uppercase through; links are lowercased here so reports group cleanly.
const campaign = rawCampaign.toLowerCase().replace(/[^a-z0-9_-]/g, '');
if (!campaign) {
  console.error('The campaign name has no usable characters (a-z, 0-9, _ and -).');
  process.exit(1);
}
if (campaign !== rawCampaign) console.error(`Note: campaign "${rawCampaign}" was sanitized to "${campaign}".`);

const live = apps.filter((a) => !a.comingSoon);
const rows = [];
let truncated = false;
for (const app of live) {
  for (const channel of CHANNELS) {
    let ct = `${channel}_${campaign}`;
    if (ct.length > 40) {
      ct = ct.slice(0, 40);
      truncated = true;
    }
    rows.push({ app: app.name, channel, ct, url: `${SITE_URL}/go/${app.slug}?ct=${ct}` });
  }
}
if (truncated) {
  console.error('Warning: some ct values exceed 40 characters and were truncated, as /go does. Use a shorter --campaign.');
}

if (csv) {
  console.log('app,channel,ct,url');
  for (const r of rows) console.log([r.app, r.channel, r.ct, r.url].join(','));
} else {
  console.log('| App | Channel | ct | Link |');
  console.log('| --- | --- | --- | --- |');
  for (const r of rows) console.log(`| ${r.app} | ${r.channel} | ${r.ct} | ${r.url} |`);
}
