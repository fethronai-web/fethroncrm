import { Calendar03Icon, Mail01Icon, WhatsappIcon } from "@hugeicons/core-free-icons";
import type { Metadata } from "next";
import contactImg from "../../../public/images/pages/contact.jpg";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/lib/site";
import { ContactForm } from "@/sections/ContactForm";
import { CtaFooter } from "@/sections/CtaFooter";
import { Navbar } from "@/sections/Navbar";
import { PageHero } from "@/sections/PageHero";

export const metadata: Metadata = { alternates: { canonical: "/contact" },
  title: "Contact & demo",
  description: "Book a free demo of Fethron CRM or talk to us on WhatsApp. We usually reply within one working day.",
};

const CHANNELS = [
  { icon: WhatsappIcon, title: "WhatsApp", body: "Quickest way to reach us", href: site.whatsapp, cta: "Chat on WhatsApp" },
  { icon: Mail01Icon, title: "Email", body: site.email, href: `mailto:${site.email}`, cta: "Send an email" },
  { icon: Calendar03Icon, title: "Live demo", body: "A 20-minute walkthrough for your team", href: "#demo", cta: "Fill the form" },
];

export default function ContactPage() {
  return (
    <main>
      <Navbar variant="solid" />
      <PageHero
        eyebrow="Contact"
        title={<>Let's talk about <span className="text-forest-700">your school</span></>}
        subtitle="Book a free demo, ask about pricing, or get help moving from your current software. A real person replies, usually within one working day."
        image={contactImg}
        imageAlt="Fethron customer success team member on a call"
      />
      <section className="container-x grid grid-cols-[minmax(0,1fr)] gap-6 pt-12 pb-24 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div className="grid grid-cols-[minmax(0,1fr)] content-start gap-4">
          {CHANNELS.map((c) => (
            <a key={c.title} href={c.href} {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className="tile group flex min-w-0 items-center gap-4 p-6">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-surface text-forest-700"><Icon icon={c.icon} size={22} /></span>
              <span className="min-w-0 flex-1">
                <span className="block font-display text-lg font-semibold">{c.title}</span>
                <span className="block truncate text-sm font-semibold text-ink-3">{c.body}</span>
              </span>
              <span className="hidden text-sm font-bold text-forest-700 group-hover:underline sm:inline">{c.cta}</span>
            </a>
          ))}
        </div>
        <div id="demo" className="scroll-mt-24 rounded-[28px] bg-surface p-7 shadow-[0_0_0_1px_var(--color-line),0_30px_60px_-40px_rgb(27_51_24/0.45)] md:p-9">
          <h2 className="text-3xl">Request a free demo</h2>
          <p className="mt-2 mb-7 font-semibold text-ink-3">Tell us a little about your school and we'll set up a walkthrough.</p>
          <ContactForm />
        </div>
      </section>
      <CtaFooter />
    </main>
  );
}
