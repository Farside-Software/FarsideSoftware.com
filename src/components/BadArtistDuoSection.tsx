import duoDraw from '../assets/badartist/duo-laptop-1-main.webp';
import duoRear from '../assets/badartist/duo-laptop-3-rear.webp';

/**
 * Bad Artist on iPhone Duo, in laptop mode: the artist draws on the inside (console on the upright half, canvas on
 * the flat half) while the drawing faces the room on the outer screen. Never shown folded: that is the wrong pose
 * for this game. The hero already plays the gameplay loop and the previews row has the Duo App Preview, so this section
 * is text plus the two laptop-mode stills, with no video.
 */
export default function BadArtistDuoSection() {
  return (
    <section aria-labelledby="duo-section" className="border-b border-line/10 bg-well py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12">
        <div className="lg:col-span-12">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">On iPhone Duo</p>
          <h2
            id="duo-section"
            className="mt-4 text-[2.25rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-ink sm:text-[3rem]"
          >
            A laptop for bad drawings.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Stand iPhone Duo up like a laptop and Bad Artist turns it into a game table. You draw on the inside; the
            drawing appears live on the outside screen, facing the whole room, so everyone can shout at every terrible
            line.
          </p>
          <ul className="mt-8 max-w-2xl list-none space-y-3 p-0 text-muted">
            <li>
              <strong className="text-ink">Nobody crowds the artist.</strong> The guessers watch the outside screen
              while the artist keeps the secret word to themselves.
            </li>
            <li>
              <strong className="text-ink">Catch their faces, if you like.</strong> Switch on reaction clips and the
              outside camera films the guessers as they shout. Keep the best ones in Photos; nothing is uploaded.
            </li>
            <li>
              <strong className="text-ink">Don’t have a Duo?</strong> Put the drawing on a TV, or pass one phone
              around the table.
            </li>
          </ul>
        </div>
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
