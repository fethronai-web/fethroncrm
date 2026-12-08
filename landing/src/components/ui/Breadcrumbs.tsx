import Link from "next/link";

export function Breadcrumbs({ items, align = "center" }: { items: Array<{ label: string; href?: string }>; align?: "center" | "start" }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm font-semibold text-ink-3">
      <ol className={`flex flex-wrap items-center gap-1.5 ${align === "center" ? "justify-center" : "justify-start"}`}>
        {items.map((it, i) => (
          <li key={it.label} className="flex items-center gap-1.5">
            {i > 0 && <span aria-hidden>/</span>}
            {it.href ? <Link href={it.href} className="hover:text-ink">{it.label}</Link> : <span className="text-ink-2" aria-current="page">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
