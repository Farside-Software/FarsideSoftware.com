/**
 * Site-wide constants. Anything that is "fill in later" lives here so that
 * one edit lights it up everywhere.
 */

export const SITE_URL = 'https://farsidesoftware.com';
export const SITE_NAME = 'Farside Software';
export const LEGAL_NAME = 'Farside Software LLC';
/** Shown beside the copyright while the rename is fresh; set to '' to drop it. */
export const FORMER_LEGAL_NAME = 'Molargik Software LLC';
export const CONTACT_EMAIL = 'support@farsidesoftware.com';
export const FOUNDER = 'Nick Molargik';

/**
 * Apple Services Performance Partner "provider token" (the `pt` campaign
 * parameter). Leave empty until Apple issues one; links omit `pt` when this
 * is blank and still carry `ct` (channel) and `mt=8` (App Store media type).
 */
export const APP_STORE_PT = '122216719';

/**
 * Inktape's App Store page: on preorder until its release on INKTAPE_RELEASE_DATE. Inktape is not in
 * src/data/catalog.mjs yet, so its two pages (/inktape and /inktape-soon) read these.
 */
export const INKTAPE_STORE_URL = 'https://apps.apple.com/us/app/inktape-audio-notebook/id6837499848';
export const INKTAPE_RELEASE_DATE = 'January 20, 2027';

/**
 * Cloudflare Web Analytics beacon token. Empty disables the beacon entirely
 * (nothing is rendered into index.html). Set it and rebuild to turn it on.
 */
export const CF_BEACON_TOKEN = '1f8ec06b324d4e6783e0da5d394f4f84';
