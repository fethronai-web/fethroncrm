import { CheckmarkCircle02Icon, Facebook01Icon, File02Icon, Globe02Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { InView } from "@/components/ui/InView";
import { Reveal } from "@/components/ui/Reveal";

/** 01: the sign-up form types itself */
function SignupVisual() {
  return (
    <div className="float-card w-full max-w-[260px] p-4">
      <p className="text-[0.7rem] font-bold text-ink-3">School name</p>
      <div className="mt-1.5 flex h-9 items-center rounded-lg border border-line bg-surface px-3 text-[0.8rem] font-semibold">
        <span className="anim-type anim-caret inline-block overflow-hidden whitespace-nowrap">Sunrise Public School</span>
      </div>
      <div className="mt-3 flex h-9 items-center justify-center rounded-lg bg-forest-700 text-[0.78rem] font-bold text-white">Start free trial</div>
      <p className="anim-up mt-3 flex items-center gap-1.5 text-[0.72rem] font-bold text-forest-600" style={{ "--i": 6 } as React.CSSProperties}>
        <Icon icon={CheckmarkCircle02Icon} size={14} /> Your trial is ready
      </p>
    </div>
  );
}

/** 02: Excel import progress loops */
function ImportVisual() {
  return (
    <div className="float-card w-full max-w-[260px] p-4">
      <div className="flex items-center gap-2.5">
        <span className="grid size-9 place-items-center rounded-lg bg-forest-50 text-forest-700"><Icon icon={File02Icon} size={18} /></span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-[0.8rem] font-bold">students_2026.xlsx</p>
          <p className="text-[0.7rem] font-semibold text-ink-3">Importing to Fethron…</p>
        </div>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-pill bg-mist">
        <div className="anim-progress h-full w-full rounded-pill bg-forest-600" />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[0.68rem] font-bold">
        <span className="rounded-md bg-cloud py-1">1,240<br /><span className="font-semibold text-ink-3">students</span></span>
        <span className="rounded-md bg-cloud py-1">48<br /><span className="font-semibold text-ink-3">classes</span></span>
        <span className="rounded-md bg-cloud py-1">12<br /><span className="font-semibold text-ink-3">fee plans</span></span>
      </div>
    </div>
  );
}

/** 03: a live feed of enquiries scrolls up */
function FeedVisual() {
  const items = [
    { icon: Facebook01Icon, name: "Sunita Verma", meta: "Class 3 · Facebook" },
    { icon: Globe02Icon, name: "Manoj Yadav", meta: "Class 8 · Website" },
    { icon: WhatsappIcon, name: "Pooja Singh", meta: "UKG · WhatsApp" },
  ];
  return (
    <div className="float-card h-[124px] w-full max-w-[260px] overflow-hidden p-2">
      <div className="anim-feed grid gap-2">
        {[...items, ...items.slice(0, 1)].map((it, i) => (
          <div key={i} className="flex h-[50px] items-center gap-2.5 rounded-xl bg-cloud px-3">
            <span className="anim-pulse grid size-8 place-items-center rounded-lg bg-surface text-forest-700"><Icon icon={it.icon} size={16} /></span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[0.78rem] font-bold">{it.name}</span>
              <span className="block text-[0.68rem] font-semibold text-ink-3">{it.meta}</span>
            </span>
            <span className="rounded-md bg-lime-100 px-1.5 py-0.5 text-[0.62rem] font-extrabold text-lime-800">New</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const STEPS: Array<{ n: string; title: string; desc: string; visual: ReactNode }> = [
  { n: "01", title: "Start your free trial", desc: "Sign up in two minutes. Explore with sample data, no card needed.", visual: <SignupVisual /> },
  { n: "02", title: "Bring your data", desc: "Send us your Excel or old ERP export. We import students and fee structures for free.", visual: <ImportVisual /> },
  { n: "03", title: "Go live with leads", desc: "Connect WhatsApp and your Facebook page. New enquiries start flowing in that week.", visual: <FeedVisual /> },
];

export function HowItWorks() {
  return (
    <section id="how" className="container-x scroll-mt-24 pb-24">
      <div className="text-center">
        <span className="eyebrow">How it works</span>
        <h2 className="mx-auto mt-5 max-w-xl text-4xl md:text-5xl">Get started in three simple steps</h2>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-3">
        {STEPS.map((s, i) => (
          <Reveal key={s.n} delay={i * 90} className="tile overflow-hidden p-2">
            <InView className="relative grid h-[230px] place-items-center rounded-[18px] bg-[linear-gradient(160deg,#dfe6d3,#eef1e6)] px-6">
              <span className="absolute top-4 left-5 font-display text-sm font-semibold text-forest-700/50">{s.n}</span>
              {s.visual}
            </InView>
            <div className="px-5 pt-4 pb-6">
              <h3 className="text-xl">{s.title}</h3>
              <p className="mt-1.5 text-[0.95rem] font-semibold text-ink-3">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
