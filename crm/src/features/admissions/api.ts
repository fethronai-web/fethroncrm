"use client";

import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { notify } from "@/components/ui/notify";
import { api } from "@/lib/api";
import { normalizeError } from "@/lib/errors";
import "./messages";
import type { CreateLeadInput, Lead, LeadList, LeadListQuery, LeadStage } from "./types";

export interface AdmissionsSummary {
  newToday: number;
  visitsThisWeek: number;
  admittedThisSeason: number;
  conversionRate: number; // 0..1
}

export const admissionsKeys = {
  all: ["admissions"] as const,
  leads: (q: LeadListQuery) => [...admissionsKeys.all, "leads", q] as const,
  summary: () => [...admissionsKeys.all, "summary"] as const,
};

export function useLeads(query: LeadListQuery) {
  return useQuery({
    queryKey: admissionsKeys.leads(query),
    queryFn: ({ signal }) => api.get<LeadList>("/v1/admissions/leads", { query: { ...query }, signal }),
    placeholderData: keepPreviousData, // filters switch without flashing a skeleton
  });
}

export function useAdmissionsSummary() {
  return useQuery({
    queryKey: admissionsKeys.summary(),
    queryFn: ({ signal }) => api.get<AdmissionsSummary>("/v1/admissions/summary", { signal }),
  });
}

export function useCreateLead() {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: ["admissions", "create"],
    mutationFn: (input: CreateLeadInput) => api.post<Lead>("/v1/admissions/leads", input),
    onSuccess: (lead) => {
      void qc.invalidateQueries({ queryKey: admissionsKeys.all });
      notify.success("Lead added", { description: `${lead.childName} · ${lead.grade}` });
    },
    // Validation errors are shown next to the fields by the form; everything else is a toast.
    onError: (error) => {
      if (normalizeError(error).code !== "validation.invalid") notify.error(error, { title: "Couldn't add lead" });
    },
  });
}

/** Optimistic: the badge changes instantly; rolls back with a toast if the API refuses. */
export function useUpdateStage() {
  const qc = useQueryClient();
  return useMutation({
    mutationKey: ["admissions", "stage"],
    mutationFn: ({ id, stage }: { id: string; stage: LeadStage }) =>
      api.patch<Lead>(`/v1/admissions/leads/${id}`, { stage }),
    onMutate: async ({ id, stage }) => {
      await qc.cancelQueries({ queryKey: admissionsKeys.all });
      const snapshot = qc.getQueriesData<LeadList>({ queryKey: [...admissionsKeys.all, "leads"] });
      for (const [key, data] of snapshot) {
        if (data) qc.setQueryData<LeadList>(key, { ...data, items: data.items.map((l) => (l.id === id ? { ...l, stage } : l)) });
      }
      return { snapshot };
    },
    onError: (error, _vars, ctx) => {
      for (const [key, data] of ctx?.snapshot ?? []) qc.setQueryData(key, data);
      notify.error(error, { title: "Stage not updated" });
    },
    onSettled: () => void qc.invalidateQueries({ queryKey: admissionsKeys.all }),
  });
}
