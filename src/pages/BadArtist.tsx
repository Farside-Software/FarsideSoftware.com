import AppShowcase from '../components/AppShowcase';
import DevicePreviews, { type DevicePreviewTile } from '../components/DevicePreviews';
import type { ScreenSet } from '../components/PlatformScreens';
import { screensFromGlob } from '../utils/screens';
import { findApp } from '../data/apps';
import { PACKS_FREE, PACKS_TOTAL, WORDS_LABEL } from '../config/badartist';
import BadArtistDuoSection from '../components/BadArtistDuoSection';
import ToolCallout from '../components/tools/ToolCallout';
import icon from '../assets/badartist/icon.png';

// Bad Artist's AccentColor (tomato).
const ACCENT_COLOR = '#F2542D';

const app = findApp('badartist')!;

// The three App Store previews (v4, 28 fps web copies in public/video), shown the way Maestro shows its device tours.
// Tiles share one height (about 340 px), so each width follows its video's shape.
const devicePreviews: DevicePreviewTile[] = [
  {
    label: 'iPhone',
    title: 'Bad Artist on iPhone',
    src: '/video/badartist-preview.mp4',
    poster: '/video/badartist-preview-poster.webp',
    width: 540,
    height: 1170,
    frame: 'w-[157px]',
  },
  {
    label: 'iPad',
    title: 'Bad Artist on iPad',
    src: '/video/badartist-preview-ipad.mp4',
    poster: '/video/badartist-preview-ipad-poster.webp',
    width: 720,
    height: 960,
    frame: 'w-[255px]',
  },
  {
    label: 'iPhone Duo, in laptop mode',
    title: 'Bad Artist on iPhone Duo',
    src: '/video/badartist-preview-duo.mp4',
    poster: '/video/badartist-preview-duo-poster.webp',
    width: 960,
    height: 444,
    frame: 'w-[735px]',
  },
];

// The final App Store screenshot sets (01-08, Paper look: the app follows the device, Paper in light mode), 1200 px tall
// WebP in src/assets/badartist/screens (iPhone 6.9), screens-ipad (iPad 13) and screens-duo (iPhone Duo; its order is
// 01, 03, 02, 04-08). `npm run assets -- badartist` rebuilds all three from Marketing/Duo Scribble launch/final
// (see scripts/app-assets.config.mjs). The gallery switches between them; the hero uses the video.
const screens = screensFromGlob(
  import.meta.glob('../assets/badartist/screens/*', { eager: true, import: 'default' })
);
const ipadScreens = screensFromGlob(
  import.meta.glob('../assets/badartist/screens-ipad/*', { eager: true, import: 'default' })
);
const duoScreens = screensFromGlob(
  import.meta.glob('../assets/badartist/screens-duo/*', { eager: true, import: 'default' })
);

// Every set carries the same eight headlines. The Duo set swaps the TV and "Draw inside" shots, so it has its own list.
const headlines = [
  'Bad drawings, big laughs. Pass one phone and everyone shouts guesses.',
  'Put it on the TV, by AirPlay or cable.',
  'Draw inside, show outside, on a foldable iPhone.',
  'Four words, pick one. Easy to hard.',
  'Four ways to play: Free Play, Teams, Rush and Streak.',
  'Race the other team. Two to four teams steal missed words.',
  'Replay every drawing and save the funniest to Photos.',
  'Over 4,000 things to draw. Eleven word packs are free.',
];
const alt = (device: string, list: string[]) => list.map((text) => `Bad Artist on ${device}: ${text}`);
const duoHeadlines = [headlines[0], headlines[2], headlines[1], ...headlines.slice(3)];
const screensAlts = alt('iPhone', headlines);
const extraScreenSets: ScreenSet[] = [
  { label: 'iPad', slides: ipadScreens, alts: alt('iPad', headlines) },
  { label: 'iPhone Duo', slides: duoScreens, alts: alt('iPhone Duo', duoHeadlines) },
];

