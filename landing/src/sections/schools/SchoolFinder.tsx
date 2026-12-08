"use client";

import { Bus03Icon, LanguageSkillIcon, Location01Icon, Mortarboard02Icon, RupeeIcon, Search01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Select } from "@/components/ui/Select";
import { BOARDS, BUDGETS, CITIES, CLASSES, SAMPLE_LISTINGS, SCHOOLS, type School, classRange, fitsBudget, teachesClass } from "@/content/schools";
import { cx } from "@/lib/cx";
import { formatINR } from "@/lib/format";
import { leadStore, useBooked } from "./leadStore";
import { ParentRequestForm } from "./ParentRequestForm";
import { RequestPopup } from "./RequestPopup";
import { SchoolArt } from "./SchoolArt";

const ALL_CITIES = "All cities";
const ANY_CLASS = "Any class";
const ANY_BUDGET = "Any budget";

export function SchoolCard({ s }: { s: School }) {
  return (
    <Link href={`/schools/${s.slug}`} className="group flex w-full min-w-0 flex-col overflow-hidden rounded-[26px] bg-surface shadow-[0_0_0_1px_var(--color-line),0_24px_48px_-36px_rgb(27_51_24/0.45)] transition-transform duration-200 hover:-translate-y-1">
      <div className="relative">
        <SchoolArt accent={s.accent} />
        <span className="absolute top-3 left-3 rounded-pill bg-surface/90 px-2.5 py-1 text-xs font-extrabold text-ink">{s.board}</span>
        <span className={cx("absolute top-3 right-3 rounded-pill px-2.5 py-1 text-xs font-extrabold", s.admissionsOpen ? "bg-forest-700 text-white" : "bg-surface/90 text-ink-3")}>{s.admissionsOpen ? "Admissions open" : "Admissions closed"}</span>
      </div>
      <div className="flex flex-1 flex-col gap-3.5 p-5 md:p-6">
        <div>
          <h3 className="text-xl leading-tight group-hover:text-forest-700">{s.name}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm font-semibold text-ink-3"><Icon icon={Location01Icon} size={15} className="shrink-0" />{s.area}, {s.city}</p>
        </div>
        <ul className="grid gap-2 text-sm font-semibold text-ink-2 [&>li]:flex [&>li]:items-start [&>li]:gap-2.5 [&_svg]:mt-px [&_svg]:shrink-0 [&_svg]:text-forest-700">
          <li><Icon icon={Mortarboard02Icon} size={16} />{classRange(s)}</li>
          <li><Icon icon={LanguageSkillIcon} size={16} /><span>{s.medium} medium · <span className="whitespace-nowrap">{s.type}</span></span></li>
          <li><Icon icon={RupeeIcon} size={16} />{formatINR(s.fee[0])} – {formatINR(s.fee[1])} a year</li>
          {s.facilities.includes("School bus") && <li><Icon icon={Bus03Icon} size={16} />School bus available</li>}
        </ul>
        <span className="mt-auto pt-1 text-sm font-extrabold text-forest-700">See details →</span>
      </div>
    </Link>
  );
}

/** The always-visible request panel: the form, or "request sent" with a way to send another. */
function RequestPanel() {
  const booked = useBooked();
  return (
    <div id="request" className="scroll-mt-24 rounded-[28px] bg-surface p-6 shadow-[0_0_0_1px_var(--color-line),0_30px_60px_-40px_rgb(27_51_24/0.45)] md:p-8">
      {booked ? (
        <div className="grid gap-3">
          <p className="eyebrow">Request sent</p>
          <h2 className="text-2xl md:text-3xl">Schools will call you soon</h2>
          <p className="font-semibold text-ink-3">For {booked.className} in {booked.city}. {booked.matched ? `${booked.matched} ${booked.matched === 1 ? "school matches" : "schools match"}.` : "We'll call you when a school matches."} Browse the list below meanwhile.</p>
          <button type="button" onClick={() => leadStore.reset()} className="w-fit text-sm font-bold text-forest-700 underline underline-offset-2">Send a request for another child</button>
        </div>
      ) : (
        <>
          <h2 className="text-2xl md:text-3xl">Tell us what you need</h2>
          <p className="mt-2 mb-6 font-semibold text-ink-3">One form. The schools that fit call you back, usually within a working day.</p>
          <ParentRequestForm idPrefix="page" />
        </>
      )}
    </div>
  );
}

