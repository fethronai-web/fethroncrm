"use client";

import { Suspense } from "react";
import { Skeleton } from "@/components/ui/Skeleton";
import { LeadsTable, LeadsTableSkeleton } from "./LeadsTable";
import { QuickAddLead } from "./QuickAddLead";
import { SummaryTiles, SummaryTilesSkeleton } from "./SummaryTiles";

export function AdmissionsScreen() {
  return (
    <div className="grid gap-6">
      <header>
        <h1 className="text-3xl font-bold">Admissions</h1>
        <p className="font-semibold text-ink-3">Every enquiry, from first click to first fee.</p>
      </header>
      <SummaryTiles />
      <QuickAddLead />
      {/* LeadsTable reads ?stage from the URL → needs a Suspense boundary for static rendering */}
      <Suspense fallback={<div className="card"><LeadsTableSkeleton /></div>}>
        <LeadsTable />
      </Suspense>
    </div>
  );
}

/** Route-level skeleton: same layout as the screen, so nothing jumps. */
export function AdmissionsScreenSkeleton() {
  return (
    <div className="grid gap-6">
      <header className="grid gap-2">
        <Skeleton className="h-8 w-44" />
        <Skeleton className="h-3.5 w-72" />
      </header>
      <SummaryTilesSkeleton />
      <div className="card h-[92px]" />
      <div className="card"><LeadsTableSkeleton /></div>
    </div>
  );
}
