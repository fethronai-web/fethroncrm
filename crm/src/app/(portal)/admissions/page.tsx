import type { Metadata } from "next";
import { AdmissionsScreen } from "@/features/admissions/components/AdmissionsScreen";

export const metadata: Metadata = { title: "Admissions" };

export default function AdmissionsPage() {
  return <AdmissionsScreen />;
}