export function SchoolFinder() {
  const [q, setQ] = useState("");
  const [city, setCity] = useState(ALL_CITIES);
  const [cls, setCls] = useState(ANY_CLASS);
  const [board, setBoard] = useState("Any board");
  const [budget, setBudget] = useState(ANY_BUDGET);
  const [bus, setBus] = useState(false);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const budgetKey = BUDGETS.find((b) => b.label === budget)?.key ?? "";
    return SCHOOLS.filter((s) =>
      (!term || `${s.name} ${s.area} ${s.city}`.toLowerCase().includes(term)) &&
      (city === ALL_CITIES || s.city === city) &&
      (cls === ANY_CLASS || teachesClass(s, cls)) &&
      (board === "Any board" || s.board === board) &&
      fitsBudget(s, budgetKey) &&
      (!bus || s.facilities.includes("School bus")),
    ).sort((a, b) => Number(b.admissionsOpen) - Number(a.admissionsOpen));
  }, [q, city, cls, board, budget, bus]);

  const reset = () => { setQ(""); setCity(ALL_CITIES); setCls(ANY_CLASS); setBoard("Any board"); setBudget(ANY_BUDGET); setBus(false); };
  const chip = (on: boolean) => cx("h-10 shrink-0 rounded-pill px-4 text-sm font-bold transition-colors", on ? "bg-forest-700 text-white" : "bg-surface text-ink-2 shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-mist");

  return (
    <>
      <section className="container-x grid grid-cols-[minmax(0,1fr)] gap-6 pt-8 pb-4 md:gap-8 md:pt-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
        <RequestPanel />
        <aside className="grid content-start gap-3 lg:sticky lg:top-24 lg:gap-4">
          {[
            ["1", "Tell us the class, city and budget", "Takes under a minute. No sign-up."],
            ["2", "Matching schools call you", "Only schools that fit your request get your number."],
            ["3", "Visit and decide", "Book a campus visit straight with the school."],
          ].map(([n, t, d]) => (
            <div key={n} className="tile flex items-center gap-4 p-4 md:p-5">
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-forest-700 font-display font-semibold text-white md:size-10 md:text-lg">{n}</span>
              <span className="min-w-0"><span className="block font-display font-semibold md:text-lg">{t}</span><span className="block text-sm font-semibold text-ink-3">{d}</span></span>
            </div>
          ))}
        </aside>
      </section>

      <section id="schools" className="container-x scroll-mt-24 pt-12 pb-20 md:pt-16 md:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-3xl md:text-4xl">Schools on Fethron</h2>
            <p className="mt-1 font-semibold text-ink-3">{list.length} {list.length === 1 ? "school" : "schools"}{city !== ALL_CITIES ? ` in ${city}` : ""}</p>
          </div>
          <label className="relative w-full sm:w-72">
            <span className="sr-only">Search schools</span>
            <Icon icon={Search01Icon} size={17} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-3" />
            <input value={q} onChange={(e) => setQ(e.target.value)} maxLength={60} placeholder="Search name or area" className="h-11 w-full rounded-pill border-0 bg-surface pr-4 pl-11 font-semibold outline-none shadow-[inset_0_0_0_1px_var(--color-line)] focus:shadow-[inset_0_0_0_2px_var(--color-forest-600)]" />
          </label>
        </div>

        {SAMPLE_LISTINGS && <p className="mt-4 rounded-2xl bg-butter-100 px-4 py-3 text-sm font-bold text-butter-800">Sample listings: partner schools appear here as they join Fethron.</p>}

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <Select name="f-city" label="City" options={[ALL_CITIES, ...CITIES]} defaultValue={ALL_CITIES} onChange={setCity} />
          <Select name="f-class" label="Class" options={[ANY_CLASS, ...CLASSES]} defaultValue={ANY_CLASS} onChange={setCls} />
          <Select name="f-budget" label="Yearly fee" options={[ANY_BUDGET, ...BUDGETS.map((b) => b.label)]} defaultValue={ANY_BUDGET} onChange={setBudget} className="col-span-2 sm:col-span-1" />
        </div>
        <div className="no-scrollbar -mx-5 mt-3 flex gap-2 overflow-x-auto px-5 md:mx-0 md:px-0">
          {["Any board", ...BOARDS].map((b) => <button key={b} type="button" aria-pressed={board === b} onClick={() => setBoard(b)} className={chip(board === b)}>{b}</button>)}
          <button type="button" aria-pressed={bus} onClick={() => setBus((v) => !v)} className={chip(bus)}>School bus</button>
        </div>

        {list.length === 0 ? (
          <div className="mt-8 grid justify-items-center gap-3 rounded-[28px] bg-surface px-6 py-14 text-center shadow-[0_0_0_1px_var(--color-line)]">
            <h3 className="text-2xl">No school matches these filters</h3>
            <p className="max-w-md font-semibold text-ink-3">Send us your request anyway: we'll call you when a school that fits joins.</p>
            <div className="flex flex-wrap justify-center gap-2">
              <button type="button" onClick={reset} className="btn btn-secondary">Clear filters</button>
              <a href="#request" className="btn btn-primary pr-6">Send my request</a>
            </div>
          </div>
        ) : (
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {list.map((s) => <li key={s.slug} className="flex"><SchoolCard s={s} /></li>)}
          </ul>
        )}
      </section>
      <RequestPopup />
    </>
  );
}
