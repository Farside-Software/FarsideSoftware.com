// Where each app's marketing assets live, relative to the Apps directory
// (sibling of the Websites directory by default; override with APPS_DIR).
//
// `screens` lists source folders in the order their screenshots should appear
// on the site. Only files directly inside each folder are used (sub-folders are
// ignored), sorted naturally (Screen2 before Screen10). An entry ending in
// "prefix-*" takes only the files in that folder whose names start with "prefix-".
//
// Run `npm run assets` (all apps) or `npm run assets -- stork maestro`.

export const APPS_DIR_DEFAULT = '../../Apps';
/**
 * Where to look for an app that is not (yet) in APPS_DIR_DEFAULT. The apps are
 * moving from the old Molargik Software folder to Farside Software one by one;
 * drop this once they have all moved. Ignored when APPS_DIR is set.
 */
export const APPS_DIR_FALLBACKS = ['../../../Molargik Software LLC/Apps'];

/**
 * `iconComposer` is the app's Icon Composer file; its Dark rendition becomes
 * icon-dark.png, which the site fades to while an icon is hovered.
 * An app with no exported `Icons/AppIcon.png` sets `iconFromComposer: true`
 * and both its icons are rendered from the Icon Composer file (Default and Dark).
 * @type {Array<{ app: string; source: string; icon?: string; iconComposer?: string; iconFromComposer?: boolean; screens: string[]; extraScreens?: Array<{ name: string; files: string[] }> }>}
 */
