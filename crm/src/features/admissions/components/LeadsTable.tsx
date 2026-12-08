"use client";

import { Search01Icon } from "@hugeicons/core-free-icons";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useDeferredValue, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/Badge";
import { Skeleton } from "@/components/ui/Skeleton";
import { EmptyState, ErrorState } from "@/components/ui/States";
import { cx } from "@/lib/cx";
import { timeAgo } from "@/lib/format";
import { useLeads, useUpdateStage } from "../api";
import { SOURCE_LABEL, STAGE_META } from "../constants";
import { LEAD_STAGES, type LeadStage } from "../types";

const FILTERS: Array<{ value: LeadStage | undefined; label: string }> = [
  { value: undefined, label: "All" },
  { value: "new", label: "New" },
  { value: "contacted", label: "Contacted" },
  { value: "visit_scheduled", label: "Visit booked" },
  { value: "admitted", label: "Admitted" },
];

export function LeadsTable() {
  // Stage lives in the URL (?stage=new) so the sidebar links, back button and shared links all work.
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const raw = params.get("stage");
  const stage = raw && (LEAD_STAGES as readonly string[]).includes(raw) ? (raw as LeadStage) : undefined;
  const setStage = (s: LeadStage | undefined) => router.replace(s ? `${pathname}?stage=${s}` : pathname, { scroll: false });
  const [search, setSearch] = useState("");
  const q = useDeferredValue(search);
  const leads = useLeads({ ...(stage && { stage }), ...(q && { q }) });
  const updateStage = useUpdateStage();

  return (
    <section className="card overflow-hidden" aria-labelledby="leads-title">
      <div className="flex flex-wrap items-center gap-3 border-b border-line p-4">
        <h2 id="leads-title" className="mr-2 text-xl font-bold">Enquiries</h2>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter by stage">
          {FILTERS.map((f) => (
            <button
              key={f.label}
              type="button"
              role="tab"
              aria-selected={stage === f.value}
              onClick={() => setStage(f.value)}
              className={cx(
                "h-8 rounded-pill px-3 text-sm font-bold transition-colors duration-150",
                stage === f.value ? "bg-forest-700 text-white" : "text-ink-2 hover:bg-mist",
              )}
            >
              {f.label}
            </button>
          ))}
        </div>
        <label className="relative ml-auto w-full sm:w-64">
          <span className="sr-only">Search enquiries</span>
          <Icon icon={Search01Icon} size={16} className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-ink-3" />
          <input className="input h-9 pl-9 text-sm" placeholder="Search name or class" value={search} onChange={(e) => setSearch(e.target.value)} />
        </label>
      </div>

      {leads.isPending ? (
        <LeadsTableSkeleton />
      ) : leads.isError ? (
        <ErrorState error={leads.error} onRetry={() => void leads.refetch()} title="Enquiries didn't load" />
      ) : leads.data.items.length === 0 ? (
        <EmptyState
          title={q || stage ? "No matching enquiries" : "No enquiries yet"}
          description={q || stage ? "Try another filter or search term." : "Leads from Facebook ads, your website and walk-ins will appear here."}
        />
      ) : (
        <div className={cx("overflow-x-auto transition-opacity duration-150", leads.isPlaceholderData && "opacity-60")}>
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="text-xs font-extrabold tracking-wide text-ink-3 uppercase">
              <tr>
                <th className="px-5 py-3">Child</th>
                <th className="px-5 py-3">Parent</th>
                <th className="px-5 py-3">Source</th>
                <th className="px-5 py-3">Stage</th>
                <th className="px-5 py-3">Counsellor</th>
                <th className="px-5 py-3 text-right">Received</th>
              </tr>
            </thead>
            <tbody>
              {leads.data.items.map((lead) => (
                <tr key={lead.id} className="border-t border-line transition-colors duration-150 hover:bg-mist/50">
                  <td className="px-5 py-3.5">
                    <p className="font-display text-[0.98rem] font-bold">{lead.childName}</p>
                    <p className="text-xs font-semibold text-ink-3">{lead.grade}</p>
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="font-semibold">{lead.parentName}</p>
                    <p className="text-xs font-semibold text-ink-3 tabular-nums">{lead.phone}</p>
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-ink-2">{SOURCE_LABEL[lead.source]}</td>
                  <td className="px-5 py-3.5">
                    <label className="relative inline-flex">
                      <span className="sr-only">Stage for {lead.childName}</span>
                      <Badge tone={STAGE_META[lead.stage].tone}>{STAGE_META[lead.stage].label}</Badge>
                      <select
                        className="absolute inset-0 cursor-pointer opacity-0"
                        value={lead.stage}
                        onChange={(e) => updateStage.mutate({ id: lead.id, stage: e.target.value as LeadStage })}
                      >
                        {LEAD_STAGES.map((s) => <option key={s} value={s}>{STAGE_META[s].label}</option>)}
                      </select>
                    </label>
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-ink-2">{lead.assignedTo ?? <span className="text-ink-3">Unassigned</span>}</td>
                  <td className="px-5 py-3.5 text-right font-semibold text-ink-3">{timeAgo(lead.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export function LeadsTableSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div aria-busy aria-label="Loading enquiries" className="divide-y divide-line">
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="grid grid-cols-[1.4fr_1.4fr_1fr_1fr_1fr_.7fr] items-center gap-6 px-5 py-4">
          <span className="grid gap-2"><Skeleton className="h-3.5 w-32" /><Skeleton className="h-2.5 w-16" /></span>
          <span className="grid gap-2"><Skeleton className="h-3.5 w-28" /><Skeleton className="h-2.5 w-20" /></span>
          <Skeleton className="h-3 w-20" />
          <Skeleton className="h-6 w-24 rounded-pill" />
          <Skeleton className="h-3 w-16" />
          <Skeleton className="ml-auto h-3 w-14" />
        </div>
      ))}
    </div>
  );
}
