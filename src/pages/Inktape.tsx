import AppShowcase from '../components/AppShowcase';
import DevicePreviews, { type DevicePreviewTile } from '../components/DevicePreviews';
import { extraScreenSetsFor } from '../data/screenSets';
import { INKTAPE_RELEASE_DATE, INKTAPE_STORE_URL } from '../config/site';
import { screensFromGlob } from '../utils/screens';
import icon from '../assets/inktape/icon.png';

// Inktape's AccentColor (light appearance): the navy of its store art.
const ACCENT_COLOR = '#2B3A8C';

// Inktape is on preorder and not in src/data/catalog.mjs yet: search engines can
// index this page and it is in the sitemap (src/seo/routes.mjs), but the home
// page's Inktape icon leads to /inktape-soon. Its copy comes from the cold-read-tested App Store
// listing (Apps/Inktape/Store/App Store listing.md): marketing lines never
// speak as the company ("Inktape", never "we" or "our"), never say "the room",
// and never claim that nothing leaves the device (iCloud sync is on by default).
// When it launches: add it to the catalog and remove preorderDate and the
// jsonLd offer's availability.
// App previews: the iPhone cut sits in the hero, iPad and iPhone Duo below the
// screenshots. Web encodes (2 December 2026 cuts) of the files in Apps/Inktape/Marketing/Inktape 1.0/app-preview/exports.
const devicePreviews: DevicePreviewTile[] = [
  {
    label: 'iPad',
    title: 'Inktape on iPad',
    src: '/video/inktape-preview-ipad.mp4',
    poster: '/video/inktape-preview-ipad-poster.webp',
    width: 810,
    height: 1080,
    frame: 'w-[255px]',
  },
  {
    label: 'iPhone Duo',
    title: 'Inktape on iPhone Duo',
    src: '/video/inktape-preview-duo.mp4',
    poster: '/video/inktape-preview-duo-poster.webp',
    width: 540,
    height: 1170,
    frame: 'w-[157px]',
  },
];

const screens = screensFromGlob(
  import.meta.glob('../assets/inktape/screens/*', { eager: true, import: 'default' })
);

// The Mac app is not on the App Store yet (the listing covers iPhone, iPad and Apple Watch), so nothing here
// offers it. Set this to true once the Mac version is live: it brings back the "On your Mac" section, the feature
// card, the macOS requirement and the Mac screenshots. The title in src/seo/routes.mjs then gains "and Mac" too.
const MAC_LIVE: boolean = false;

const extraScreenSets = extraScreenSetsFor('inktape').filter((set) => MAC_LIVE || set.label !== 'Mac');

