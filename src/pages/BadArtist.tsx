import AppShowcase from '../components/AppShowcase';
import { screensFromGlob } from '../utils/screens';
import { findApp } from '../data/apps';
import { PACKS_FREE, PACKS_TOTAL, WORDS_LABEL } from '../config/badartist';
import BadArtistDuoSection from '../components/BadArtistDuoSection';
import icon from '../assets/badartist/icon.png';

// Bad Artist's AccentColor (tomato).
const ACCENT_COLOR = '#F2542D';

const app = findApp('badartist')!;

// Paper-look iPhone captures (the app follows the device: Paper in light mode), 1200 px tall WebP in
// src/assets/badartist/screens. The sync script's entry for this app is held back on purpose (see
// scripts/app-assets.config.mjs), so do not run it for badartist.
const screens = screensFromGlob(
  import.meta.glob('../assets/badartist/screens/*', { eager: true, import: 'default' })
);

export default function BadArtist() {
  return (
    <AppShowcase
      name="Bad Artist"
      heading="Bad Artist"
      tagline="Draw badly. Guess loudly. The party game where nobody can draw, and that is the fun."
      icon={icon}
      accentColor={ACCENT_COLOR}
      app={app}
      comingSoonStore="App Store"
      requirements={['iOS 27.1 or later', 'iPhone, iPad, and iPhone Duo', 'No account needed']}
      screens={screens}
      preview={{
        src: '/video/badartist-preview.mp4',
        poster: '/video/badartist-preview-poster.webp',
        width: 886,
        height: 1920,
        caption:
          'A quick tour of Bad Artist: pick a word card, draw it badly, tap Got It when someone guesses, and watch the replay.',
      }}
      afterScreens={<BadArtistDuoSection accentColor={ACCENT_COLOR} />}
      heroPills={['Free Play', 'Teams', 'Rush', 'Streak']}
      about={{
        title: 'Nobody draws well. That is the game.',
        intro:
          'One person draws a secret word on the phone. Everyone else shouts guesses out loud. When someone gets it, the artist taps Got It, and the phone moves on to the next person, who draws equally badly. No accounts and no setup, so a game starts in seconds, and anyone old enough to hold a crayon can play.',
        sections: [
          {
            title: 'Four ways to play, all free',
            body: 'Free Play takes turns with no scores. Teams is two to four teams, with an optional steal: when time runs out, the other teams get one guess. Rush is as many words as you can draw before the clock runs out. Streak is everyone against one shared clock: each word you get takes 3 seconds off the next turn’s timer, and the first miss ends the game.',
          },
          {
            title: 'Four words. Pick one.',
            body: 'Each turn the artist gets four word cards and chooses one. Stuck? Skip is right there. Five free twists make the drawings even worse: One Line, Vanishing Ink, Tiny Canvas, One Colour, and Blindfold, where the artist’s own canvas stays blank and only the guessers see the drawing (on a TV or the Duo’s outer screen).',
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
          { icon: '💻', title: 'Laptop mode on iPhone Duo', description: 'On the folding iPhone Duo, draw on the inside while the room watches the outer screen.' },
          { icon: '🌐', title: 'Online with friends', description: 'Friends join from Messages or a FaceTime call at any time. Quick play matches you with strangers.' },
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
