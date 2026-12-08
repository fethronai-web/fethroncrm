import {
  Analytics01Icon, Book02Icon, Bus03Icon, Calendar03Icon, DashboardSquare01Icon, Invoice01Icon,
  Megaphone01Icon, Mortarboard02Icon, Notification01Icon, RupeeIcon, UserMultiple02Icon, WhatsappIcon,
} from "@hugeicons/core-free-icons";
import type { IconData } from "@/components/ui/Icon";

/** Count keys are filled in by the sidebar from live (or mock) data. */
export type CountKey = "new" | "followUp" | "visits";

export interface NavLeaf {
  label: string;
  href: string;
  icon?: IconData;
  count?: CountKey;
}
export interface NavItem extends NavLeaf {
  /** Coloured icon tile (reference "Accounts" style) */
  tile?: "forest" | "sky" | "peach" | "ink" | "butter";
  /** Small red dot = needs attention */
  alert?: boolean;
  children?: NavLeaf[];
}
export interface NavGroup {
  id: string;
  label?: string;
  items: NavItem[];
}

export const NAV: NavGroup[] = [
  {
    id: "main",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: DashboardSquare01Icon },
      { label: "Analytics", href: "/analytics", icon: Analytics01Icon },
    ],
  },
  {
    id: "admissions",
    label: "Admissions",
    items: [
      {
        label: "All enquiries",
        href: "/admissions",
        icon: UserMultiple02Icon,
        children: [
          { label: "New", href: "/admissions?stage=new", count: "new" },
          { label: "Follow-ups", href: "/admissions?stage=contacted", count: "followUp" },
          { label: "Visits booked", href: "/admissions?stage=visit_scheduled", count: "visits" },
        ],
      },
      { label: "Campaigns", href: "/campaigns", icon: Megaphone01Icon },
    ],
  },
  {
    id: "school",
    label: "School",
    items: [
      { label: "Students", href: "/students", icon: Mortarboard02Icon, tile: "sky" },
      { label: "Attendance", href: "/attendance", icon: Calendar03Icon, tile: "forest" },
      { label: "Exams & results", href: "/exams", icon: Book02Icon, tile: "peach" },
      { label: "Transport", href: "/transport", icon: Bus03Icon, tile: "ink" },
    ],
  },
  {
    id: "finance",
    label: "Finance",
    items: [
      { label: "Fees", href: "/fees", icon: RupeeIcon, alert: true },
      { label: "Invoices", href: "/invoices", icon: Invoice01Icon },
    ],
  },
  {
    id: "communication",
    label: "Communication",
    items: [
      { label: "WhatsApp", href: "/messages", icon: WhatsappIcon },
      { label: "Notices", href: "/notices", icon: Notification01Icon },
    ],
  },
];

/** Modules not built yet render a friendly "coming soon" page instead of a 404. */
export const UPCOMING_MODULES: Record<string, { title: string; phase: string }> = {
  dashboard: { title: "Dashboard", phase: "Phase 2" },
  analytics: { title: "Analytics", phase: "Phase 5" },
  campaigns: { title: "Campaigns", phase: "Phase 1" },
  students: { title: "Students", phase: "Phase 2" },
  attendance: { title: "Attendance", phase: "Phase 2" },
  exams: { title: "Exams & results", phase: "Phase 3" },
  transport: { title: "Transport", phase: "Phase 4" },
  fees: { title: "Fees", phase: "Phase 2" },
  invoices: { title: "Invoices", phase: "Phase 2" },
  messages: { title: "WhatsApp", phase: "Phase 1" },
  notices: { title: "Notices", phase: "Phase 2" },
  help: { title: "Help Center", phase: "Phase 1" },
  settings: { title: "Settings", phase: "Phase 1" },
};
