import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import ScrollToTop from '../components/ScrollToTop';
import AppIcon from '../components/AppIcon';
import { useRouteMeta } from '../hooks';
import { useRouteJsonLd } from '../hooks/useRouteJsonLd';
import { findApp } from '../data/apps';
import { tools, toolPath } from '../data/tools.mjs';

export default function ToolsIndex() {
  useRouteMeta();
  useRouteJsonLd();

  return (
    <>
      <PageHeader
        eyebrow="Tools"
        title="Free tools"
        lead="Small tools that run in your browser. No sign-up, nothing uploaded, and each one is useful whether or not you ever install an app."
      />
      <section className="border-b border-line/10 bg-page py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <ul className="max-w-4xl list-none p-0">
            {tools.map((t) => {
              const app = findApp(t.app);
              return (
                <li key={t.slug} className="group relative border-t border-line/10 transition-colors last:border-b hover:bg-line/[0.04]">
                  <Link to={toolPath(t.slug)} className="flex items-center justify-between gap-6 py-7 after:absolute after:inset-0">
                    <span className="flex min-w-0 items-center gap-5">
                      {app && <AppIcon src={app.icon} darkSrc={app.iconDark} size={56} loading="lazy" className="h-14 w-14 rounded-2xl" />}
                      <span className="min-w-0">
                        <span className="block text-xl font-extrabold tracking-[-0.02em] text-ink">{t.name}</span>
                        <span className="mt-1 block text-muted">{t.summary}</span>
                        {app && <span className="mt-1 block text-sm text-muted/70">Made alongside {app.name}</span>}
                      </span>
                    </span>
                    <ArrowRight size={22} className="shrink-0 text-muted/70 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-accent" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>
      <p className="mx-auto max-w-7xl px-6 py-12 text-sm italic text-muted">
        Maestro is not affiliated with or endorsed by Tesla, Inc. Opalite is not affiliated with or endorsed by the W3C.
      </p>
      <ScrollToTop />
    </>
  );
}
