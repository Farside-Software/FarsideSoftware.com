// Buyer FAQs for each app page (rendered by AppFaq with FAQPage JSON-LD).
// Every answer was checked against the app's source, src/data/catalog.mjs, or
// the live App Store Connect product settings (Family Sharing, 17 Dec 2026).
// No prices belong here: the page's price line comes from the catalog.

/** @type {Record<string, { q: string; a: string }[]>} */
export const appFaqs = {
  "maestro": [
    {
      "q": "Which devices does Maestro run on?",
      "a": "iPhone, iPad, and Mac, with one purchase covering all three. It makes shows for every Tesla model that supports light shows. Install to USB, multi-car export, and the Sequence Editor are Mac features."
    },
    {
      "q": "Is Maestro a subscription?",
      "a": "No. A sample show and your first two exports are free. One purchase unlocks unlimited shows and exports on every device, with no subscription."
    },
    {
      "q": "Does Maestro support Family Sharing?",
      "a": "Yes. The one-time unlock supports Family Sharing."
    },
    {
      "q": "Is my music uploaded anywhere?",
      "a": "No. Maestro analyses your song on your device and does not use a generative model. Nothing is uploaded."
    },
    {
      "q": "What files does Maestro export?",
      "a": "A .fseq sequence and a 44.1 kHz WAV with the same base name, the pair a Tesla plays from a LightShow folder on a USB drive. Songs can come from Files, your Music library (purchased or synced songs, not Apple Music subscription songs), or the sound of a video."
    },
    {
      "q": "Which languages does Maestro support?",
      "a": "English, Spanish, German, Dutch, Norwegian, French, Italian, Swedish, Danish, Simplified Chinese, Japanese, and Korean."
    }
  ],
  "opalite": [
    {
      "q": "Which devices does Opalite run on?",
      "a": "Opalite runs on iPhone, iPad, Mac, Apple Watch, Apple TV and Vision Pro."
    },
    {
      "q": "What is free and what needs Onyx?",
      "a": "Unlimited colors, five palettes, one canvas, every picker and the contrast checker are free. Onyx is a single one-time purchase that adds unlimited palettes and canvases, Community saves and the pro export formats, with no subscription."
    },
    {
      "q": "Does Onyx work with Family Sharing?",
      "a": "Yes. The Onyx one-time purchase supports Family Sharing."
    },
    {
      "q": "Which export formats are free?",
      "a": "Opalite File and Image are free for colors, and palettes can also be exported as a PDF. CSS, SwiftUI, Tailwind, design tokens, Adobe ASE, GIMP and Procreate need Onyx."
    },
    {
      "q": "Does Opalite support OKLCH and Display P3?",
      "a": "Yes. The color editor has OKLCH fields, colors show OKLCH and Display P3 codes, and the CSS, SwiftUI, Tailwind and JSON exports carry them where the format allows."
    },
    {
      "q": "Which languages does Opalite support?",
      "a": "English, Spanish, French (Canada) and Japanese."
    }
  ],
  "mygra": [
    {
      "q": "Which devices does Mygra run on?",
      "a": "Mygra is built for iPhone, iPad, Apple Watch, and Apple Vision Pro, and the App Store lists it as runnable on Apple silicon Macs."
    },
    {
      "q": "What is free and what does Mygra Plus add?",
      "a": "Logging, history, the dashboard, calendar, Apple Health, Apple Watch, and Siri are free. Mygra Plus adds the on-device Migraine Assistant, Quick Bits, weather-risk alerts, Cycle Insights, doctor-ready PDF reports, and CSV export."
    },
    {
      "q": "How does Mygra Plus pricing work?",
      "a": "Mygra Plus is available monthly, yearly with a 7-day free trial, or as a one-time lifetime purchase. Current prices are shown on the App Store and in the app."
    },
    {
      "q": "Does Mygra Plus support Family Sharing?",
      "a": "Yes. The monthly, yearly, and lifetime Mygra Plus purchases all support Family Sharing."
    },
    {
      "q": "Where is my migraine journal stored?",
      "a": "Entries are stored on your device and sync through your private iCloud database. Weather lookups send your location to Apple's weather service when conditions are captured."
    },
    {
      "q": "Can I share my log with my doctor?",
      "a": "With Mygra Plus, Settings can build a clinical PDF for 1, 3, or 6 months, with optional name, birthday, and health profile. It is built on your device and shared through the iOS share sheet or saved to Files; a CSV export is also available."
    }
  ],
  "badartist": [
    {
      "q": "Which devices does Bad Artist run on?",
      "a": "Bad Artist is a drawing and guessing party game for iPhone Duo, iPhone, and iPad."
    },
    {
      "q": "How does Bad Artist pricing work?",
      "a": "Bad Artist is free to play with all four modes, all five twists, and 11 word packs. Bad Artist Pro is a one-time purchase that unlocks every pack, custom word lists, and future packs, with no subscription."
    },
    {
      "q": "Does Bad Artist Pro support Family Sharing?",
      "a": "Yes. Bad Artist Pro is Family Shareable."
    },
    {
      "q": "Does Bad Artist have ads or tracking?",
      "a": "No. Bad Artist has no ads and no tracking, and its privacy manifest declares no tracking and no collected data."
    },
    {
      "q": "Does everyone need their own device?",
      "a": "No. Local play passes one phone or tablet around, and it needs no account. Online play with friends uses SharePlay from Messages or FaceTime."
    },
    {
      "q": "Can I write my own words?",
      "a": "Yes, with Bad Artist Pro: write one word or phrase per line in a custom list and tick it to deal from it."
    }
  ],
  "stork": [
    {
      "q": "Which devices does Stork run on?",
      "a": "Stork runs on iPhone, iPad, Apple Watch and iPhone Duo. On a Mac or Apple Vision Pro it runs as the iPad app."
    },
    {
      "q": "What is free and what is Stork Pro?",
      "a": "Logging every delivery, the dashboard basics, the marble jar, the calendar, the Watch app and basic widgets are free. Stork Pro is a one-time purchase that adds milestone share cards, PDF and CSV export, insight cards, the calendar heat map, weather at delivery and Lock Screen widgets."
    },
    {
      "q": "Can Stork Pro be shared with my family?",
      "a": "Yes. Stork Pro supports Family Sharing."
    },
    {
      "q": "Where is my log stored, and does it need an account?",
      "a": "The log is stored on your device and syncs through your own private iCloud database when iCloud is on. Stork has no account or sign-in."
    },
    {
      "q": "Does Stork ask for patient information?",
      "a": "No. There is no field for patient or baby names, record numbers, dates of birth or hospital, and notes are checked on the device with a warning if one looks like it holds an identifier."
    },
    {
      "q": "What languages and export formats does Stork offer?",
      "a": "Stork is available in English, Spanish, French (Canada) and Japanese. Stork Pro exports a PDF report or a CSV file."
    }
  ],
  "waffle": [
    {
      "q": "Which devices does Waffle run on?",
      "a": "iPhone and iPad, including iPhone Duo. The App Store listing also says Apple silicon Macs can run it."
    },
    {
      "q": "How many pages can Waffle show at once?",
      "a": "On iPad, a free grid goes up to 2×2 and Syrup raises it to 4×4. On iPhone it is two panes, and on an unfolded iPhone Duo it is two free and up to four with Syrup."
    },
    {
      "q": "What is free and what does Syrup cost?",
      "a": "Waffle is free to use. Syrup is a one-time purchase that covers iPhone and iPad: larger grids, rearranging, pop-out windows, fullscreen and presets on iPad, unlimited saved layouts on iPhone, and a third and fourth pane and Desk Mode on iPhone Duo. Auto-refresh and content blocking are free."
    },
    {
      "q": "Does Syrup support Family Sharing?",
      "a": "Yes. Syrup, the one-time purchase, supports Family Sharing."
    },
    {
      "q": "Does Waffle block ads and trackers?",
      "a": "Yes. Block Ads, Trackers & Cookie Banners is in Settings, is on by default, and is free. It can be overridden for a single pane, cell or site."
    },
    {
      "q": "Do my bookmarks and presets sync?",
      "a": "Yes. Bookmarks and presets sync through iCloud. If iCloud is not available, Waffle keeps them on the device."
    }
  ],
  "backstamp": [
    {
      "q": "What do I need to run Backstamp?",
      "a": "A Mac running macOS 26 or later. Backstamp is a Mac-only app on the Mac App Store and works with iCloud Photos libraries."
    },
    {
      "q": "How does Backstamp pricing work?",
      "a": "Scanning and reviewing are free, with 25 free fixes. Backstamp Unlimited removes the limit as a single one-time purchase with no subscription. Undo and History are always free."
    },
    {
      "q": "Does Backstamp Unlimited work with Family Sharing?",
      "a": "Yes. The Unlimited product is configured as family shareable, and the app says it is shared with your family through Family Sharing."
    },
    {
      "q": "Does Backstamp change my library while scanning?",
      "a": "No. Scanning and Find Dates only read. Photos changes only after you click Apply and confirm, and each change is written to a journal first so it can be reverted from History."
    },
    {
      "q": "Does Backstamp download my photos from iCloud?",
      "a": "Find Dates can download an original from iCloud when it is not on your Mac, and the tooltips say so. Videos are streamed and stop early when they can."
    }
  ],
  "setdeck": [
    {
      "q": "Is SetDeck really free?",
      "a": "Yes. Every feature is free, with no accounts, no ads, and no upsell."
    },
    {
      "q": "Which devices does SetDeck run on?",
      "a": "iPhone, iPad, Apple Watch, and Apple Vision Pro, including iPhone Duo."
    },
    {
      "q": "Does SetDeck need an account or an internet connection?",
      "a": "No account is needed. Your routines and history are stored on your device and sync through your private iCloud database when iCloud is on. If iCloud is unavailable, SetDeck falls back to storing them locally."
    },
    {
      "q": "Does SetDeck work with Apple Health, Apple Watch, and Siri?",
      "a": "Yes. SetDeck logs hydration and calories with Apple Health, has an Apple Watch companion, and supports Siri."
    },
    {
      "q": "Which languages does SetDeck support?",
      "a": "English, Spanish, French (Canada), and Japanese."
    }
  ]
};

export const faqsFor = (slug) => appFaqs[slug] ?? [];

/** FAQPage structured data for an app's buyer questions, or null when it has none. */
export function faqJsonLd(slug) {
  const items = faqsFor(slug);
  if (items.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
