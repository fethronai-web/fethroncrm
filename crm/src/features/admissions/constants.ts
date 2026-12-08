import type { Tone } from "@/components/ui/Badge";
import type { LeadSource, LeadStage } from "./types";

export const STAGE_META: Record<LeadStage, { label: string; tone: Tone }> = {
  new: { label: "New", tone: "lime" },
  contacted: { label: "Contacted", tone: "sky" },
  visit_scheduled: { label: "Visit booked", tone: "butter" },
  visited: { label: "Visited", tone: "peach" },
  offered: { label: "Offered", tone: "forest" },
  fee_paid: { label: "Fee paid", tone: "forest" },
  admitted: { label: "Admitted", tone: "lime" },
  lost: { label: "Lost", tone: "neutral" },
};

export const SOURCE_LABEL: Record<LeadSource, string> = {
  facebook: "Facebook ad",
  google: "Google ad",
  website: "Website form",
  whatsapp: "WhatsApp",
  walk_in: "Walk-in",
  phone: "Phone call",
  referral: "Referral",
};

export const GRADES = ["Nursery", "LKG", "UKG", "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 11"] as const;
