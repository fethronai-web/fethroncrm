import Image from "next/image";
import Link from "next/link";
import footerImg from "../../public/images/footer-golden-meadow.jpg";
import { Logo } from "@/components/brand/Logo";
import { CtaButton } from "@/components/ui/CtaButton";
import { site } from "@/lib/site";

const COLUMNS = [
  { title: "Product", links: [{ label: "Features", href: "/features" }, { label: "Pricing", href: "/pricing" }, { label: "FAQ", href: "/faq" }, { label: "Blog", href: "/blog" }] },
  { title: "Company", links: [{ label: "About", href: "/about" }, { label: "Find a school", href: "/schools" }, { label: "Contact", href: "/contact" }, { label: "Fethron.com", href: "https://fethron.com" }] },
  { title: "Trust", links: [{ label: "Security", href: "/security" }, { label: "Privacy policy", href: "/privacy" }, { label: "Terms of service", href: "/terms" }, { label: "Cancellation & refunds", href: "/refund-policy" }] },
];

export function CtaFooter() {
  return (
    <section className="p-2.5 md:p-3">
      {/* One photo behind CTA + footer on every screen, with a dark fade so the white footer text stays readable. */}
      <div className="relative overflow-hidden rounded-[28px] bg-forest-900 md:rounded-[36px] md:bg-transparent">
        {/* Phone: the photo fills the top (sky behind the CTA, trees and sunset behind the brand) and fades into forest. */}
        <div className="absolute inset-x-0 top-0 h-[680px] md:inset-0 md:h-auto">
          <Image src={footerImg} alt="" fill placeholder="blur" sizes="100vw" className="object-cover object-center" />
          <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-b from-transparent to-forest-900 md:hidden" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-surface/40 via-transparent via-40% to-forest-900/85" />

        <div className="relative container-x py-20 text-center md:pt-28 md:pb-8">
          <h2 className="mx-auto max-w-2xl text-4xl text-ink md:text-6xl">Ready to fill every seat this season?</h2>
          <p className="mx-auto mt-4 max-w-lg font-semibold text-ink-2">Start free for 14 days. No card, no download, no lock-in.</p>
          <div className="mt-8 flex justify-center">
            <CtaButton href={`${site.crmUrl}/admissions`}>Start free trial</CtaButton>
          </div>
        </div>

        <div className="relative bg-gradient-to-b from-forest-900/25 via-forest-900/60 via-35% to-forest-900/90 text-white md:bg-none">
          <footer className="container-x grid grid-cols-3 gap-x-4 gap-y-8 pt-10 pb-7 md:mt-16 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-10 md:pt-6 md:pb-8">
            <div className="col-span-3 md:col-span-1">
              <Logo size={30} tone="light" />
              <p className="mt-3 max-w-sm text-[0.95rem] font-semibold text-white/85 md:mt-4 md:text-[0.98rem]">The all-in-one CRM built for schools across India.</p>
              <p className="mt-2 text-sm font-semibold text-white/65 md:mt-3">{site.email}</p>
            </div>
            {COLUMNS.map((c) => (
              <nav key={c.title} aria-label={c.title} className="grid content-start gap-2 text-[0.82rem] leading-snug font-semibold md:gap-2.5 md:text-sm">
                <p className="font-display text-[0.95rem] font-semibold md:text-base">{c.title}</p>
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
          {/* Phone: taller bar with room on the right, so the floating support owl rests here instead of over the links. */}
          <div className="container-x flex flex-wrap justify-between gap-x-3 gap-y-1 border-t border-white/20 pt-5 pr-24 pb-8 text-xs font-semibold text-white/70 md:py-6 md:pr-5 md:text-sm">
            <span>© {new Date().getFullYear()} Fethron. All rights reserved.</span>
            <span>Made in India for Indian schools</span>
          </div>
        </div>
      </div>
    </section>
  );
}
