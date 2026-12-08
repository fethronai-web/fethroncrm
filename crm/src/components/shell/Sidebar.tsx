"use client";

import { ArrowDown01Icon, ArrowLeftDoubleIcon, HelpCircleIcon, Settings02Icon, UnfoldMoreIcon } from "@hugeicons/core-free-icons";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { BrandMark } from "@/components/brand/BrandMark";
import { Logo } from "@/components/brand/Logo";
import { Icon } from "@/components/ui/Icon";
import { TreeBranch } from "@/components/ui/TreeBranch";
import { useLeads } from "@/features/admissions/api";
import { cx } from "@/lib/cx";
import { type CountKey, NAV, type NavItem, type NavLeaf } from "./nav";

const TILE: Record<NonNullable<NavItem["tile"]>, string> = {
  forest: "bg-forest-700 text-white",
  sky: "bg-sky-700 text-white",
  peach: "bg-peach-800 text-white",
  ink: "bg-ink text-white",
  butter: "bg-butter-400 text-forest-900",
};

function useIsActive() {
  const pathname = usePathname();
  const params = useSearchParams();
  return (href: string) => {
    const [path, query] = href.split("?");
    if (query) return pathname === path && params.toString() === query;
    return pathname === path && !params.get("stage");
  };
}

function useCounts(): Partial<Record<CountKey, number>> {
  const { data } = useLeads({}); // shares the cache with the admissions table
  return useMemo(() => {
    if (!data) return {};
    const by = (s: string) => data.items.filter((l) => l.stage === s).length;
    return { new: by("new"), followUp: by("contacted"), visits: by("visit_scheduled") };
  }, [data]);
}

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  onNavigate?: () => void;
}

export function Sidebar({ collapsed, onToggleCollapse, onNavigate }: SidebarProps) {
  const isActive = useIsActive();
  const counts = useCounts();
  const [closed, setClosed] = useState<Record<string, boolean>>({});

  const row = cx("flex h-10 items-center gap-3 rounded-xl text-[0.93rem] font-semibold transition-colors duration-150", collapsed ? "justify-center px-0" : "px-3");

  const renderItem = (item: NavItem) => {
    const active = isActive(item.href);
    return (
      <li key={item.href}>
        <Link
          href={item.href}
          onClick={onNavigate}
          title={collapsed ? item.label : undefined}
          aria-current={active ? "page" : undefined}
          className={cx(row, active ? "bg-mist text-ink" : "text-ink-2 hover:bg-mist/60 hover:text-ink")}
        >
          {item.tile ? (
            <span className={cx("grid size-7 shrink-0 place-items-center rounded-lg", TILE[item.tile])}>
              {item.icon && <Icon icon={item.icon} size={16} strokeWidth={2} />}
            </span>
          ) : (
            item.icon && <Icon icon={item.icon} size={20} className="shrink-0" />
          )}
          {!collapsed && <span className="truncate">{item.label}</span>}
          {item.alert && <span className={cx("size-2 shrink-0 rounded-full bg-berry-500", collapsed ? "absolute ml-6 -mt-6" : "ml-auto")} aria-label="Needs attention" />}
        </Link>
        {!collapsed && item.children && (
          <ul className="tree mt-0.5 ml-[21px] grid">
            {item.children.map((c, i) => renderLeaf(c, i))}
          </ul>
        )}
      </li>
    );
  };

  const renderLeaf = (leaf: NavLeaf, index: number) => {
    const active = isActive(leaf.href);
    const count = leaf.count ? counts[leaf.count] : undefined;
    return (
      <li key={leaf.href} data-active={active || undefined} style={{ "--i": index } as React.CSSProperties}>
        <TreeBranch />
        <Link
          href={leaf.href}
          onClick={onNavigate}
          aria-current={active ? "page" : undefined}
          className={cx("flex h-9 items-center gap-3 rounded-xl px-3 text-[0.9rem] font-semibold transition-colors duration-150", active ? "bg-mist text-ink" : "text-ink-2 hover:bg-mist/60 hover:text-ink")}
        >
          <span className="truncate">{leaf.label}</span>
          {count !== undefined && <span className="ml-auto text-xs font-bold text-ink-3 tabular-nums">{count}</span>}
        </Link>
      </li>
    );
  };

  return (
    <div className="flex h-full flex-col">
      <div className={cx("flex h-16 shrink-0 items-center", collapsed ? "justify-center" : "justify-between px-4")}>
        <Link href="/admissions" aria-label="Fethron CRM home" onClick={onNavigate}>
          {collapsed ? <BrandMark size={26} /> : <Logo size={21} />}
        </Link>
        {!collapsed && (
          <button type="button" onClick={onToggleCollapse} aria-label="Collapse sidebar" className="hidden size-8 place-items-center rounded-lg border border-line text-ink-3 transition-colors hover:bg-mist hover:text-ink md:grid">
            <Icon icon={ArrowLeftDoubleIcon} size={16} />
          </button>
        )}
      </div>
      {collapsed && (
        <button type="button" onClick={onToggleCollapse} aria-label="Expand sidebar" className="mx-auto mb-2 grid size-8 place-items-center rounded-lg border border-line text-ink-3 hover:bg-mist">
          <Icon icon={ArrowLeftDoubleIcon} size={16} className="rotate-180" />
        </button>
      )}

      <nav aria-label="Main" className="min-h-0 flex-1 overflow-y-auto px-3 pb-4">
        {NAV.map((group) => {
          const isClosed = closed[group.id];
          return (
            <div key={group.id} className={cx(group.label && "mt-5")}>
              {group.label && !collapsed && (
                <button
                  type="button"
                  onClick={() => setClosed((c) => ({ ...c, [group.id]: !c[group.id] }))}
                  aria-expanded={!isClosed}
                  className="mb-1 flex items-center gap-1.5 px-3 text-[0.85rem] font-semibold text-ink-3 hover:text-ink-2"
                >
                  {group.label}
                  <Icon icon={ArrowDown01Icon} size={14} className={cx("transition-transform duration-150", isClosed && "-rotate-90")} />
                </button>
              )}
              {group.label && collapsed && <div className="mx-auto my-2 h-px w-6 bg-line" />}
              {!(isClosed && !collapsed) && <ul className="grid gap-0.5">{group.items.map(renderItem)}</ul>}
            </div>
          );
        })}
      </nav>

      <div className="shrink-0 border-t border-line px-3 pt-3 pb-4">
        <ul className="grid gap-0.5">
          {renderItem({ label: "Help Center", href: "/help", icon: HelpCircleIcon })}
          {renderItem({ label: "Settings", href: "/settings", icon: Settings02Icon })}
        </ul>
        <button
          type="button"
          className={cx("mt-3 flex w-full items-center gap-3 rounded-2xl border border-line bg-surface p-2 text-left shadow-[0_6px_16px_-12px_rgb(46_84_40/0.5)] transition-colors hover:bg-mist/40", collapsed && "justify-center border-0 bg-transparent p-0 shadow-none")}
          aria-label="Account: Anjali Kapoor"
        >
          <Image src="/avatars/admin.jpg" alt="" width={36} height={36} className="size-9 shrink-0 rounded-xl object-cover" />
          {!collapsed && (
            <>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold">Anjali Kapoor</span>
                <span className="block truncate text-xs font-semibold text-ink-3">admin@sunrise.school</span>
              </span>
              <Icon icon={UnfoldMoreIcon} size={16} className="shrink-0 text-ink-3" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