export default function Inktape() {
  return (
    <AppShowcase
      name="Inktape"
      heading="Inktape"
      tagline="Notes you can play back. Record a lecture, a meeting or an interview and take notes while it runs. Later, tap any word, note or pen stroke and hear exactly what was being said when you wrote it."
      icon={icon}
      accentColor={ACCENT_COLOR}
      path="/inktape"
      appStoreUrl={INKTAPE_STORE_URL}
      preorderDate={INKTAPE_RELEASE_DATE}
      price="Free, Inktape Pro one-time"
      priceDetail="Recording, notes and replay are free for as long as you like. One purchase, not a subscription, adds full-length transcripts, summaries and answers."
      requirements={['iOS 27.1+', 'iPadOS 27.1+', 'watchOS 27.1+', ...(MAC_LIVE ? ['macOS 27+'] : []), 'Data Not Collected']}
      screens={screens}
      extraScreenSets={extraScreenSets}
      preview={{
        src: '/video/inktape-preview.mp4',
        poster: '/video/inktape-preview-poster.webp',
        width: 720,
        height: 1560,
        caption:
          'Thirty seconds of Inktape: a live transcript of what is said, tap a word to hear the moment, write on your slides, ask Reels what was said, and bookmark a moment to find it later.',
      }}
      afterScreens={
        <DevicePreviews
          accentColor={ACCENT_COLOR}
          intro="Thirty-second tours of Inktape on iPad and on iPhone Duo. Tap to play."
          tiles={devicePreviews}
        />
      }
      about={{
        title: 'Tap a note, hear the moment',
        intro:
          'Inktape is a notebook with a recorder built in. Everything you write, type or mark is tied to its moment in the audio, so your notes can be short. The recording has the rest.',
        sections: [
          {
            title: 'Record and write',
            body: 'A live transcript appears as people speak, in more than 20 languages, among them English, Spanish, French, German and Portuguese. Write by hand with Apple Pencil or your finger, with a pen and a highlighter in the colours you choose, type, or add a photo. Bookmark a moment with one tap, or with a squeeze of Apple Pencil Pro while recording. Inktape keeps recording with the screen locked, and shows the running time on your Lock Screen.',
          },
          {
            title: 'Tap to hear it again',
            body: 'Tap a word in the transcript, a line of handwriting, a typed note, a photo or a bookmark, and playback starts there. Replay a page and watch your handwriting appear as it was written. Correct a misheard word with a tap, and trim the start and end of a recording.',
          },
          {
            title: 'Write on your slides',
            body: 'Bring in a PDF of the slides and write on each one. Tap a slide to hear what was said while it was up.',
          },
          {
            title: 'Find it later',
            body: 'Search every session, handwriting included. Keep sessions in notebooks with their own emoji and colour, and archive old ones. Start a recording from Siri, the Action button, a widget or Control Center.',
          },
          {
            title: 'On your Apple Watch',
            body: 'Record from your wrist, even away from your iPhone. The recording is sent to your iPhone when it is near. While your iPhone is recording, bookmark, pause or stop it from your watch. Start a recording from a watch face or, if your watch has one, the Action button.',
          },
          ...(MAC_LIVE
            ? [
                {
                  title: 'On your Mac',
                  body: 'A Mac app built for the Mac. One Inktape Pro purchase covers iPhone, iPad and Mac.',
                },
              ]
            : []),
          {
            title: 'Private',
            body: 'Recording and transcription happen on your device. Inktape has no servers and no account, so there is nowhere for your recordings to be sent. Sync uses your own iCloud account to keep sessions on your other devices. Turn it off in Settings and they stay on the device. No ads, no analytics, no tracking. Lock any session behind Face ID, Touch ID or your passcode.',
          },
          {
            title: 'What is free',
            body: 'Recording of any length, handwriting, typed notes, photos, bookmarks, replay, search, and export of your audio and plain-text notes. The free transcript covers the first 15 minutes of each session. The rest is still recorded, and still plays when you tap your notes.',
          },
          {
            title: 'Inktape Pro',
            body: 'One purchase, not a subscription, with Family Sharing. It adds transcripts of a whole session, however long, including ones you already recorded, and a summary, highlights and action items, ready when you stop recording, with action items to Reminders and dates to Calendar in a tap. Ask a question about your own recordings and get an answer, written on your device, with the moment it came from. The first five answers are free, and a question your recordings cannot answer does not use one up. Pro also adds study cards and chapters, "Quick recap" for when you lose the thread mid-recording, and export as PDF, Markdown or subtitles, with a full backup file.',
          },
        ],
        features: [
          {
            icon: '🎙️',
            title: 'Live transcript',
            description: 'A live transcript appears as people speak, transcribed on your device.',
          },
          {
            icon: '✍️',
            title: 'Tap to hear it again',
            description: 'Tap a word, a line of handwriting, a typed note, a photo or a bookmark, and playback starts there.',
          },
          {
            icon: '📑',
            title: 'Write on your slides',
            description: 'Bring in a PDF of the slides and write on each one.',
          },
          {
            icon: '🔎',
            title: 'Find it later',
            description: 'Search every session, handwriting included.',
          },
          {
            icon: '⚡️',
            title: 'Start from anywhere',
            description: 'Start a recording from Siri, the Action button, a widget or Control Center.',
          },
          {
            icon: '📱',
            title: 'iPhone, iPad and iPhone Duo',
            description: 'On iPad, the transcript and your page sit side by side. On iPhone Duo, Inktape has layouts for the phone closed, half open and open.',
          },
          {
            icon: '⌚️',
            title: 'On your wrist',
            description: 'Record on Apple Watch, even away from your iPhone, or use it as the remote for a recording on your iPhone.',
          },
          ...(MAC_LIVE
            ? [
                {
                  icon: '💻',
                  title: 'On your Mac',
                  description: 'A Mac app built for the Mac. One Inktape Pro purchase covers iPhone, iPad and Mac.',
                },
              ]
            : []),
        ],
        footnote:
          'Summaries and answers are written on your device with Apple Intelligence where it is available. Where it is not, a simpler built-in summary is used. Before you record, Inktape reminds you to let people know you\'re recording.',
      }}
      jsonLd={{
        name: 'Inktape: Audio Notebook',
        applicationCategory: 'ProductivityApplication',
        operatingSystem: `iOS 27.1, iPadOS 27.1, watchOS 27.1${MAC_LIVE ? ', macOS 27' : ''}`,
        inLanguage: ['en', 'de', 'fr', 'es', 'pt-BR'],
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/PreOrder' },
      }}
    />
  );
}
