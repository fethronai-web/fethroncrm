"use client";

import { ArrowUpRight01Icon, Cancel01Icon, Menu01Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";

/** Phone & tablet navigation (< lg). Closes on route change, Escape, or a link tap. */
export function MobileMenu({ links }: { links: Array<{ href: string; label: string }> }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // biome-ignore lint/correctness/useExhaustiveDependencies: close the menu whenever the route changes
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="grid size-11 place-items-center rounded-full bg-surface text-ink shadow-[0_0_0_1px_var(--color-line)]"
      >
        <Icon icon={open ? Cancel01Icon : Menu01Icon} size={20} />
      </button>
      <div
        id="mobile-menu"
        className={cx(
          "absolute inset-x-3 top-[calc(100%+8px)] z-50 origin-top rounded-[24px] bg-surface p-3 shadow-[0_30px_60px_-30px_rgb(27_51_24/0.5),0_0_0_1px_var(--color-line)] transition-[opacity,transform] duration-200 ease-out",
          open ? "translate-y-0 scale-100 opacity-100" : "pointer-events-none -translate-y-2 scale-[0.98] opacity-0",
        )}
      >
        <nav aria-label="Mobile" className="grid">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={cx("rounded-2xl px-4 py-3.5 font-display text-lg font-semibold", pathname === l.href ? "bg-mist" : "hover:bg-mist/60")}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="mt-2 grid gap-2 border-t border-line pt-3 sm:grid-cols-2">
          <a href={`${site.crmUrl}/admissions`} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center rounded-2xl font-bold text-ink shadow-[inset_0_0_0_1px_var(--color-line)]">Sign in</a>
          <a href={`${site.crmUrl}/admissions`} target="_blank" rel="noopener noreferrer" className="flex h-12 items-center justify-center gap-2 rounded-2xl bg-forest-700 font-bold text-white">
            Start free trial <Icon icon={ArrowUpRight01Icon} size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
