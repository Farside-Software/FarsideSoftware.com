import AppPreviewVideo from './AppPreviewVideo';
import duoDraw from '../assets/badartist/duo-laptop-1-main.webp';
import duoRear from '../assets/badartist/duo-laptop-3-rear.webp';

/**
 * Bad Artist on iPhone Duo, in laptop mode: the artist draws on the inside (console on the upright half, canvas on
 * the flat half) while the drawing faces the room on the outer screen. Never shown folded: that is the wrong pose
 * for this game.
 */
export default function BadArtistDuoSection({ accentColor }: { accentColor: string }) {
  return (
    <section aria-labelledby="duo-section" className="border-b border-line/10 bg-well py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">On iPhone Duo</p>
          <h2
            id="duo-section"
            className="mt-4 text-[2.25rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[3rem]"
          >
            A laptop for bad drawings.
          </h2>
          <p className="mt-4 max-w-xl text-lg text-muted">
            iPhone Duo is the folding iPhone with a second screen on the outside. Open it halfway and set it down like a laptop. The artist draws on the inside: the controls sit
            on the upright half and the canvas lies on the flat half. The drawing shows live on the outer screen, which
            faces the room, so nobody has to lean over to guess.
          </p>
          <ul className="mt-8 max-w-xl list-none space-y-3 p-0 text-muted">
            <li>
              <strong className="text-ink">No tap needed.</strong> Bad Artist notices the laptop pose and starts by
              itself. Prefer one screen? Tap “Or play on one screen”.
            </li>
            <li>
              <strong className="text-ink">Reaction videos are your choice.</strong> In two-screen play, the outer
              camera faces the guessers and films their faces while someone draws, with no sound. It asks before it
              starts. After each turn you can tap Save reaction video to keep the moment in Photos; otherwise it stays
              on the phone and nothing is uploaded. To stop the offer, turn off Save reaction clips in Setup.
            </li>
            <li>
              <strong className="text-ink">The same game on any screen.</strong> Without a Duo, the drawing can go to
              a TV, or the whole game can stay on one phone.
            </li>
          </ul>
        </div>
        <figure className="m-0 flex flex-col items-center lg:col-span-5">
          <AppPreviewVideo
            src="/video/badartist-duo.mp4"
            poster="/video/badartist-duo-poster.webp"
            width={720}
            height={1280}
            title="Bad Artist on iPhone Duo"
            caption="An iPhone Duo unfolds into laptop mode, a drawing appears under an Apple Pencil, and the Duo turns to face the room."
            accent={accentColor}
            className="w-[270px] max-w-full sm:w-[320px]"
          />
          <figcaption className="mt-3 text-sm text-muted">Unfold, draw, turn it to the room. Tap to play.</figcaption>
        </figure>
        <div className="grid gap-8 sm:grid-cols-2 lg:col-span-12">
          <figure className="m-0">
            <img
              src={duoDraw}
              width={1600}
              height={900}
              loading="lazy"
              decoding="async"
              alt="An iPhone Duo standing half open like a laptop. The upright half shows the colours, brush sizes, Skip and Got It, and the flat half holds a drawing of a hot air balloon."
              className="h-auto w-full"
            />
            <figcaption className="mt-2 text-sm text-muted">The artist’s side: controls up top, canvas below.</figcaption>
          </figure>
          <figure className="m-0">
            <img
              src={duoRear}
              width={1400}
              height={788}
              loading="lazy"
              decoding="async"
              alt="The same iPhone Duo seen from behind, with the drawing of the hot air balloon showing on the outer screen."
              className="h-auto w-full"
            />
            <figcaption className="mt-2 text-sm text-muted">The room’s side: the drawing, live on the outer screen.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
