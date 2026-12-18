import { faqsFor, faqJsonLd } from '../data/appFaqs.mjs';

/** Buyer questions for an app page, with matching FAQPage JSON-LD. Renders nothing for an app without FAQs. */
export default function AppFaq({ slug, name }: { slug: string; name: string }) {
  const items = faqsFor(slug);
  const ld = faqJsonLd(slug);
  if (!ld) return null;
  return (
    <section aria-labelledby="app-faq" className="border-t border-line/10 bg-page py-16 lg:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12">
        <h2 id="app-faq" className="text-3xl font-extrabold leading-[1.08] tracking-[-0.03em] text-ink sm:text-4xl lg:col-span-4">
          {name} questions
        </h2>
        <dl className="lg:col-span-8">
          {items.map((f) => (
            <div key={f.q} className="border-t border-line/10 py-5 last:border-b">
              <dt className="text-lg font-extrabold text-ink">{f.q}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{f.a}</dd>
            </div>
          ))}
        </dl>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, '\\u003c') }} />
    </section>
  );
}
