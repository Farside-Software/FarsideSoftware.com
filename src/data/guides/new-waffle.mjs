// Waffle guide: viewing several live websites side by side (iPad, iPhone, iPhone Duo).
//
// Every label and limit below was read from the Waffle app source (Packages/Waffle,
// marketing version 2.0.2). Nothing here is stated that could not be confirmed there.
// No prices belong in this file.

export default [
  {
    slug: 'waffle-view-multiple-websites-side-by-side',
    app: 'waffle',
    og: '/og/waffle.png',
    short: 'How to view multiple websites side by side on iPad and iPhone',
    title: 'How to View Multiple Live Websites Side-by-Side on iPad and iPhone',
    h1: 'How to view multiple live websites side-by-side on iPad and iPhone',
    description:
      'See two or more live webpages on one screen: a grid on iPad, two panes on iPhone, and up to four on an unfolded iPhone Duo. What is free, and what Syrup adds.',
    summary: 'Two live pages on iPhone, a grid on iPad, four panes on iPhone Duo.',
    intro: [
      'Switching between tabs hides one page every time you look at another. If you are watching a score, a dashboard, or a delivery map while you read something else, that gets old quickly.',
      'Waffle shows several live webpages on the screen together. Each one is a real, running page, not a screenshot. How many you get depends on the device, so this guide covers iPad, iPhone, and iPhone Duo, and says what is free and what needs Syrup, the one-time unlock.',
    ],
    sections: [
      {
        h2: 'What you get on each device',
        body: [
          {
            ul: [
              'iPad: a grid of cells. Free grids go up to 2×2, which is four live pages. With Syrup the grid goes up to 4×4.',
              'iPhone: two panes. Syrup does not add panes on a regular iPhone.',
              'iPhone Duo, folded: two panes on the outer display.',
              'iPhone Duo, unfolded: up to four panes on the inner display, arranged around the fold. Without Syrup you get two there. Panes three and four need Syrup.',
            ],
          },
          'The rest of this guide goes device by device. The basics are the same everywhere: one pane or cell is selected at a time, and the address bar, Back, and Reload act on that one.',
        ],
      },
      {
        h2: 'On iPad: a grid of cells',
        body: [
          'The iPad version is a grid of rows and columns. Each cell is its own browser, so what you do in one cell does not change the others. Use the grid icon in the toolbar, named Grid options, to add or remove rows and columns.',
          'Free grids stop at 2×2. With Syrup, the limit is 4 rows and 4 columns. Syrup also adds Rearrange, Fullscreen, and Pop Out for a cell.',
          'Two shortcuts help once the grid fills up. Touch and hold a cell that is not selected and choose Copy To Selected Cell to load that page into the selected cell. On a keyboard, Command-L jumps to the address bar.',
          'The full walkthrough is in [how to set up a grid of web pages](/guides/waffle-set-up-grid-of-pages). It covers sizing the grid, loading a page into each cell, and filling cells from bookmarks.',
        ],
      },
      {
        h2: 'On iPhone: two panes',
        body: [
          'A new iPhone layout starts with two panes. Tap a pane to select it. The bar at the bottom of the screen controls the selected pane.',
          'The two panes stack one above the other when the phone is upright. Turn the phone sideways and they sit next to each other. Waffle works this out from the size of the screen, so there is nothing to switch on.',
          'A divider sits between the two panes. Drag it to give one page more room. The split can be anywhere from 20 percent to 80 percent. A new pane shows the card Empty Pane until you open a page in it.',
          'If you want one page to take the whole screen for a moment, open the ••• menu and choose Maximize Pane. The same menu item then reads Show All Panes. Swap Panes in that menu trades the two pages.',
        ],
      },
      {
        h2: 'On iPhone Duo: up to four panes',
        body: [
          'Folded, iPhone Duo behaves like a regular iPhone: two panes. Its controls sit in a column along the edge of the screen instead of in a bottom bar.',
          'Unfold it and the inner display opens up to four panes. The fold is the seam between two groups of panes, so no page is ever cut in half by it. Waffle keeps the pages loaded when you fold and unfold, so the pages do not reload.',
          'If you fold the phone again with more than two panes open, the folded display shows the selected pane, and a hint reads Unfold your iPhone Duo to see all of them. The other panes wait. Use the pane switcher, which reads like 1 of 3, to move between them. Tap it for the next pane, or touch and hold to choose one.',
          'Syrup adds the third and fourth pane on the inner display, and Desk Mode. In Desk Mode you half-fold the phone like a laptop: live pages on the upright half, controls on the flat half.',
        ],
      },
      {
        h2: 'Putting pages into panes',
        body: [
          'Select a pane, then use the address bar. It reads Search or enter a URL. If you type a web address, Waffle opens it. If you type anything else, it becomes a search, using the engine you picked in Settings under Search Engine.',
          'Bookmarks are the quick way. Open ••• and choose Layouts & Bookmarks. Touch and hold a bookmark and choose Open in Selected Pane, or just tap it.',
          'To add a pane, open ••• and choose Add Pane. If the screen has no room for another, the item shows Limit Reached, or on a folded Duo, Unfold for More. If the third pane needs Syrup, Waffle shows the Syrup sheet instead.',
          'To remove a pane, select it and choose the Close item in the same menu, which names the pane’s site. It only appears when more than one pane is open.',
        ],
      },
      {
        h2: 'Pairings that work well',
        body: [
          'Two panes are enough for more jobs than you might expect. The point is to keep one page you are watching next to one page you are using.',
          {
            ul: [
              'A live scoreboard or dashboard in one pane, with an article or a game thread in the other.',
              'A recipe on one side and a timer or a conversion chart on the other.',
              'A map or a tracking page above a page you are reading while you wait.',
              'A reference page next to a form you are filling in, so you stop flipping back and forth.',
            ],
          },
          'On iPad, the larger grid suits a wall of pages you check in a row, such as several dashboards, with a timer on each. Set a timer only on the ones that change.',
          'Because each pane is separate, signing in or scrolling in one pane never moves another. Back and Forward also act on the selected pane only, so you can step back through one page’s history while the other stays where it is.',
        ],
      },
      {
        h2: 'Keep a pane current',
        body: [
          'Side-by-side viewing is most useful for pages that change. Touch and hold the Reload button to set auto-refresh on the selected pane: every 30 seconds, every minute, every 5 minutes, or every 15 minutes. It is free, and each pane keeps its own timer. See [how to auto-refresh a page](/guides/waffle-auto-refresh-a-cell).',
          'When a pane is tucked away behind another one, its timer pauses.',
        ],
      },
      {
        h2: 'Fewer ads and trackers in each pane',
        body: [
          'With several pages on screen, clutter adds up fast. Waffle has a Content Blocking switch, named Block Ads, Trackers & Cookie Banners, in Settings. It is on by default and it is free.',
          'It applies to every pane. To change it for one pane, open ••• then This Page then Content Blocking, and choose Follow Settings, Always Block, or Never Block. If a site breaks, choose Don’t Block on This Site and Waffle remembers it under Never Blocked in Settings.',
          'When blocking is active on a pane, the This Page submenu also shows how many items were blocked on the current page.',
        ],
      },
      {
        h2: 'Save the arrangement',
        body: [
          'A layout is a saved set of panes: how many, the pages in them, the split, and each pane’s refresh timer. On iPhone and iPhone Duo, open ••• and choose Save Layout, or use New in the Layouts section of Layouts & Bookmarks and pick Save Open Panes.',
          'The free plan keeps one saved layout. Syrup lets you keep as many as you like.',
          'Bookmarks and presets sync through iCloud, so the library is the same across your own devices. On iPad, the same idea is called a preset. See [how to save and share a preset](/guides/waffle-save-and-share-a-preset).',
          'A layout saved with four panes opens with its first two on a screen that holds two, or on a free plan, so it never fails to open.',
        ],
      },
    ],
    steps: [
      { name: 'Pick your device', text: 'On iPad, use the grid. On iPhone, use two panes. On an unfolded iPhone Duo, use up to four.' },
      { name: 'Select a pane', text: 'Tap a pane or cell. The address bar, Back, and Reload act on the selected one.' },
      { name: 'Open a page in it', text: 'Tap the address bar, which reads Search or enter a URL, type an address or a search, or open a bookmark from Layouts & Bookmarks.' },
      { name: 'Add another pane', text: 'On iPhone and iPhone Duo, open the ••• menu and choose Add Pane. On iPad, use Grid options and choose Add Row or Add Column.' },
      { name: 'Size and save', text: 'Drag the divider to give a page more room, then choose Save Layout in the ••• menu to bring the arrangement back later.' },
    ],
    howTo: { name: 'How to view multiple live websites side by side in Waffle' },
    faq: [
      { q: 'How many websites can you see at once?', a: 'On iPad, a free grid is 2×2 for four pages, and Syrup allows up to 4×4. On iPhone, two. On an unfolded iPhone Duo, two for free and up to four with Syrup.' },
      { q: 'Can a regular iPhone show more than two panes?', a: 'No. A regular iPhone and the folded iPhone Duo hold two panes. The third and fourth pane are for the unfolded iPhone Duo inner display.' },
      { q: 'Are the pages really live?', a: 'Yes. Each pane or cell is its own running browser, so it loads and updates like any webpage, and you can set a timer to reload it.' },
      { q: 'Is content blocking free?', a: 'Yes. Block Ads, Trackers & Cookie Banners is in Settings, is on by default, and does not need Syrup. You can override it for a single pane or site.' },
    ],
    related: ['waffle-set-up-grid-of-pages', 'waffle-auto-refresh-a-cell', 'waffle-save-and-share-a-preset'],
    checked: 'Waffle 2.0.2 source',
    checkedOn: 'December 17, 2026',
    checkedIso: '2026-12-17',
  },
];
