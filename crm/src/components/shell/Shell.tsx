"use client";

import { Cancel01Icon, Menu01Icon, Notification01Icon, Search01Icon } from "@hugeicons/core-free-icons";
import { type ReactNode, Suspense, useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";
import { Sidebar } from "./Sidebar";

const COLLAPSE_KEY = "fethron:sidebar-collapsed";

export function Shell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => setCollapsed(localStorage.getItem(COLLAPSE_KEY) === "1"), []);
  const toggle = () =>
    setCollapsed((c) => {
      localStorage.setItem(COLLAPSE_KEY, c ? "0" : "1");
      return !c;
    });

  return (
    <div className={cx("min-h-dvh md:grid", collapsed ? "md:grid-cols-[76px_1fr]" : "md:grid-cols-[264px_1fr]")}>
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-dvh border-r border-line bg-surface md:block">
        <Suspense fallback={null}>
          <Sidebar collapsed={collapsed} onToggleCollapse={toggle} />
        </Suspense>
      </aside>

      {/* Mobile drawer */}
      <div className={cx("fixed inset-0 z-40 md:hidden", drawerOpen ? "pointer-events-auto" : "pointer-events-none")} aria-hidden={!drawerOpen}>
        <div className={cx("absolute inset-0 bg-ink/30 transition-opacity duration-200", drawerOpen ? "opacity-100" : "opacity-0")} onClick={() => setDrawerOpen(false)} />
        <aside className={cx("absolute inset-y-0 left-0 w-[280px] bg-surface shadow-pop transition-transform duration-200", drawerOpen ? "translate-x-0" : "-translate-x-full")}>
          <button type="button" onClick={() => setDrawerOpen(false)} aria-label="Close menu" className="absolute top-4 right-3 grid size-8 place-items-center rounded-lg text-ink-3 hover:bg-mist">
            <Icon icon={Cancel01Icon} size={18} />
          </button>
          <Suspense fallback={null}>
            <Sidebar collapsed={false} onToggleCollapse={() => {}} onNavigate={() => setDrawerOpen(false)} />
          </Suspense>
        </aside>
      </div>

      <div className="min-w-0">
        <header className="sticky top-0 z-10 flex h-16 items-center gap-3 border-b border-line bg-cloud/85 px-4 backdrop-blur md:px-8">
          <button type="button" onClick={() => setDrawerOpen(true)} aria-label="Open menu" className="grid size-9 place-items-center rounded-lg text-ink-2 hover:bg-mist md:hidden">
            <Icon icon={Menu01Icon} size={20} />
          </button>
          <label className="relative w-full max-w-md">
            <span className="sr-only">Search</span>
            <Icon icon={Search01Icon} size={17} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-3" />
            <input className="input h-10 pl-10" placeholder="Search students, leads, receipts…" />
          </label>
          <div className="ml-auto flex items-center gap-2">
            <span className="hidden text-sm font-bold text-ink-3 lg:inline">Sunrise Public School</span>
            <button type="button" aria-label="Notifications" className="relative grid size-9 place-items-center rounded-xl text-ink-2 hover:bg-mist">
              <Icon icon={Notification01Icon} size={19} />
              <span className="absolute top-2 right-2.5 size-1.5 rounded-full bg-berry-500" />
            </button>
          </div>
        </header>
        <main className="page-enter px-4 py-6 md:px-8 md:py-8">{children}</main>
      </div>
    </div>
  );
}
