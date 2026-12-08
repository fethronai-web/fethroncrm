/** Comparison rows that actually differ between plans (identical rows live in "included in every plan"). */
export type Cell = boolean | string;
export interface CompareRow { label: string; seed: Cell; bloom: Cell; pro: Cell }

export const INCLUDED_IN_EVERY_PLAN = [
  "Full advanced admissions CRM",
  "Facebook & Google lead sync",
  "Online UPI fee payments",
  "WhatsApp fee reminders",
  "Attendance, exams and report cards",
  "Transport & certificates",
  "Parent web app, any phone",
  "Free data import and training",
  "Hindi and English",
  "Data stored in India",
];

export const COMPARE: Array<{ group: string; rows: CompareRow[] }> = [
  {
    group: "Size",
    rows: [
      { label: "Active students", seed: "Up to 400", bloom: "Up to 1,500", pro: "Custom" },
      { label: "Branches", seed: "1", bloom: "1", pro: "Multiple" },
    ],
  },
  {
    group: "Admissions growth",
    rows: [
      { label: "School website with your own domain", seed: false, bloom: true, pro: "Every branch" },
      { label: "Online admission form", seed: false, bloom: true, pro: true },
      { label: "WhatsApp auto-reply to new enquiries", seed: false, bloom: true, pro: true },
      { label: "Meta ads management", seed: "Add-on", bloom: "3 months a season", pro: "Full season" },
      { label: "Central admissions across branches", seed: false, bloom: false, pro: true },
    ],
  },
  {
    group: "School operations",
    rows: [
      { label: "Live bus GPS for parents", seed: "Add-on", bloom: true, pro: true },
      { label: "Staff attendance & payroll", seed: false, bloom: true, pro: true },
      { label: "Owner dashboard", seed: false, bloom: true, pro: true },
      { label: "Custom roles & audit log", seed: false, bloom: false, pro: true },
      { label: "Tally export & biometric devices", seed: false, bloom: false, pro: true },
    ],
  },
  {
    group: "Support",
    rows: [
      { label: "Onboarding", seed: "Remote", bloom: "Remote, guided setup", pro: "On-site visit" },
      { label: "Support", seed: "Email & chat", bloom: "Priority phone + WhatsApp", pro: "Dedicated account manager" },
    ],
  },
];

export const ADD_ONS = [
  { name: "Admission Booster", price: "₹14,999 / season", note: "For Seed: 3 months of Meta ads management, lead form setup and WhatsApp auto-reply. Ad spend is paid to Meta directly." },
  { name: "School-branded web app", price: "₹9,999 one-time", note: "Your logo and name on the home-screen icon, plus an optional Play Store listing." },
  { name: "Bus GPS", price: "₹1,200 / bus / year", note: "For Seed: live bus location for parents, using the driver's phone. Included in Bloom." },
];

export const PROMISES = [
  { title: "14-day free trial", body: "Every Bloom feature with your own data. No card needed." },
  { title: "Free migration", body: "We import your students and fee structures from Excel or your old ERP." },
  { title: "Renewal price lock", body: "Renew on time and your price stays the same next year." },
  { title: "No lock-in", body: "Export your data any time in standard formats." },
];
