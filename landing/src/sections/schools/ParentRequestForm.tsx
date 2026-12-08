"use client";

import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Select } from "@/components/ui/Select";
import { BOARDS, BUDGETS, CLASSES, type School, UP_CITIES } from "@/content/schools";
import { cx } from "@/lib/cx";
import { leadStore } from "./leadStore";

type Field = "parentName" | "phone" | "className" | "city" | "board" | "budget" | "consent" | "form";
type Errors = Partial<Record<Field, string>>;
interface Matched { slug: string; name: string; area: string; city: string }

const input = "h-11 w-full rounded-[14px] border-0 bg-cloud px-4 font-semibold text-ink outline-none shadow-[inset_0_0_0_1px_var(--color-line)] focus:shadow-[inset_0_0_0_2px_var(--color-forest-600)] aria-[invalid=true]:shadow-[inset_0_0_0_2px_var(--color-berry-500)]";
const err = (m?: string) => m && <span className="text-sm font-bold text-berry-800">{m}</span>;

/**
 * Parent's requirement: class, city, board, budget, transport + name and mobile. Sent to the
 * matching partner schools (or one school, on its page) as a "From Fethron" lead in their CRM.
 */
export function ParentRequestForm({ school, idPrefix = "pr", onBooked }: { school?: School; idPrefix?: string; onBooked?: () => void }) {
  const [errors, setErrors] = useState<Errors>({});
  const [sending, setSending] = useState(false);
  const [board, setBoard] = useState("Any board");
  const [transport, setTransport] = useState(false);
  const [done, setDone] = useState<Matched[] | null>(null);
  const id = (n: string) => `${idPrefix}-${n}`;

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const f = new FormData(e.currentTarget);
    const budgetLabel = String(f.get("budget") ?? "");
    const payload = {
      parentName: f.get("parentName"), phone: f.get("phone"), className: f.get("className"),
      city: school ? school.city : f.get("city"), area: f.get("area"),
      board: school ? undefined : board, budget: BUDGETS.find((b) => b.label === budgetLabel)?.key,
      transport, slug: school?.slug, consent: f.get("consent") === "on", website: f.get("website"),
    };
    setSending(true);
    setErrors({});
    try {
      const res = await fetch("/api/school-lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload) });
      const json = (await res.json().catch(() => ({}))) as { errors?: Errors; schools?: Matched[]; matched?: number };
      if (!res.ok) { setErrors(json.errors ?? { form: "Something went wrong. Please try again." }); return; }
      const schools = json.schools ?? [];
      setDone(schools);
      leadStore.book({ at: new Date().toISOString(), className: String(payload.className ?? ""), city: String(payload.city ?? ""), matched: schools.length });
      onBooked?.();
    } catch {
      setErrors({ form: "You seem to be offline. Please check your connection and try again." });
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <div role="status" className="grid justify-items-center gap-3 py-6 text-center">
        <span className="grid size-14 place-items-center rounded-2xl bg-forest-700 text-white"><Icon icon={CheckmarkCircle02Icon} size={26} /></span>
        <h3 className="text-2xl">Request sent</h3>
        <p className="max-w-sm font-semibold text-ink-3">
          {done.length === 0
            ? "No partner school matches this yet. We've saved your request and will call you when one does."
            : done.length === 1 ? `${done[0]?.name} will call you, usually within one working day.` : `${done.length} schools that fit will call you, usually within one working day.`}
        </p>
        {done.length > 1 && (
          <ul className="grid w-full max-w-sm gap-1.5 text-left">
            {done.slice(0, 5).map((s) => (
              <li key={s.slug}><Link href={`/schools/${s.slug}`} className="flex justify-between gap-3 rounded-xl bg-cloud px-4 py-2.5 text-sm font-bold hover:bg-mist">{s.name}<span className="font-semibold text-ink-3">{s.area}</span></Link></li>
            ))}
          </ul>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="relative grid gap-3.5">
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:gap-3.5">
        <div className="grid min-w-0 gap-1.5">
          <Select compact name="className" label="Admission for class" placeholder="Pick a class" options={school ? CLASSES.slice(school.classes[0], school.classes[1] + 1) : CLASSES} />
          {err(errors.className)}
        </div>
        {school ? (
          <label className="grid gap-1.5" htmlFor={id("area")}>
            <span className="text-sm font-bold text-ink-2">Your area (optional)</span>
            <input id={id("area")} name="area" maxLength={60} className={input} placeholder={`e.g. near ${school.area}`} />
          </label>
        ) : (
          <div className="grid min-w-0 gap-1.5">
            <Select compact name="city" label="City (UP)" placeholder="Pick your city" options={UP_CITIES} />
            {err(errors.city)}
          </div>
        )}
      </div>

      {!school && (
        <fieldset className="flex min-w-0 flex-wrap items-center gap-1.5 sm:gap-2">
          <legend className="float-left mr-1 text-sm font-bold text-ink-2">Board</legend>
          {["Any board", ...BOARDS].map((b) => (
            <button key={b} type="button" aria-pressed={board === b} onClick={() => setBoard(b)}
              className={cx("h-9 rounded-pill px-3 text-sm font-bold transition-colors sm:px-3.5", board === b ? "bg-forest-700 text-white" : "bg-cloud text-ink-2 shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-mist")}>{b}</button>
          ))}
        </fieldset>
      )}

      {/* Budget and school bus share a row: same questions, less scrolling. */}
      <div className={cx("grid items-end gap-3.5", !school && "sm:grid-cols-[minmax(0,1fr)_auto]")}>
        {!school && <Select compact name="budget" label="Yearly fee budget (optional)" placeholder="Any budget" options={BUDGETS.map((b) => b.label)} />}
        <button type="button" aria-pressed={transport} onClick={() => setTransport((t) => !t)}
          className={cx("flex h-11 w-fit items-center gap-2 rounded-[14px] px-4 text-sm font-bold whitespace-nowrap transition-colors", transport ? "bg-forest-700 text-white" : "bg-cloud text-ink-2 shadow-[inset_0_0_0_1px_var(--color-line)] hover:bg-mist")}>
          {transport ? "✓ Needs school bus" : "Needs school bus?"}
        </button>
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <label className="grid gap-1.5" htmlFor={id("name")}>
          <span className="text-sm font-bold text-ink-2">Parent's name</span>
          <input id={id("name")} name="parentName" maxLength={80} autoComplete="name" className={input} aria-invalid={!!errors.parentName} />
          {err(errors.parentName)}
        </label>
        <label className="grid gap-1.5" htmlFor={id("phone")}>
          <span className="text-sm font-bold text-ink-2">Mobile number</span>
          <span className="relative">
            <span className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 font-bold text-ink-3">+91</span>
            <input id={id("phone")} name="phone" type="tel" inputMode="numeric" maxLength={14} autoComplete="tel-national" placeholder="98765 43210" className={cx(input, "pl-14")} aria-invalid={!!errors.phone} />
          </span>
          {err(errors.phone)}
        </label>
      </div>

      <label className="flex items-start gap-3 text-sm font-semibold text-ink-2">
        <input type="checkbox" name="consent" className="mt-0.5 size-4 shrink-0 accent-[var(--color-forest-700)]" aria-invalid={!!errors.consent} />
        <span>I agree that Fethron shares these details with {school ? school.name : "the schools that match"}, who may call or WhatsApp me about admission. <a href="/privacy" className="underline underline-offset-2">Privacy notice</a>.</span>
      </label>
      {err(errors.consent)}
      {errors.form && <p role="alert" className="rounded-xl bg-berry-100 px-4 py-3 text-sm font-bold text-berry-800">{errors.form}</p>}
      <button type="submit" disabled={sending} className="btn btn-primary w-full justify-center pr-6 disabled:opacity-70">
        {sending ? "Sending…" : school ? "Request a call from this school" : "Find matching schools"}
      </button>
      <p className="-mt-1 text-center text-xs font-semibold text-ink-3">Free for parents. No spam: only the schools you match can contact you.</p>
    </form>
  );
}
