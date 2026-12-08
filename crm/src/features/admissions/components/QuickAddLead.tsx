"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { normalizeError } from "@/lib/errors";
import { useCreateLead } from "../api";
import { GRADES } from "../constants";
import type { CreateLeadInput } from "../types";

const EMPTY: CreateLeadInput = { childName: "", parentName: "", phone: "", grade: "Nursery", source: "walk_in" };

export function QuickAddLead() {
  const [form, setForm] = useState(EMPTY);
  const create = useCreateLead();
  const fieldErrors = create.error ? normalizeError(create.error).fieldErrors : undefined;
  const set = (k: keyof CreateLeadInput) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function submit(e: FormEvent) {
    e.preventDefault();
    create.mutate(form, { onSuccess: () => setForm(EMPTY) });
  }

  return (
    <form onSubmit={submit} className="card grid gap-4 p-5 md:grid-cols-[1fr_1fr_1fr_160px_auto] md:items-end" noValidate>
      <Field label="Child's name" value={form.childName} onChange={set("childName")} error={fieldErrors?.childName} placeholder="e.g. Aarav Sharma" />
      <Field label="Parent's name" value={form.parentName} onChange={set("parentName")} error={fieldErrors?.parentName} placeholder="e.g. Rakesh Sharma" />
      <Field label="Mobile" inputMode="numeric" value={form.phone} onChange={set("phone")} error={fieldErrors?.phone} placeholder="10-digit number" />
      <div className="field">
        <label htmlFor="grade" className="field-label">Class</label>
        <select id="grade" className="input" value={form.grade} onChange={set("grade")}>
          {GRADES.map((g) => <option key={g}>{g}</option>)}
        </select>
      </div>
      <Button type="submit" loading={create.isPending}>Add lead</Button>
    </form>
  );
}
