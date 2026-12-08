/**
 * In-memory admissions API for the frontend-first phase.
 * Mirrors the real Rust endpoints (same paths, same error codes) so switching
 * NEXT_PUBLIC_API_MODE=live needs zero component changes.
 */
import { AppError } from "@/lib/errors";
import type { MockRoutes } from "@/lib/http";
import { GRADES } from "./constants";
import { type CreateLeadInput, LEAD_SOURCES, LEAD_STAGES, type Lead, type LeadStage } from "./types";

const CHILDREN = ["Aarav Sharma", "Riya Verma", "Kabir Yadav", "Ananya Singh", "Vihaan Gupta", "Myra Chauhan", "Arjun Mishra", "Saanvi Patel", "Reyansh Tiwari", "Kiara Jain", "Ayaan Khan", "Ishita Pandey", "Dhruv Saxena", "Navya Agarwal", "Rudra Thakur", "Pari Dubey", "Atharv Rawat", "Diya Srivastava"];
const PARENTS = ["Rakesh", "Sunita", "Manoj", "Pooja", "Anil", "Neha", "Sanjay", "Kavita", "Vikas", "Rekha", "Imran", "Seema", "Ashok", "Meena", "Rajesh", "Anjali", "Deepak", "Shalini"];
const COUNSELLORS = ["Priya M.", "Rohit S.", null] as const;

const mask = (phone: string) => `${phone.slice(0, 2)}•••••${phone.slice(-3)}`;
const hoursAgo = (h: number) => new Date(Date.now() - h * 3_600_000).toISOString();

function seed(): Lead[] {
  return CHILDREN.map((child, i) => {
    const surname = child.split(" ")[1] ?? "";
    return {
      id: `lead_${(i + 1).toString().padStart(3, "0")}`,
      childName: child,
      parentName: `${PARENTS[i]} ${surname}`,
      phone: `9${(812345670 + i * 7919).toString().slice(0, 9)}`,
      grade: GRADES[(i * 5) % GRADES.length] ?? "Class 1",
      source: LEAD_SOURCES[i % 4 === 0 ? 0 : i % LEAD_SOURCES.length] ?? "facebook",
      stage: LEAD_STAGES[[0, 0, 1, 2, 3, 1, 0, 4, 6, 2, 1, 0, 5, 3, 7, 1, 2, 0][i] ?? 0] ?? "new",
      assignedTo: COUNSELLORS[i % 3] ?? null,
      createdAt: hoursAgo(i * 9 + 1),
      nextFollowUpAt: i % 3 === 0 ? hoursAgo(-24 - i) : null,
    };
  });
}

let leads = seed();

export const admissionsMocks: MockRoutes = {
  "GET /v1/admissions/leads": ({ query }) => {
    const stage = query.get("stage") as LeadStage | null;
    const q = query.get("q")?.toLowerCase().trim();
    const items = leads
      .filter((l) => !stage || l.stage === stage)
      .filter((l) => !q || `${l.childName} ${l.parentName} ${l.grade}`.toLowerCase().includes(q))
      .map((l) => ({ ...l, phone: mask(l.phone) }));
    return { items, total: items.length };
  },

  "GET /v1/admissions/summary": () => ({
    newToday: leads.filter((l) => Date.now() - new Date(l.createdAt).getTime() < 86_400_000).length,
    visitsThisWeek: leads.filter((l) => l.stage === "visit_scheduled" || l.stage === "visited").length,
    admittedThisSeason: leads.filter((l) => l.stage === "admitted" || l.stage === "fee_paid").length + 37,
    conversionRate: 0.18,
  }),

  "POST /v1/admissions/leads": ({ body }) => {
    const input = body as CreateLeadInput;
    const phone = input.phone.replace(/\D/g, "").slice(-10);
    const fieldErrors: Record<string, string> = {};
    if (!input.childName?.trim()) fieldErrors.childName = "Child's name is required.";
    if (!input.parentName?.trim()) fieldErrors.parentName = "Parent's name is required.";
    if (!/^[6-9]\d{9}$/.test(phone)) fieldErrors.phone = "Enter a valid 10-digit mobile number.";
    if (Object.keys(fieldErrors).length) {
      throw new AppError({ code: "validation.invalid", status: 422, fieldErrors, requestId: crypto.randomUUID() });
    }
    const dup = leads.find((l) => l.phone === phone && l.childName.toLowerCase() === input.childName.trim().toLowerCase());
    if (dup) throw new AppError({ code: "admissions.lead_duplicate", status: 409, requestId: crypto.randomUUID() });

    const lead: Lead = {
      id: `lead_${Date.now().toString(36)}`,
      childName: input.childName.trim(),
      parentName: input.parentName.trim(),
      phone,
      grade: input.grade,
      source: input.source,
      stage: "new",
      assignedTo: "Priya M.",
      createdAt: new Date().toISOString(),
      nextFollowUpAt: null,
    };
    leads = [lead, ...leads];
    return { ...lead, phone: mask(phone) };
  },

  "PATCH /v1/admissions/leads/:id": ({ params, body }) => {
    const lead = leads.find((l) => l.id === params.id);
    if (!lead) throw new AppError({ code: "resource.not_found", status: 404, requestId: crypto.randomUUID() });
    Object.assign(lead, body as Partial<Lead>);
    return { ...lead, phone: mask(lead.phone) };
  },
};
