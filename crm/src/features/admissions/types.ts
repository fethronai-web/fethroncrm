/**
 * Admissions API contract (types). Hand-written for the mock phase; later generated
 * from the Rust OpenAPI spec (utoipa) so the frontend and backend can't drift.
 */
export const LEAD_SOURCES = ["facebook", "google", "website", "whatsapp", "walk_in", "phone", "referral"] as const;
export type LeadSource = (typeof LEAD_SOURCES)[number];

export const LEAD_STAGES = [
  "new", "contacted", "visit_scheduled", "visited", "offered", "fee_paid", "admitted", "lost",
] as const;
export type LeadStage = (typeof LEAD_STAGES)[number];

export interface Lead {
  id: string;
  childName: string;
  parentName: string;
  /** Masked in lists ("98•••••210"); full number only on the detail endpoint. */
  phone: string;
  grade: string;
  source: LeadSource;
  stage: LeadStage;
  assignedTo: string | null;
  createdAt: string; // ISO 8601
  nextFollowUpAt: string | null;
}

export interface LeadListQuery {
  stage?: LeadStage;
  q?: string;
}

export interface LeadList {
  items: Lead[];
  total: number;
}

export interface CreateLeadInput {
  childName: string;
  parentName: string;
  phone: string;
  grade: string;
  source: LeadSource;
}

/** Stable, machine-readable error codes this feature can return (problem+json `code`). */
export type AdmissionsErrorCode = "admissions.lead_duplicate" | "admissions.invalid_phone";
