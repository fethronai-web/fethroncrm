import { Bus03Icon, Calendar03Icon, CheckmarkCircle02Icon, Location01Icon, Mortarboard02Icon, RupeeIcon, UserGroupIcon } from "@hugeicons/core-free-icons";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Icon } from "@/components/ui/Icon";
import { SAMPLE_LISTINGS, SCHOOLS, classRange, schoolBySlug } from "@/content/schools";
import { formatINR } from "@/lib/format";
import { CtaFooter } from "@/sections/CtaFooter";
import { Navbar } from "@/sections/Navbar";
import { ParentRequestForm } from "@/sections/schools/ParentRequestForm";
import { RequestPopup } from "@/sections/schools/RequestPopup";
import { SchoolArt } from "@/sections/schools/SchoolArt";
import { SchoolCard } from "@/sections/schools/SchoolFinder";

export const dynamicParams = false;
export const generateStaticParams = () => SCHOOLS.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = schoolBySlug((await params).slug);
  if (!s) return {};
  return {
    alternates: { canonical: `/schools/${s.slug}` },
    title: `${s.name}, ${s.city}: fees, admission and facilities`,
    description: `${s.name} in ${s.area}, ${s.city}: ${s.board}, ${classRange(s)}, fees ${formatINR(s.fee[0])} – ${formatINR(s.fee[1])} a year. Request a call for admission.`,
    ...(SAMPLE_LISTINGS && { robots: { index: false, follow: true } }),
  };
}

export default async function SchoolPage({ params }: { params: Promise<{ slug: string }> }) {
  const s = schoolBySlug((await params).slug);
  if (!s) notFound();
  const facts = [
    { icon: Mortarboard02Icon, label: "Classes", value: classRange(s) },
    { icon: RupeeIcon, label: "Yearly fee", value: `${formatINR(s.fee[0])} – ${formatINR(s.fee[1])}` },
    { icon: UserGroupIcon, label: "Students", value: s.students.toLocaleString("en-IN") },
    { icon: Calendar03Icon, label: "Since", value: String(s.established) },
  ];
  const nearby = SCHOOLS.filter((x) => x.city === s.city && x.slug !== s.slug).slice(0, 3);

  return (
    <main>
      <Navbar variant="solid" />
      <section className="container-x pt-6">
        <Breadcrumbs align="start" items={[{ label: "Home", href: "/" }, { label: "Find a school", href: "/schools" }, { label: s.name }]} />
      </section>

      <section className="container-x grid grid-cols-[minmax(0,1fr)] gap-8 pt-5 pb-16 lg:gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-start">
        <div className="grid min-w-0 gap-8">
          <div className="overflow-hidden rounded-[28px] shadow-[0_0_0_1px_var(--color-line)]">
            <SchoolArt accent={s.accent} label={`Illustration for ${s.name}`} />
          </div>
          <div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-pill bg-forest-700 px-3 py-1 text-xs font-extrabold text-white">{s.board}</span>
              <span className="rounded-pill bg-surface px-3 py-1 text-xs font-extrabold shadow-[0_0_0_1px_var(--color-line)]">{s.type}</span>
              <span className="rounded-pill bg-surface px-3 py-1 text-xs font-extrabold shadow-[0_0_0_1px_var(--color-line)]">{s.medium} medium</span>
              {SAMPLE_LISTINGS && <span className="rounded-pill bg-butter-100 px-3 py-1 text-xs font-extrabold text-butter-800">Sample listing</span>}
            </div>
            <h1 className="mt-4 text-[2.2rem] leading-tight md:text-5xl">{s.name}</h1>
            <p className="mt-2 flex items-center gap-1.5 font-semibold text-ink-3"><Icon icon={Location01Icon} size={17} />{s.area}, {s.city}</p>
            <p className="mt-4 max-w-2xl text-[1.05rem] leading-relaxed font-semibold text-ink-2">{s.about}</p>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {facts.map((f) => (
              <li key={f.label} className="tile flex items-center gap-3.5 p-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-surface text-forest-700"><Icon icon={f.icon} size={20} /></span>
                <span className="min-w-0">
                  <span className="block text-xs font-extrabold tracking-wide text-ink-3 uppercase">{f.label}</span>
                  <span className="block font-display text-lg font-semibold">{f.value}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="grid gap-3">
            <h2 className="text-2xl">Why parents pick it</h2>
            <ul className="grid gap-2">
              {s.highlights.map((h) => <li key={h} className="flex items-center gap-2.5 font-semibold text-ink-2"><Icon icon={CheckmarkCircle02Icon} size={18} className="text-forest-700" />{h}</li>)}
            </ul>
          </div>

          <div className="grid gap-3">
            <h2 className="text-2xl">Facilities</h2>
            <ul className="flex flex-wrap gap-2">
              {s.facilities.map((f) => <li key={f} className="flex items-center gap-1.5 rounded-pill bg-surface px-3.5 py-2 text-sm font-bold shadow-[0_0_0_1px_var(--color-line)]">{f === "School bus" && <Icon icon={Bus03Icon} size={15} className="text-forest-700" />}{f}</li>)}
            </ul>
          </div>

          <div className="tile grid gap-1 p-5">
            <p className="font-display text-lg font-semibold">Campus visits</p>
            <p className="font-semibold text-ink-3">{s.visitHours}. Ask for a visit slot when the school calls you.</p>
          </div>
        </div>

        <aside id="request" className="scroll-mt-24 rounded-[28px] bg-surface p-6 shadow-[0_0_0_1px_var(--color-line),0_30px_60px_-40px_rgb(27_51_24/0.45)] md:p-8 lg:sticky lg:top-24">
          <h2 className="text-2xl md:text-3xl">{s.admissionsOpen ? "Request a call for admission" : "Get a call when admissions open"}</h2>
          <p className="mt-2 mb-6 font-semibold text-ink-3">{s.admissionsOpen ? "The admissions office calls you back, usually within a working day." : "Admissions are closed right now. Leave your number and the school calls you first."}</p>
          <ParentRequestForm school={s} idPrefix="school" />
        </aside>
      </section>

      {nearby.length > 0 && (
        <section className="container-x pb-24">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-3xl">More schools in {s.city}</h2>
            <Link href="/schools#schools" className="font-bold text-forest-700 hover:underline">See all schools</Link>
          </div>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {nearby.map((x) => <li key={x.slug} className="flex"><SchoolCard s={x} /></li>)}
          </ul>
        </section>
      )}
      <RequestPopup school={s} />
      <CtaFooter />
    </main>
  );
}
