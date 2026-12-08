import {
  Analytics01Icon, ArrowDown01Icon, Calendar03Icon, CheckmarkCircle02Icon, DashboardSquare01Icon, Facebook01Icon,
  Folder01Icon, Globe02Icon, InformationCircleIcon, MoreVerticalIcon, PlayIcon, RupeeIcon, Settings02Icon,
  UserMultiple02Icon, WhatsappIcon,
} from "@hugeicons/core-free-icons";
import Image from "next/image";
import type { ReactNode } from "react";
import { BrandMark } from "@/components/brand/BrandMark";
import { Icon, type IconData } from "@/components/ui/Icon";
import { cx } from "@/lib/cx";

function Chip({ icon, children }: { icon?: IconData; children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-1.5 py-0.5 text-[0.68rem] font-semibold text-ink-2">
      {icon && <Icon icon={icon} size={12} />} {children}
    </span>
  );
}

function Check({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-center justify-between gap-2 text-[0.72rem] font-semibold text-ink-2">
      {children}
      <Icon icon={CheckmarkCircle02Icon} size={14} className="shrink-0 text-forest-600" />
    </li>
  );
}

function Node({ icon, iconTone, title, subtitle, selected, className, children }: {
  icon: IconData; iconTone: string; title: string; subtitle: string; selected?: boolean; className?: string; children: ReactNode;
}) {
  return (
    <div className={cx("rounded-2xl bg-surface p-3.5 shadow-[0_10px_28px_-18px_rgb(27_51_24/0.45)]", selected ? "ring-[1.5px] ring-ink" : "ring-1 ring-line", className)}>
      <div className="flex items-start gap-2.5">
        <span className={cx("grid size-7 shrink-0 place-items-center rounded-lg", iconTone)}><Icon icon={icon} size={15} /></span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-[0.86rem] font-semibold leading-tight">{title}</p>
          <p className="text-[0.68rem] font-semibold text-ink-3">{subtitle}</p>
        </div>
        <Icon icon={MoreVerticalIcon} size={15} className="text-ink-3" />
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function Edge({ label, className }: { label: string; className: string }) {
  return (
    <div className={cx("absolute hidden md:block", className)} aria-hidden>
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-md border border-forest-600/40 bg-surface px-1.5 py-0.5 text-[0.65rem] font-bold whitespace-nowrap text-forest-600">
        {label}
      </span>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-1.5 text-[0.7rem] font-bold text-ink-2">{label}</p>
      {children}
    </div>
  );
}

/** Hero visual: an admission automation in the workflow builder (static HTML/CSS replica). */
export function AutomationPreview() {
  return (
    <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-[22px] bg-surface text-left shadow-[0_40px_80px_-40px_rgb(27_51_24/0.55),0_0_0_1px_rgb(255_255_255/0.7)]" aria-hidden>
      {/* Top bar */}
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <BrandMark size={22} />
        <span className="font-display text-sm font-semibold">Fethron</span>
        <div className="mx-auto hidden items-center gap-2 text-[0.75rem] font-semibold text-ink-2 md:flex">
          <Icon icon={Folder01Icon} size={15} className="text-ink-3" /> Sunrise Public School
          <span className="text-ink-3">/</span>
          <span className="text-ink">Admission follow-up</span>
          <span className="rounded-md bg-lime-100 px-1.5 py-0.5 text-[0.65rem] font-extrabold text-lime-800">Draft</span>
          <Icon icon={ArrowDown01Icon} size={13} className="text-ink-3" />
        </div>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <span className="hidden text-[0.72rem] font-semibold text-ink-3 sm:inline">100%</span>
          <span className="rounded-lg border border-line px-2.5 py-1 text-[0.72rem] font-bold text-ink-2">Share</span>
          <span className="rounded-lg bg-ink px-3 py-1 text-[0.72rem] font-bold text-white">Publish</span>
        </div>
      </div>

      <div className="flex">
        {/* Rail */}
        <div className="hidden w-12 shrink-0 flex-col items-center gap-1.5 border-r border-line py-3 sm:flex">
          {[DashboardSquare01Icon, UserMultiple02Icon, Calendar03Icon, RupeeIcon, Analytics01Icon, Settings02Icon].map((ic, i) => (
            <span key={i} className={cx("grid size-8 place-items-center rounded-lg", i === 1 ? "bg-mist text-ink" : "text-ink-3")}>
              <Icon icon={ic} size={17} />
            </span>
          ))}
        </div>

        {/* Canvas */}
        <div
          className="relative flex min-w-0 flex-1 flex-col gap-4 p-4 md:block md:h-[470px] md:p-0"
          style={{ backgroundImage: "radial-gradient(rgb(46 84 40 / 0.16) 1px, transparent 1px)", backgroundSize: "18px 18px" }}
        >
          <Node icon={PlayIcon} iconTone="bg-mist text-ink" title="New enquiry" subtitle="When a parent fills a form" selected className="md:absolute md:top-7 md:left-6 md:w-[290px]">
            <div className="flex flex-wrap gap-1">
              <Chip icon={Facebook01Icon}>Facebook</Chip>
              <Chip icon={Globe02Icon}>Website</Chip>
              <Chip icon={WhatsappIcon}>WhatsApp</Chip>
            </div>
            <div className="mt-3 rounded-xl bg-cloud p-2.5">
              <p className="text-[0.74rem] font-bold">Admission enquiry · Nursery to Class 9</p>
              <ul className="mt-2 grid gap-1.5">
                <Check>Parent name & mobile captured</Check>
                <Check>Class and preferred branch</Check>
                <Check>Consent recorded (DPDP)</Check>
              </ul>
            </div>
          </Node>

          <Edge label="In 60 sec" className="top-[86px] left-[314px] h-px w-[86px] border-t-[1.5px] border-dashed border-forest-600/60" />

          <Node icon={WhatsappIcon} iconTone="bg-forest-50 text-forest-700" title="WhatsApp reply" subtitle="Sent in the parent's language" className="md:absolute md:top-7 md:left-[400px] md:w-[290px]">
            <div className="rounded-xl rounded-tl-sm bg-[#e7f3dd] p-2.5 text-[0.72rem] font-semibold leading-snug text-ink">
              <span lang="hi">नमस्ते सुनीता जी!</span> Thanks for your interest in Sunrise Public School. When would you like to visit the campus?
              <span className="mt-1 block text-right text-[0.62rem] font-bold text-sky-700">10:42 ✓✓</span>
            </div>
            <div className="mt-2 flex gap-1">
              <Chip>Sat 10:30</Chip>
              <Chip>Sun 11:00</Chip>
              <Chip>Call me</Chip>
            </div>
          </Node>

          <Edge label="Parent replied" className="top-[244px] left-[545px] h-[46px] w-px border-l-[1.5px] border-dashed border-forest-600/60" />

          <Node icon={Calendar03Icon} iconTone="bg-butter-100 text-butter-800" title="Book campus visit" subtitle="Counsellor gets notified" className="md:absolute md:top-[290px] md:left-[400px] md:w-[290px]">
            <p className="flex items-start gap-1.5 rounded-xl bg-sky-100 p-2.5 text-[0.72rem] font-semibold text-sky-700">
              <Icon icon={InformationCircleIcon} size={14} className="mt-px shrink-0" />
              Visit booked for Sat, 10:30 AM with Priya M.
            </p>
            <ul className="mt-2.5 grid gap-1.5">
              <Check>Reminder 1 day before</Check>
              <Check>Directions sent on WhatsApp</Check>
            </ul>
          </Node>
        </div>

        {/* Setup panel */}
        <div className="hidden w-64 shrink-0 border-l border-line p-4 lg:block">
          <p className="font-display text-[0.85rem] font-semibold">Admission follow-up</p>
          <div className="mt-2.5 flex items-center gap-1.5 text-[0.68rem] font-bold">
            <span className="flex items-center gap-1 text-forest-600"><Icon icon={CheckmarkCircle02Icon} size={13} /> Setup</span>
            <span className="text-ink-3">›</span>
            <span className="flex items-center gap-1 text-ink"><span className="size-2 rounded-full bg-ink" /> Configure</span>
            <span className="text-ink-3">›</span>
            <span className="text-ink-3">Test</span>
          </div>
          <div className="mt-4 grid gap-3.5">
            <Field label="Lead sources">
              <div className="flex items-center gap-1">
                <Chip icon={Facebook01Icon}>Facebook</Chip>
                <Chip icon={Globe02Icon}>Website</Chip>
                <span className="ml-auto rounded-md border border-line px-1.5 py-0.5 text-[0.65rem] font-bold">Change</span>
              </div>
            </Field>
            <Field label="Trigger">
              <div className="rounded-lg border border-line px-2.5 py-1.5 text-[0.7rem] font-semibold text-ink-3">New enquiry received</div>
            </Field>
            <Field label="Message template">
              <div className="rounded-lg border border-line px-2.5 py-1.5 text-[0.7rem] font-semibold text-ink-3">Welcome · Hindi + English</div>
            </Field>
            <Field label="Assign to">
              <div className="flex items-center gap-2 rounded-lg border border-line px-2 py-1.5">
                <Image src="/avatars/parent-3.jpg" alt="" width={20} height={20} className="size-5 rounded-full object-cover" />
                <span className="text-[0.7rem] font-semibold">Priya M. · Counsellor</span>
              </div>
            </Field>
            <Field label="If no reply">
              <div className="rounded-lg border border-line px-2.5 py-1.5 text-[0.7rem] font-semibold text-ink-3">Call reminder after 24 hours</div>
            </Field>
          </div>
        </div>
      </div>
    </div>
  );
}
