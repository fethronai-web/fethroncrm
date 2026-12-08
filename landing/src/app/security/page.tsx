import { DatabaseIcon, File01Icon, LockIcon, ServerStack01Icon, Shield01Icon, UserLock01Icon } from "@hugeicons/core-free-icons";
import type { Metadata } from "next";
import Link from "next/link";
import securityImg from "../../../public/images/pages/security.jpg";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { CtaFooter } from "@/sections/CtaFooter";
import { Navbar } from "@/sections/Navbar";
import { PageHero } from "@/sections/PageHero";

export const metadata: Metadata = {
  alternates: { canonical: "/security" },
  title: "Security & data protection",
  description: "How Fethron CRM protects student and parent data: hosted in India, encrypted, role-based access, audit logs and DPDP-ready consent.",
};

// NOTE: every statement here is a launch commitment. Verify each one against production before going live.
export default function SecurityPage() {
  return (
    <main>
      <Navbar variant="solid" />
      <PageHero
        eyebrow="Security"
        title={<>Children's data deserves <span className="text-forest-700">serious care</span></>}
        subtitle="Schools trust us with information about children and families. Here is how Fethron CRM keeps it safe, private and under your control."
        image={securityImg}
        imageAlt="Shield and padlock protecting school records"
      />

      {/* Bento */}
      <section className="container-x py-20">
        <div className="grid gap-4 md:grid-cols-6">
          <Reveal className="relative overflow-hidden rounded-[28px] bg-forest-900 p-8 text-white md:col-span-4 md:p-10">
            <div aria-hidden className="pointer-events-none absolute -right-24 -bottom-24 size-80 rounded-full bg-[radial-gradient(circle,rgb(188_203_75/0.25),transparent_65%)]" />
            <Icon icon={ServerStack01Icon} size={28} className="text-lime-300" />
            <h2 className="mt-6 max-w-lg text-3xl text-white md:text-4xl">Hosted in India, backed up every day</h2>
            <p className="mt-3 max-w-lg font-semibold text-white/75">School data lives on cloud infrastructure in India, with daily backups and point-in-time recovery, so a mistake or outage never means lost records.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["India region", "Daily backups", "Point-in-time recovery"].map((t) => (
                <span key={t} className="rounded-pill bg-white/10 px-3 py-1.5 text-sm font-bold text-white/90">{t}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={80} className="rounded-[28px] bg-[linear-gradient(160deg,#e6eedc,#dfe6d3)] p-8 md:col-span-2">
            <Icon icon={LockIcon} size={26} className="text-forest-700" />
            <h3 className="mt-6 text-2xl">Encrypted everywhere</h3>
            <p className="mt-2 font-semibold text-ink-3">HTTPS for every connection, encryption at rest, and field-level encryption for sensitive IDs like APAAR.</p>
          </Reveal>
          <Reveal className="rounded-[28px] bg-surface p-8 shadow-[0_0_0_1px_var(--color-line)] md:col-span-2">
            <Icon icon={UserLock01Icon} size={26} className="text-forest-700" />
            <h3 className="mt-6 text-2xl">Role-based access</h3>
            <p className="mt-2 font-semibold text-ink-3">Teachers, counsellors, accountants and parents see only what their role needs. Every school's data is isolated.</p>
          </Reveal>
          <Reveal delay={80} className="rounded-[28px] bg-surface p-8 shadow-[0_0_0_1px_var(--color-line)] md:col-span-2">
            <Icon icon={File01Icon} size={26} className="text-forest-700" />
            <h3 className="mt-6 text-2xl">Full audit log</h3>
            <p className="mt-2 font-semibold text-ink-3">Every change to student, fee and admission records is logged: who, what and when.</p>
          </Reveal>
          <Reveal delay={160} className="rounded-[28px] bg-[linear-gradient(160deg,#dbe8ee,#e3ecef)] p-8 md:col-span-2">
            <Icon icon={Shield01Icon} size={26} className="text-sky-700" />
            <h3 className="mt-6 text-2xl">DPDP-ready consent</h3>
            <p className="mt-2 font-semibold text-ink-3">Parent consent recorded with purpose and time; marketing consent kept separate; access and correction requests supported.</p>
          </Reveal>
        </div>
      </section>

      {/* Data flow strip */}
      <section className="container-x pb-20">
        <Reveal className="rounded-[28px] bg-surface p-8 shadow-[0_0_0_1px_var(--color-line)] md:p-10">
          <h2 className="text-3xl">How a parent's data flows</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-4">
            {[
              ["Collected with consent", "Enquiry or admission form records what the parent agreed to."],
              ["Stored securely", "Encrypted and kept in India, separate from every other school."],
              ["Used by the right people", "Only staff whose role needs it can open it, and every change is logged."],
              ["Exported or deleted", "The school can export it any time, and delete it when no longer needed."],
            ].map(([t, d], i) => (
              <li key={t} className="relative">
                <span className="grid size-10 place-items-center rounded-full bg-forest-700 font-display font-semibold text-white">{i + 1}</span>
                {i < 3 && <span aria-hidden className="absolute top-5 left-14 hidden h-px w-[calc(100%-3.5rem)] border-t-2 border-dashed border-line md:block" />}
                <p className="mt-4 font-display text-lg font-semibold">{t}</p>
                <p className="mt-1 text-[0.95rem] font-semibold text-ink-3">{d}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="container-x pb-24">
        <Reveal className="grid items-center gap-6 rounded-[28px] bg-[linear-gradient(135deg,#e6eedc,#dbe8ee)] p-8 md:grid-cols-[auto_1fr_auto] md:p-10">
          <span className="grid size-14 place-items-center rounded-2xl bg-surface text-forest-700"><Icon icon={DatabaseIcon} size={26} /></span>
          <div>
            <h2 className="text-2xl md:text-3xl">Your data, your control</h2>
            <p className="mt-1 font-semibold text-ink-3">Export everything any time in standard formats. We never sell data or use it for advertising. Read our <Link href="/privacy" className="text-forest-700 underline underline-offset-4">privacy policy</Link>.</p>
          </div>
          <a href="mailto:security@fethron.com" className="btn btn-secondary">Report a vulnerability</a>
        </Reveal>
      </section>
      <CtaFooter />
    </main>
  );
}
