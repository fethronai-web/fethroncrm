import { ArrowRight02Icon } from "@hugeicons/core-free-icons";
import Link from "next/link";
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import academicsImg from "../../public/images/modules/academics.jpg";
import admissionsImg from "../../public/images/modules/admissions.jpg";
import feesImg from "../../public/images/modules/fees.jpg";
import leadsImg from "../../public/images/modules/leads.jpg";
import { Attendance, Bars, FeeRing, LeadPing } from "@/components/visuals/ModuleWidgets";
import { Icon } from "@/components/ui/Icon";
import { InView } from "@/components/ui/InView";
import { Reveal } from "@/components/ui/Reveal";

const FEATURES: Array<{ title: string; desc: string; img: StaticImageData; ui: ReactNode; href: string }> = [
  { title: "Admissions CRM", desc: "Every enquiry in one pipeline: follow-ups, counsellors, campus visits and conversion reports.", img: admissionsImg, ui: <Bars />, href: "/features/admissions-crm" },
  { title: "Facebook & Google leads", desc: "Meta ad leads land in the CRM and get a WhatsApp reply in under a minute, before parents call the next school.", img: leadsImg, ui: <LeadPing />, href: "/features/lead-capture" },
  { title: "Fee collection", desc: "Dues reminders with a UPI link, receipts sent automatically, and a live defaulter list for the office.", img: feesImg, ui: <FeeRing />, href: "/features/fees" },
  { title: "Attendance & report cards", desc: "Daily attendance with absence alerts to parents, exams and marks entry, and report cards for CBSE and State boards.", img: academicsImg, ui: <Attendance />, href: "/features/academics" },
];

export function Features() {
  return (
    <section id="features" className="container-x scroll-mt-24 pb-24">
      <div className="text-center">
        <span className="eyebrow">Core features</span>
        <h2 className="mx-auto mt-5 max-w-2xl text-4xl md:text-5xl">Everything your school runs on, in one place</h2>
        <p className="mx-auto mt-4 max-w-xl font-semibold text-ink-3">Stop stitching together apps, Excel sheets and WhatsApp groups.</p>
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-2">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={(i % 2) * 90} className="tile overflow-hidden">
            <InView className="relative m-2 grid aspect-[16/10] place-items-center overflow-hidden rounded-[22px]">
              <Image src={f.img} alt={f.title} fill placeholder="blur" sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
              <div className="relative">{f.ui}</div>
            </InView>
            <div className="px-6 pt-3 pb-7">
              <h3 className="text-xl">{f.title}</h3>
              <p className="mt-1.5 text-[0.95rem] font-semibold text-ink-3">{f.desc}</p>
              <Link href={f.href} className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-forest-700 hover:gap-2.5 transition-all">
                Learn more <Icon icon={ArrowRight02Icon} size={16} />
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
