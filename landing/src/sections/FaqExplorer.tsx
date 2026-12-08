"use client";

import { Search01Icon } from "@hugeicons/core-free-icons";
import { useMemo, useState } from "react";
import { FAQ_CATEGORIES } from "@/content/faq";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { FaqList } from "./Faq";

/** Two-column help center: sticky search + categories on the left, answers on the right. */
export function FaqExplorer() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string>("all");
  const query = q.trim().toLowerCase();

  const groups = useMemo(
    () =>
      FAQ_CATEGORIES.filter((c) => cat === "all" || c.id === cat)
        .map((c) => ({ ...c, items: c.items.filter((i) => !query || `${i.q} ${i.a}`.toLowerCase().includes(query)) }))
        .filter((c) => c.items.length > 0),
    [cat, query],
  );
  const total = FAQ_CATEGORIES.reduce((n, c) => n + c.items.length, 0);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-16">
      <aside className="min-w-0 lg:sticky lg:top-28 lg:self-start">
        <label className="relative block">
          <span className="sr-only">Search questions</span>
          <Icon icon={Search01Icon} size={18} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-ink-3" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search questions"
            className="h-12 w-full rounded-pill border-0 bg-surface pr-4 pl-11 font-semibold text-ink shadow-[0_0_0_1px_var(--color-line)] outline-none focus:shadow-[0_0_0_2px_var(--color-forest-600)]"
          />
        </label>
        <nav aria-label="FAQ categories" className="no-scrollbar -mx-5 mt-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:px-0 lg:grid lg:gap-1 lg:overflow-visible">
          {[{ id: "all", label: "All questions", count: total }, ...FAQ_CATEGORIES.map((c) => ({ id: c.id, label: c.label, count: c.items.length }))].map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={cat === c.id}
              onClick={() => setCat(c.id)}
              className={cx(
                "flex shrink-0 items-center justify-between gap-3 rounded-2xl px-4 py-2.5 text-left text-[0.95rem] font-bold transition-colors duration-200",
                cat === c.id ? "bg-forest-700 text-white" : "bg-surface text-ink-2 shadow-[0_0_0_1px_var(--color-line)] hover:bg-mist lg:bg-transparent lg:shadow-none",
              )}
            >
              {c.label}
              <span className={cx("rounded-pill px-2 text-xs", cat === c.id ? "bg-white/20" : "bg-mist")}>{c.count}</span>
            </button>
          ))}
        </nav>
      </aside>

      <div className="grid gap-12">
        {groups.length === 0 ? (
          <div className="rounded-[24px] bg-surface px-6 py-14 text-center shadow-[0_0_0_1px_var(--color-line)]">
            <p className="font-display text-xl font-semibold">No matching questions</p>
            <p className="mt-2 font-semibold text-ink-3">Try another word, or ask us directly on the contact page.</p>
          </div>
        ) : (
          groups.map((g) => (
            <section key={g.id} aria-labelledby={`faq-${g.id}`}>
              <h2 id={`faq-${g.id}`} className="flex items-center gap-3 text-2xl">
                <span className="h-6 w-1 rounded-pill bg-lime-400" aria-hidden /> {g.label}
              </h2>
              <div className="mt-2"><FaqList items={g.items} /></div>
            </section>
          ))
        )}
      </div>
    </div>
  );
}
