import { CheckmarkCircle02Icon, MinusSignIcon } from "@hugeicons/core-free-icons";
import type { Metadata } from "next";
import { FAQ_CATEGORIES } from "@/content/faq";
import { ADD_ONS, COMPARE, type Cell, INCLUDED_IN_EVERY_PLAN, PROMISES } from "@/content/pricing";
import { JsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/ui/Icon";
import { softwareLd } from "@/lib/seo";
import { Reveal } from "@/components/ui/Reveal";
import { CtaFooter } from "@/sections/CtaFooter";
import { Faq } from "@/sections/Faq";
import { Navbar } from "@/sections/Navbar";
import { PageHero } from "@/sections/PageHero";
import { Pricing } from "@/sections/Pricing";

export const metadata: Metadata = { alternates: { canonical: "/pricing" },
  title: "Pricing",
  description: "Yearly plans from ₹19,999 (about ₹1,667/month) with a 14-day free trial. Full admissions CRM in every plan. Compare Seed, Bloom and Enterprise.",
};

function CellView({ value }: { value: Cell }) {
  if (value === true) return <Icon icon={CheckmarkCircle02Icon} size={20} className="mx-auto text-forest-600" />;
  if (value === false) return <Icon icon={MinusSignIcon} size={18} className="mx-auto text-ink-3/50" />;
  return <span className="text-sm font-semibold text-ink-2">{value}</span>;
}

export default function PricingPage() {
  const pricingFaq = FAQ_CATEGORIES.find((c) => c.id === "pricing")?.items ?? [];
  return (
    <main>
      <Navbar variant="solid" />
      <PageHero
        eyebrow="Pricing"
        title={<>Simple yearly pricing, <span className="text-forest-700">no surprises</span></>}
        subtitle="Every plan includes the full admissions CRM. Pick by school size, start with a 14-day free trial, and pay once a year. Prices exclude 18% GST."
      />

      <div className="pt-12">
        <Pricing showHeading={false} />
      </div>

      {/* Included in every plan */}
      <section className="container-x pb-20">
        <Reveal className="tile p-7 md:p-9">
          <h2 className="text-2xl md:text-3xl">Included in every plan</h2>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-4">
            {INCLUDED_IN_EVERY_PLAN.map((x) => (
              <li key={x} className="flex items-start gap-2 text-[0.95rem] font-semibold text-ink-2">
                <Icon icon={CheckmarkCircle02Icon} size={18} className="mt-0.5 shrink-0 text-forest-600" /> {x}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Comparison */}
      <section id="compare" className="container-x scroll-mt-24 pb-24">
        <div className="text-center">
          <span className="eyebrow">Compare plans</span>
          <h2 className="mt-5 text-4xl md:text-5xl">What changes between plans</h2>
        </div>
        <div className="mt-10 overflow-x-auto rounded-[24px] bg-surface shadow-[0_0_0_1px_var(--color-line)]">
          <table className="w-full min-w-[680px] text-left">
            <thead>
              <tr className="border-b border-line">
                <th className="w-[40%] px-6 py-5 text-sm font-bold text-ink-3">Feature</th>
                {["Seed", "Bloom", "Enterprise"].map((p) => (
                  <th key={p} className="px-4 py-5 text-center font-display text-lg font-semibold">
                    {p}
                    {p === "Bloom" && <span className="ml-2 rounded-pill bg-forest-700 px-2 py-0.5 align-middle text-[0.65rem] font-extrabold text-white">Popular</span>}
                  </th>
                ))}
              </tr>
            </thead>
            {COMPARE.map((g) => (
              <tbody key={g.group}>
                <tr><td colSpan={4} className="bg-cloud px-6 py-2.5 text-xs font-extrabold tracking-wide text-ink-3 uppercase">{g.group}</td></tr>
                {g.rows.map((r) => (
                  <tr key={r.label} className="border-t border-line">
                    <td className="px-6 py-4 text-[0.95rem] font-semibold">{r.label}</td>
                    <td className="px-4 py-4 text-center"><CellView value={r.seed} /></td>
                    <td className="bg-forest-50/50 px-4 py-4 text-center"><CellView value={r.bloom} /></td>
                    <td className="px-4 py-4 text-center"><CellView value={r.pro} /></td>
                  </tr>
                ))}
              </tbody>
            ))}
          </table>
        </div>
      </section>

      {/* Add-ons + promises */}
      <section className="container-x grid grid-cols-[minmax(0,1fr)] gap-4 pb-24 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <Reveal className="tile p-7">
          <h2 className="text-2xl md:text-3xl">Add-ons, only if you need them</h2>
          <div className="mt-5 divide-y divide-line">
            {ADD_ONS.map((a) => (
              <div key={a.name} className="grid gap-1 py-4 sm:grid-cols-[1fr_auto] sm:gap-6">
                <div>
                  <p className="font-display text-lg font-semibold">{a.name}</p>
                  <p className="text-sm font-semibold text-ink-3">{a.note}</p>
                </div>
                <p className="font-bold text-forest-700 sm:text-right">{a.price}</p>
              </div>
            ))}
          </div>
        </Reveal>
        <Reveal delay={90} className="grid gap-4">
          {PROMISES.map((p) => (
            <div key={p.title} className="rounded-[22px] bg-surface p-6 shadow-[0_0_0_1px_var(--color-line)]">
              <p className="flex items-center gap-2 font-display text-lg font-semibold">
                <Icon icon={CheckmarkCircle02Icon} size={19} className="text-forest-600" /> {p.title}
              </p>
              <p className="mt-1 text-sm font-semibold text-ink-3">{p.body}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <Faq items={pricingFaq} title="Pricing questions" />
      <CtaFooter />
      <JsonLd data={softwareLd()} />
    </main>
  );
}
