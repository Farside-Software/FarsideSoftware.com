import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { findTool, toolPath } from '../../data/tools.mjs';

/** A quiet band on an app page that points at that app's free tool. */
export default function ToolCallout({ slug, lead }: { slug: string; lead: string }) {
  const tool = findTool(slug);
  if (!tool) return null;
  return (
    <section aria-label="Free tool" className="border-b border-line/10 bg-page py-10">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">Free tool</p>
        <div className="group relative mt-3 flex max-w-3xl items-center justify-between gap-6 border-y border-line/10 py-5 transition-colors hover:bg-line/[0.04]">
          <div>
            <Link to={toolPath(tool.slug)} className="text-xl font-extrabold tracking-[-0.02em] text-ink after:absolute after:inset-0">
              {tool.name}
            </Link>
            <p className="mt-1 text-muted">{lead}</p>
          </div>
          <ArrowRight size={22} className="shrink-0 text-muted/70 transition-transform group-hover:translate-x-1 group-hover:text-accent" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
