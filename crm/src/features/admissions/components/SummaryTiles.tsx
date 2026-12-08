"use client";

import { Analytics01Icon, Calendar03Icon, SparklesIcon, UserAdd01Icon } from "@hugeicons/core-free-icons";
import { Icon } from "@/components/ui/Icon";
import { Skeleton } from "@/components/ui/Skeleton";
import { useAdmissionsSummary } from "../api";

export function SummaryTiles() {
  const { data, isPending, isError } = useAdmissionsSummary();
  if (isPending) return <SummaryTilesSkeleton />;
  // Tiles are secondary info: on failure we show dashes, the table below carries the error UI.
  const tiles = [
    { label: "New enquiries today", value: data?.newToday, icon: UserAdd01Icon },
    { label: "Campus visits this week", value: data?.visitsThisWeek, icon: Calendar03Icon },
    { label: "Admitted this season", value: data?.admittedThisSeason, icon: SparklesIcon },
    { label: "Lead → admission", value: data ? `${Math.round(data.conversionRate * 100)}%` : undefined, icon: Analytics01Icon },
  ];
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {tiles.map(({ label, value, icon }) => (
        <div key={label} className="card p-5">
          <span className="grid size-9 place-items-center rounded-xl bg-forest-50 text-forest-700"><Icon icon={icon} size={19} /></span>
          <p className="mt-4 font-display text-3xl font-bold">{isError || value === undefined ? "—" : value}</p>
          <p className="text-sm font-semibold text-ink-3">{label}</p>
        </div>
      ))}
    </div>
  );
}

export function SummaryTilesSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="card p-5">
          <Skeleton className="size-9 rounded-xl" />
          <Skeleton className="mt-4 h-8 w-16" />
          <Skeleton className="mt-2 h-3 w-32" />
        </div>
      ))}
    </div>
  );
}
