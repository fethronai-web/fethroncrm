import type { Metadata } from "next";
import { SAMPLE_LISTINGS } from "@/content/schools";
import { CtaFooter } from "@/sections/CtaFooter";
import { Navbar } from "@/sections/Navbar";
import { PageHero } from "@/sections/PageHero";
import { SchoolFinder } from "@/sections/schools/SchoolFinder";

export const metadata: Metadata = {
  alternates: { canonical: "/schools" },
  title: "Find a school for your child",
  description: "Tell us the class, city and budget. Schools on Fethron that fit will call you back. Free for parents.",
  ...(SAMPLE_LISTINGS && { robots: { index: false, follow: true } }),
};

export default function SchoolsPage() {
  return (
    <main>
      <Navbar variant="solid" />
      <PageHero
        eyebrow="For parents · Admission 2027–28"
        title={<>Find the right school <span className="text-forest-700">for your child</span></>}
        subtitle="Share the class, city and budget once. Schools that fit call you back, so you don't have to visit ten offices to ask the same questions."
      >
        <div className="flex flex-wrap justify-center gap-3">
          <a href="#request" className="btn btn-primary pr-6">Tell us what you need</a>
          <a href="#schools" className="btn btn-secondary">Browse schools</a>
        </div>
      </PageHero>
      <SchoolFinder />
      <CtaFooter />
    </main>
  );
}