export default [
  {
    app: 'maestro',
    source: 'Maestro-3d',
    icon: 'Icons/AppIcon.png',
    iconComposer: 'App/Shared/AppIcon.icon',
    // The 2.2.0 store set (the 3-D stage release), kept with the app's marketing files.
    screens: [
      'Marketing/Maestro 2.2.0/store-screenshots/final/mac',
    ],
    // The other platforms' sets become screens-<name>/ for the page's platform switch (src/data/screenSets.ts).
    extraScreens: [
      { name: 'iphone', dirs: ['Marketing/Maestro 2.2.0/store-screenshots/final/iphone'] },
      { name: 'ipad', dirs: ['Marketing/Maestro 2.2.0/store-screenshots/final/ipad'] },
      { name: 'duo', dirs: ['Marketing/Maestro 2.2.0/store-screenshots/final/duo-outer', 'Marketing/Maestro 2.2.0/store-screenshots/final/duo-inner'] },
    ],
  },
  {
    app: 'opalite',
    source: 'Opalite',
    icon: 'Icons/AppIcon.png',
    iconComposer: 'Opalite/AppIcon.icon',
    // The 2.0 store set: one folder of exports, picked out by device prefix.
    screens: [
      'Marketing/Opalite 2.0/store-screenshots/final/exports/iphone-*',
    ],
    // The other platforms' sets become screens-<name>/ for the page's platform switch (src/data/screenSets.ts).
    extraScreens: [
      { name: 'ipad', dirs: ['Marketing/Opalite 2.0/store-screenshots/final/exports/ipad-*'] },
      { name: 'duo', dirs: ['Marketing/Opalite 2.0/store-screenshots/final/exports/duo-outer-*', 'Marketing/Opalite 2.0/store-screenshots/final/exports/duo-inner-*'] },
      { name: 'mac', dirs: ['Marketing/Opalite 2.0/store-screenshots/final/exports/mac-*'] },
      { name: 'vision', dirs: ['Marketing/Opalite 2.0/store-screenshots/final/exports/vision-*'] },
      { name: 'tv', dirs: ['Marketing/Opalite 2.0/store-screenshots/final/exports/tv-*'] },
      { name: 'watch', dirs: ['Marketing/Opalite 2.0/store-screenshots/final/exports/watch-*'] },
    ],
  },
  {
    app: 'setdeck',
    source: 'SetDeck',
    icon: 'Icons/AppIcon.png',
    iconComposer: 'SetDeck/AppIcon.icon',
    // The 3.0 store set.
    screens: [
      'Marketing/SetDeck 3.0/store-screenshots/final/iphone-*',
    ],
    // The other platforms' sets become screens-<name>/ for the page's platform switch (src/data/screenSets.ts).
    extraScreens: [
      { name: 'ipad', dirs: ['Marketing/SetDeck 3.0/store-screenshots/final/ipad-*'] },
      { name: 'duo', dirs: ['Marketing/SetDeck 3.0/store-screenshots/final/duo-folded-*', 'Marketing/SetDeck 3.0/store-screenshots/final/duo-unfolded-*'] },
      { name: 'watch', dirs: ['Marketing/SetDeck 3.0/store-screenshots/final/watch-*'] },
    ],
  },
  {
    app: 'mygra',
    source: 'Mygra',
    icon: 'Icons/AppIcon.png',
    iconComposer: 'Mygra/MygraIcon.icon',
    // The 3.0 store set: one folder of exports, picked out by device prefix.
    screens: [
      'Marketing/Mygra 3.0/store-screenshots/final/iphone-*',
    ],
    // The other platforms' sets become screens-<name>/ for the page's platform switch (src/data/screenSets.ts).
    extraScreens: [
      { name: 'ipad', dirs: ['Marketing/Mygra 3.0/store-screenshots/final/ipad-*'] },
      { name: 'duo', dirs: ['Marketing/Mygra 3.0/store-screenshots/final/duo-outer-*', 'Marketing/Mygra 3.0/store-screenshots/final/duo-inner-*'] },
      { name: 'watch', dirs: ['Marketing/Mygra 3.0/store-screenshots/final/watch-*'] },
    ],
  },
  {
    app: 'stork',
    source: 'Stork',
    // Icons/AppIcon.png is an older flat export; the site uses the Icon Composer render.
    iconComposer: 'Stork/AppIcon.icon',
    iconFromComposer: true,
    // The 4.0 store set lives outside the repo.
    screens: [
      '../../Marketing/Stork 4.0/store-screenshots/draft-1/iphone',
    ],
    // The other platforms' sets become screens-<name>/ for the page's platform switch (src/data/screenSets.ts).
    extraScreens: [
      { name: 'ipad', dirs: ['../../Marketing/Stork 4.0/store-screenshots/draft-1/ipad'] },
      { name: 'duo', dirs: ['../../Marketing/Stork 4.0/store-screenshots/draft-1/duo-outer', '../../Marketing/Stork 4.0/store-screenshots/draft-1/duo-inner'] },
      { name: 'watch', dirs: ['../../Marketing/Stork 4.0/store-screenshots/draft-1/watch-framed'] },
    ],
  },
  {
    app: 'waffle',
    source: 'Waffle',
    icon: 'Icons/AppIcon.png',
    iconComposer: 'Waffle/WaffleIcon.icon',
    // The 2.0 store set.
    screens: [
      '../../Marketing/Waffle 2.0/store-screenshots/final/iphone-*',
    ],
    // The other platforms' sets become screens-<name>/ for the page's platform switch (src/data/screenSets.ts).
    extraScreens: [
      { name: 'ipad', dirs: ['../../Marketing/Waffle 2.0/store-screenshots/final/ipad-*'] },
      { name: 'duo', dirs: ['../../Marketing/Waffle 2.0/store-screenshots/final/duo-*'] },
    ],
  },
  {
    app: 'backstamp',
    source: 'Backstamp',
    iconComposer: 'Backstamp/AppIcon.icon',
    iconFromComposer: true,
    // The 1.0 Mac store set (not iap-review.png or overview.png).
    screens: ['Marketing/Backstamp 1.0/store-screenshots/final/backstamp-mac-*'],
  },
  {
    app: 'inktape',
    source: 'Inktape',
    // The shipped Icon Composer file (the copies in Brand/Icon are drafts).
    iconComposer: 'Inktape/AppIcon.icon',
    iconFromComposer: true,
    // The 1.0 store set (not the overview or header images).
    screens: [
      'Marketing/Inktape 1.0/store-screenshots/final/iphone-*',
    ],
    // The other platforms' sets become screens-<name>/ for the page's platform switch (src/data/screenSets.ts).
    extraScreens: [
      { name: 'ipad', dirs: ['Marketing/Inktape 1.0/store-screenshots/final/ipad-*'] },
      { name: 'duo', dirs: ['Marketing/Inktape 1.0/store-screenshots/final/duo-*'] },
      // The Mac store set (4 December 2026): mac-01 to mac-06 without mac-04 ("Ask Reels", held back from the store).
      {
        name: 'mac',
        files: [1, 2, 3, 5, 6].map((n) => `Marketing/Inktape 1.0/store-screenshots/final/mac-0${n}.png`),
      },
      // The five Apple Watch shots (not overview-watch.png).
      { name: 'watch', dirs: ['Marketing/Inktape 1.0/store-screenshots/final/watch/watch-*'] },
    ],
  },
  {
    app: 'badartist',
    source: 'BadArtist',
    // The shipped Icon Composer file (Design/Icons holds the other drafts).
    iconComposer: 'BadArtist/AppIcon.icon',
    iconFromComposer: true,
    // The final App Store iPhone 6.9 set (01-08, Paper look), from the launch marketing folder (../../ climbs from
    // Apps/BadArtist to the Farside Software root). "0*" skips contact.png. The site shows the iPhone set only,
    // like the other app pages; the iPad 13 and iPhone Duo sets live beside it in final/ipad-13 and final/duo.
    screens: ['../../Marketing/Duo Scribble launch/final/iphone-6.9/0*'],
    // The iPad 13 and iPhone Duo sets become screens-ipad/ and screens-duo/ for the page's platform switch. Files are
    // listed in display order: the Duo set runs 01, 03, 02, 04-08 (the owner's App Store order).
    extraScreens: [
      {
        name: 'ipad',
        files: [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `../../Marketing/Duo Scribble launch/final/ipad-13/0${n}.png`),
      },
      {
        name: 'duo',
        files: [1, 3, 2, 4, 5, 6, 7, 8].map((n) => `../../Marketing/Duo Scribble launch/final/duo/0${n}.png`),
      },
    ],
  },
];
