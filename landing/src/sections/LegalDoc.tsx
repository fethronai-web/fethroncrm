import type { ReactNode } from "react";
import { TocSpy } from "@/components/ui/TocSpy";
import { TreeBranch } from "@/components/ui/TreeBranch";

/** Long-form legal/policy layout with a sticky, branch-style contents list. */
export function LegalDoc({ updated, sections }: { updated: string; sections: Array<{ id: string; title: string; body: ReactNode }> }) {
  return (
    <section className="container-x pt-12 pb-24">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-[240px_minmax(0,1fr)]">
        <nav aria-label="Sections" className="hidden md:sticky md:top-28 md:block md:self-start">
          <p className="text-xs font-extrabold tracking-wide text-ink-3 uppercase">On this page</p>
          <ol id="legal-toc" className="tree mt-3 ml-1 grid">
            {sections.map((s, i) => <li key={s.id} style={{ "--i": i } as React.CSSProperties}><TreeBranch /><a href={`#${s.id}`} className="flex gap-2 rounded-lg px-2 py-1.5 text-sm font-semibold text-ink-2 hover:bg-mist hover:text-forest-700"><span className="w-5 text-ink-3 tabular-nums">{i + 1}.</span>{s.title}</a></li>)}
          </ol>
          <TocSpy listId="legal-toc" />
        </nav>
        <div>
          <p className="text-sm font-bold text-ink-3">Last updated: {updated}</p>
          {sections.map((s) => (
            <div key={s.id} id={s.id} className="scroll-mt-24 border-b border-line py-8 last:border-0">
              <h2 className="text-2xl md:text-[1.7rem]"><span className="mr-2 text-ink-3">{sections.indexOf(s) + 1}.</span>{s.title}</h2>
              <div className="mt-4 grid max-w-[72ch] gap-3 text-[1.02rem] leading-[1.8] font-medium text-ink-2 [&_b]:font-bold [&_b]:text-ink [&_li]:ml-5 [&_li]:list-disc [&_li]:pl-1 [&_ul]:grid [&_ul]:gap-1.5">{s.body}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