export default function BadArtist() {
  return (
    <AppShowcase
      name="Bad Artist"
      heading="Bad Artist"
      tagline="Draw badly. Guess loudly. The party game where nobody can draw, and that's the fun."
      icon={icon}
      accentColor={ACCENT_COLOR}
      app={app}
      requirements={['iOS 27.1 or later', 'iPhone, iPad, and iPhone Duo', 'No account needed']}
      screens={screens}
      screensAlts={screensAlts}
      extraScreenSets={extraScreenSets}
      // The 9:16 gameplay loop takes the hero. To swap in a newer cut, replace public/video/badartist-hero.mp4 and
      // badartist-hero-poster.webp (same 720x1280 size) and nothing else.
      heroVideo={{
        src: '/video/badartist-hero.mp4',
        poster: '/video/badartist-hero-poster.webp',
        width: 720,
        height: 1280,
        caption:
          'A short looping video of Bad Artist: on iPhone Duo in laptop mode, a flying saucer appears on the outside screen as the room shouts guesses; then one iPhone passed around the table, and two friends playing online.',
      }}
      afterScreens={
        <>
          <DevicePreviews
            accentColor={ACCENT_COLOR}
            intro="Half-minute tours of Bad Artist on iPhone, iPad and iPhone Duo. Tap to play."
            tiles={devicePreviews}
          />
          <BadArtistDuoSection />
          <ToolCallout slug="drawing-word-generator" lead="Pull a secret word, hide it, and start a timer for the next artist. Free, and it works in your browser." />
        </>
      }
      heroPills={['Free Play', 'Teams', 'Rush', 'Streak']}
      about={{
        title: "Nobody draws well. That's the game.",
        intro:
          'One person draws a secret word on the phone. Everyone else shouts guesses out loud. When someone gets it, the artist taps Got It, and the phone moves on to the next person, who draws equally badly. No accounts and no setup, so a game starts in seconds, and anyone old enough to hold a crayon can play.',
        sections: [
          {
            title: 'Four ways to play, all free',
            body: 'Free Play takes turns with no scores. Teams is two to four teams, with an optional steal: when time runs out, the other teams get one guess. Rush is as many words as you can draw before the clock runs out, and each correct guess adds 5 seconds. Streak is everyone against one shared clock: each word you get takes 3 seconds off the next turn’s timer, and the first miss ends the game.',
          },
          {
            title: 'Four words. Pick one.',
            body: 'Each turn the artist gets four word cards and chooses one. The word stays hidden while you draw: tap the bar that says Tap to see your word to peek. Stuck? Skip is right there. Five free twists make the drawings even worse: One Line, Vanishing Ink, Tiny Canvas, One Colour, and Blindfold, where the artist’s own canvas stays blank and only the guessers see the drawing (on a TV or the Duo’s outer screen).',
          },
          {
            title: 'Words for every age',
            body: `${WORDS_LABEL} words in ${PACKS_TOTAL} packs, from Little Kids and Animals to Sayings. ${PACKS_FREE} packs are free. Write custom word lists for family in-jokes or a class vocabulary list with Bad Artist Pro.`,
          },
          {
            title: 'Replays, a wall and a remark',
            body: '24 colours, five brush sizes, a paint bucket, undo and redo, and an eraser. Replay every drawing, save the funniest ones, and see your latest drawings pinned to a wall on the Home screen. After each turn the app adds a dry one-line remark.',
          },
          {
            title: 'Light or dark, your call',
            body: 'Bad Artist follows your device: a bright paper-and-marker look in light mode, and a dark evening table in dark mode. To pin one, open Setup, then Extras, and choose a Look.',
          },
          {
            title: 'On a TV',
            body: 'Put the guessers’ view on a TV with AirPlay or an HDMI cable: the drawing as it happens, who is up and the scores. The secret word stays on the phone.',
          },
          {
            title: 'Play online',
            body: 'Play with friends who are not in the room, using SharePlay, the Apple feature that lets people share an app over Messages or FaceTime. Tap Play with friends to send an invitation through Messages, or to start the game for everyone on a FaceTime call. Friends can join at any point, even mid-game, and the game carries on if the person who started it leaves. Quick play is separate: it matches you with strangers through Game Center. There is no free-text chat.',
          },
          {
            title: 'Private',
            body: 'No ads, no analytics, and no tracking. Local play needs no account, and drawings stay on your device. The camera is used only for two-screen play on iPhone Duo: the outer camera films the guessers’ faces for a reaction video, with no sound. A video stays on the phone and goes to Photos only if you save it. Nothing is uploaded.',
          },
          {
            title: 'Bad Artist Pro',
            body: 'One purchase of $4.99 unlocks the other word packs, custom word lists, and future packs. No subscription, and Family Sharing is included.',
          },
        ],
        features: [
          { icon: '🎲', title: 'Four modes', description: 'Free Play, Teams, Rush, and Streak. All free.' },
          { icon: '🃏', title: 'Four word cards', description: 'The artist chooses from four cards each turn.' },
          { icon: '🖍️', title: 'Five twists', description: 'One Line, Vanishing Ink, Tiny Canvas, One Colour, and Blindfold.' },
          { icon: '📺', title: 'Play on a TV', description: 'Show the drawing through AirPlay or a cable.' },
          { icon: '💻', title: 'Laptop mode on iPhone Duo', description: 'Draw on the inside while the whole room watches the outside.' },
          { icon: '🌐', title: 'Online with friends', description: 'Friends join from Messages or a FaceTime call at any time. Quick play matches you with strangers.' },
        ],
        footnote:
          'Bad Artist needs iOS 27.1 or later on iPhone, iPad, or iPhone Duo. It is free to play, with an optional one-time $4.99 Bad Artist Pro.',
      }}
      jsonLd={{
        name: 'Bad Artist: Draw & Guess',
        applicationCategory: 'GameApplication',
        operatingSystem: 'iOS, iPadOS',
        inLanguage: ['en'],
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }}
    />
  );
}
