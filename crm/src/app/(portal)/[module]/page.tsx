import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UPCOMING_MODULES } from "@/components/shell/nav";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(UPCOMING_MODULES).map((module) => ({ module }));
}

export async function generateMetadata({ params }: { params: Promise<{ module: string }> }): Promise<Metadata> {
  const { module } = await params;
  return { title: UPCOMING_MODULES[module]?.title ?? "Coming soon" };
}

export default async function UpcomingModulePage({ params }: { params: Promise<{ module: string }> }) {
  const { module } = await params;
  const meta = UPCOMING_MODULES[module];
  if (!meta) notFound();
  return <ComingSoon title={meta.title} phase={meta.phase} />;
}
