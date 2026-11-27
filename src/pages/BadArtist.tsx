import AppShowcase from '../components/AppShowcase';
import { screensFromGlob } from '../utils/screens';
import { findApp } from '../data/apps';
import { PACKS_FREE, PACKS_TOTAL, WORDS_LABEL } from '../config/badartist';
import icon from '../assets/badartist/icon.png';

// Bad Artist's AccentColor (tomato).
const ACCENT_COLOR = '#F2542D';

const app = findApp('badartist')!;

// PLACEHOLDER screenshots: real iPhone simulator captures from
// Apps/DuoScribble/docs/screenshots (the Apps folder keeps its old name), imported by `npm run assets -- badartist`
// (see scripts/app-assets.config.mjs). Replace them with the 1.0 store set by
// pointing that config entry at the final folder and re-running the script.
const screens = screensFromGlob(
  import.meta.glob('../assets/badartist/screens/*', { eager: true, import: 'default' })
);

export default function BadArtist() {
  return (
    <AppShowcase
      name="Bad Artist"
      heading="Bad Artist"
      tagline="Draw badly. Guess loudly. The drawing and guessing party game for game night, for family and friends of all ages."
      icon={icon}
      accentColor={ACCENT_COLOR}
      app={app}
      comingSoonStore="App Store"
      requirements={['iOS 27.1 or later', 'iPhone, iPad, and iPhone Duo', 'No account needed']}
      screens={screens}
      heroPills={['Free Play', 'Teams', 'Rush', 'Streak']}
      about={{
        title: 'Nobody draws well. That is the game.',
        intro:
          'Bad Artist is a drawing and guessing party game for game night, for family and friends of all ages. One person draws a secret word and everyone else shouts guesses. Nobody has to draw well, and most people at the table cannot, which is most of the fun. It suits holiday nights too, with a free Holidays & Celebrations pack. No sign-in and no setup, so a game can start in a few seconds.',
        sections: [
          {
            title: 'Four ways to play',
            body: 'Free Play takes turns with no scores, which is kind to every drawing. Teams plays two to four teams. Rush is as many words as you can draw before time runs out. Streak is everyone against the clock: it shrinks with every correct word, and the first miss ends the game. All four modes are free.',
          },
          {
            title: 'Pick the word you fear least',
            body: 'Each turn the artist gets four word cards and chooses one, so nobody is stuck with a word they cannot draw. When the drawing is hopeless, Skip is right there. Five twists change how a round plays, and all of them are free.',
          },
          {
            title: 'Words for everyone',
            body: `${WORDS_LABEL} words in ${PACKS_TOTAL} packs, all waiting to be drawn badly. ${PACKS_FREE} packs are free, including Holidays & Celebrations.`,
          },
          {
            title: 'Night Table, or Paper',
            body: 'Bad Artist opens in a dark look called Night Table, made for a room with the lights turned down. If you want a bright page, switch to the Paper look in Setup.',
          },
          {
            title: 'On a TV, or on a second screen',
            body: 'Show the drawing on a TV through AirPlay or a cable, because a bigger screen makes a bad drawing funnier. On an iPhone Duo, stand it half-open like a laptop: the artist draws on the inside while the drawing shows live on the outer screen, so everyone else sees it without reaching over. Bad Artist also plays fine on a single screen.',
          },
          {
            title: 'Play online',
            body: 'Online play uses Game Center. Make a room and share its code, join a quick game, or invite people on a FaceTime call with SharePlay. There is no free-text chat, and players can report and block. Online play has not been tested between real devices yet.',
          },
          {
            title: 'Private',
            body: 'No ads, no analytics, no tracking, and no account for local play. Drawings stay on your device. Bad Artist uses the camera only for two-screen play on iPhone Duo and for optional reaction clips, and records video only, with no microphone.',
          },
          {
            title: 'Bad Artist Pro',
            body: 'One purchase of $4.99 unlocks every word pack, custom word lists, and future packs. No subscription, and Family Sharing is included.',
          },
        ],
        features: [
          {
            icon: '🎲',
            title: 'Four modes',
            description: 'Free Play, Teams, Rush, and Streak. All free.',
          },
          {
            icon: '🃏',
            title: 'Four word cards',
            description: 'The artist chooses from four cards each turn.',
          },
          {
            icon: '🖍️',
            title: 'Five twists',
            description: 'Change how a round plays. All five are free.',
          },
          {
            icon: '📺',
            title: 'Play on a TV',
            description: 'Show the drawing on a TV through AirPlay or a cable.',
          },
          {
            icon: '📱',
            title: 'Second screen on iPhone Duo',
            description: 'Draw on the inside while the drawing shows live on the outer screen.',
          },
          {
            icon: '🌐',
            title: 'Online with Game Center',
            description: 'Rooms by code, quick play, and SharePlay invitations on a FaceTime call.',
          },
        ],
        footnote:
          'Bad Artist needs iOS 27.1 or later on iPhone, iPad, or iPhone Duo. It is free to play, with an optional one-time $4.99 Bad Artist Pro.',
      }}
      jsonLd={{
        name: 'Bad Artist: Draw & Guess',
        applicationCategory: 'GameApplication',
        operatingSystem: 'iOS 27.1',
        inLanguage: ['en'],
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      }}
    />
  );
}
