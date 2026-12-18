import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import PageHeader from '../PageHeader';
import GlassButton from '../GlassButton';
import ScrollToTop from '../ScrollToTop';
import AppIcon from '../AppIcon';
import { useRouteMeta } from '../../hooks';
import { useRouteJsonLd } from '../../hooks/useRouteJsonLd';
import { findApp } from '../../data/apps';
import { findTool, tools, toolPath } from '../../data/tools.mjs';

interface ToolShellProps {
  slug: string;
  title: ReactNode;
  lead: ReactNode;
  /** What this tool does with data, shown under the header: always "stays in this browser". */
  privacyNote: string;
  children: ReactNode;
  cta: {
    heading: string;
    body: ReactNode;
    button: string;
    notice?: string;
  };
}

/**
 * The frame every /tools page shares: header, the tool itself, one app call
 * to action on a tracked /go link, and links to the other tools. The page's
 * head tags and JSON-LD come from src/seo/routes.mjs.
 */
export default function ToolShell({ slug, title, lead, privacyNote, children, cta }: ToolShellProps) {
  const tool = findTool(slug)!;
  const app = findApp(tool.app)!;
  useRouteMeta({ accentColor: app.accent });
  useRouteJsonLd();
  const others = tools.filter((t) => t.slug !== slug);

  return (
    <>
      <PageHeader eyebrow="Free tool" title={title} lead={lead}>
        <p className="flex items-center gap-2 text-sm text-muted">
          <ShieldCheck size={16} aria-hidden="true" className="shrink-0" />
          {privacyNote}
        </p>
      </PageHeader>

      <section className="border-b border-line/10 bg-page py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6">{children}</div>
      </section>

      <aside aria-label={`Try ${app.name}`} className="border-b border-line/10 bg-well py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-4">
              <AppIcon src={app.icon} darkSrc={app.iconDark} size={56} loading="lazy" className="h-14 w-14 rounded-2xl" />
              <h2 className="text-2xl font-extrabold tracking-[-0.02em] text-ink sm:text-3xl [text-wrap:balance]">{cta.heading}</h2>
            </div>
            <div className="mt-4 max-w-3xl space-y-3 text-lg leading-relaxed text-muted">{cta.body}</div>
            {cta.notice && <p className="mt-4 text-sm italic text-muted">{cta.notice}</p>}
          </div>
          <div className="lg:col-span-4 lg:justify-self-end">
            <GlassButton to={`/go/${app.slug}?ct=${tool.ct}`} accentColor={app.accent} size="lg">
              {cta.button}
            </GlassButton>
          </div>
        </div>
      </aside>

      <aside aria-label="More free tools" className="bg-page">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-accent">More free tools</h2>
          <ul className="mt-5 max-w-3xl list-none p-0">
            {others.map((t) => (
              <li key={t.slug} className="group relative border-t border-line/10 py-5 transition-colors hover:bg-line/[0.04]">
                <Link to={toolPath(t.slug)} className="flex items-center justify-between gap-4 text-lg font-extrabold text-ink after:absolute after:inset-0">
                  {t.short}
                  <ArrowRight size={20} className="shrink-0 text-muted transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </li>
            ))}
            <li className="group relative border-y border-line/10 py-5 transition-colors hover:bg-line/[0.04]">
              <Link to="/tools" className="flex items-center justify-between gap-4 text-lg font-extrabold text-muted after:absolute after:inset-0">
                All tools
                <ArrowRight size={20} className="shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </li>
          </ul>
        </div>
      </aside>
      <ScrollToTop />
    </>
  );
}
