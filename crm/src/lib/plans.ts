/**
 * Plans & pricing (copy of landing/src/content/plans.ts; the backend will become the source of truth).
 * Prices are INR per year, excluding 18% GST. Pricing details are shown ONLY on pricing surfaces.
 */
export type PlanId = "seed" | "bloom" | "enterprise";

export interface Plan {
  id: PlanId;
  name: string;
  tagline: string;
  /** Yearly price in INR (excl. GST). null = custom quote. */
  priceYearly: number | null;
  /** Max active students; null = custom. */
  studentCap: number | null;
  popular?: boolean;
  features: readonly PlanFeature[];
}

export type PlanFeature =
  | "crm.full"
  | "erp.core"
  | "website"
  | "payments.online"
  | "transport"
  | "certificates"
  | "whatsapp.autoreply"
  | "ads.managed"
  | "gps.live"
  | "payroll"
  | "multi.branch";

export const GST_RATE = 0.18;
export const TRIAL_DAYS = 14;

export const PLANS: readonly Plan[] = [
  {
    id: "seed",
    name: "Seed",
    tagline: "For schools that want to run admissions and fees in one place",
    priceYearly: 19_999,
    studentCap: 400,
    features: ["crm.full", "erp.core", "payments.online", "transport", "certificates"],
  },
  {
    id: "bloom",
    name: "Bloom",
    tagline: "For growing schools that want more admissions every season",
    priceYearly: 54_999,
    studentCap: 1500,
    popular: true,
    features: [
      "crm.full", "erp.core", "payments.online", "transport", "certificates",
      "website", "whatsapp.autoreply", "ads.managed", "gps.live", "payroll",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For large schools and school groups, tailored to you",
    priceYearly: null,
    studentCap: null,
    features: [
      "crm.full", "erp.core", "website", "payments.online", "transport", "certificates",
      "whatsapp.autoreply", "ads.managed", "gps.live", "payroll", "multi.branch",
    ],
  },
] as const;

export const ADMISSION_BOOSTER = { name: "Admission Booster", priceSeason: 14_999, months: 3 } as const;

export function planHas(plan: Plan, feature: PlanFeature): boolean {
  return plan.features.includes(feature);
}
