import Image from "next/image";
import Link from "next/link";
import footerImg from "../../public/images/footer-golden-meadow.jpg";
import { Logo } from "@/components/brand/Logo";
import { CtaButton } from "@/components/ui/CtaButton";
import { site } from "@/lib/site";

const COLUMNS = [
  { title: "Product", links: [{ label: "Features", href: "/features" }, { label: "Pricing", href: "/pricing" }, { label: "FAQ", href: "/faq" }, { label: "Blog", href: "/blog" }] },
  { title: "Company", links: [{ label: "About", href: "/about" }, { label: "Contact", href: "/contact" }, { label: "Fethron.com", href: "https://fethron.com" }] },
  { title: "Trust", links: [{ label: "Security", href: "/security" }, { label: "Privacy policy", href: "/privacy" }, { label: "Terms of service", href: "/terms" }, { label: "Cancellation & refunds", href: "/refund-policy" }] },
];

export function CtaFooter() {
  return (
    <section className="p-2.5 md:p-3">
      {/* Desktop: one photo behind CTA + footer (with a dark fade for the links).
          Phone: the footer sits on a solid panel so white text is always readable. */}
      <div className="relative overflow-hidden rounded-[28px] md:rounded-[36px]">
        <Image src={footerImg} alt="" fill placeholder="blur" sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/40 via-transparent via-40% to-forest-900/85" />

        <div className="relative container-x py-20 text-center md:pt-28 md:pb-8">
          <h2 className="mx-auto max-w-2xl text-4xl text-ink md:text-6xl">Ready to fill every seat this season?</h2>
          <p className="mx-auto mt-4 max-w-lg font-semibold text-ink-2">Start free for 14 days. No card, no download, no lock-in.</p>
          <div className="mt-8 flex justify-center">
            <CtaButton href={`${site.crmUrl}/admissions`}>Start free trial</CtaButton>
          </div>
        </div>

        <div className="relative bg-forest-900 text-white md:bg-transparent">
          <footer className="container-x grid gap-10 pt-14 pb-8 md:mt-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:pt-6">
            <div>
              <Logo size={30} tone="light" />
              <p className="mt-4 max-w-sm text-[0.98rem] font-semibold text-white/85">The all-in-one CRM built for schools across India.</p>
              <p className="mt-3 text-sm font-semibold text-white/65">{site.email}</p>
            </div>
            {COLUMNS.map((c) => (
              <nav key={c.title} aria-label={c.title} className="grid content-start gap-2.5 text-sm font-semibold">
                <p className="font-display text-base font-semibold">{c.title}</p>
                {c.links.map((l) =>
                  l.href.startsWith("http") ? (
                    <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="text-white/80 transition-colors duration-200 hover:text-white">{l.label}</a>
                  ) : (
                    <Link key={l.label} href={l.href} className="text-white/80 transition-colors duration-200 hover:text-white">{l.label}</Link>
                  ),
                )}
              </nav>
            ))}
          </footer>
          <div className="container-x flex flex-wrap justify-between gap-3 border-t border-white/20 py-6 text-sm font-semibold text-white/70">
            <span>© {new Date().getFullYear()} Fethron. All rights reserved.</span>
            <span>Made in India for Indian schools</span>
          </div>
        </div>
      </div>
    </section>
  );
}
