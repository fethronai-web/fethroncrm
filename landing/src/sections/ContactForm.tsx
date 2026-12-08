"use client";

import { CheckmarkCircle02Icon } from "@hugeicons/core-free-icons";
import { type FormEvent, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Select } from "@/components/ui/Select";
import { cx } from "@/lib/cx";

const STUDENT_RANGES = ["Under 400", "400 – 1,500", "Over 1,500", "Multiple branches"] as const;

type Errors = Partial<Record<"name" | "school" | "phone" | "consent" | "form", string>>;

const input = "h-12 w-full rounded-[14px] border-0 bg-cloud px-4 font-semibold text-ink outline-none shadow-[inset_0_0_0_1px_var(--color-line)] focus:shadow-[inset_0_0_0_2px_var(--color-forest-600)] aria-[invalid=true]:shadow-[inset_0_0_0_2px_var(--color-berry-500)]";

function Field({ label, name, error, children }: { label: string; name: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-1.5" htmlFor={name}>
      <span className="text-sm font-bold text-ink-2">{label}</span>
      {children}
      {error && <span className="text-sm font-bold text-berry-800">{error}</span>}
    </label>
  );
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setStatus("sending");
    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, consent: data.consent === "on" }),
      });
      const json = (await res.json().catch(() => ({}))) as { errors?: Errors };
      if (!res.ok) {
        setErrors(json.errors ?? { form: "Something went wrong. Please try again, or message us on WhatsApp." });
        setStatus("idle");
        return;
      }
      setStatus("sent");
    } catch {
      setErrors({ form: "You seem to be offline. Please check your connection and try again." });
      setStatus("idle");
    }
  }

  if (status === "sent") {
    return (
      <div className="grid justify-items-center gap-3 py-12 text-center" role="status">
        <span className="grid size-14 place-items-center rounded-2xl bg-forest-50 text-forest-700"><Icon icon={CheckmarkCircle02Icon} size={26} /></span>
        <h3 className="text-2xl">Thank you, we'll be in touch</h3>
        <p className="max-w-sm font-semibold text-ink-3">We usually reply within one working day, on WhatsApp or a call.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="grid gap-4">
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Leave this empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Your name" name="name" error={errors.name}><input id="name" name="name" className={input} aria-invalid={!!errors.name} autoComplete="name" /></Field>
        <Field label="Mobile number" name="phone" error={errors.phone}><input id="phone" name="phone" inputMode="numeric" className={input} aria-invalid={!!errors.phone} autoComplete="tel" placeholder="10-digit number" /></Field>
        <Field label="School name" name="school" error={errors.school}><input id="school" name="school" className={input} aria-invalid={!!errors.school} /></Field>
        <Field label="City" name="city"><input id="city" name="city" className={input} autoComplete="address-level2" /></Field>
      </div>
      <Select name="students" label="Number of students" placeholder="Select a range" options={STUDENT_RANGES} />
      <Field label="How can we help? (optional)" name="message">
        <textarea id="message" name="message" rows={4} className={cx(input, "h-auto py-3")} />
      </Field>
      <label className="flex items-start gap-3 text-sm font-semibold text-ink-2">
        <input type="checkbox" name="consent" className="mt-0.5 size-4 accent-[var(--color-forest-700)]" aria-invalid={!!errors.consent} />
        <span>I agree to be contacted by Fethron about Fethron CRM. See our <a href="/privacy" className="underline underline-offset-2">privacy notice</a>.</span>
      </label>
      {errors.consent && <span className="-mt-2 text-sm font-bold text-berry-800">{errors.consent}</span>}
      {errors.form && <p role="alert" className="rounded-xl bg-berry-100 px-4 py-3 text-sm font-bold text-berry-800">{errors.form}</p>}
      <button type="submit" disabled={status === "sending"} className="btn btn-primary mt-2 w-full justify-center pr-6 disabled:opacity-70">
        {status === "sending" ? "Sending…" : "Request a demo"}
      </button>
    </form>
  );
}
