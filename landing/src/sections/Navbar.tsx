import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { CtaButton } from "@/components/ui/CtaButton";
import { cx } from "@/lib/cx";
import { site } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";

const LINKS = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/blog", label: "Blog" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

/** "overlay" sits inside the hero photo; "solid" for inner pages; "floating" is the sticky glass bar shown on scroll. */
export function Navbar({ variant = "overlay" }: { variant?: "overlay" | "solid" | "floating" }) {
  return (
    <header className={cx("relative z-30", variant === "solid" && "bg-surface")}>
      <div
        className={cx(
          "flex items-center gap-4",
          variant === "floating"
            ? "mx-auto h-16 max-w-[1200px] rounded-[20px] bg-surface/95 px-4 shadow-[0_18px_40px_-24px_rgb(27_51_24/0.45),0_0_0_1px_rgb(46_84_40/0.08)] md:px-5"
            : "container-x h-20",
        )}
      >
        <Link href="/" aria-label="Fethron CRM home">
          <Logo size={22} />
        </Link>
        <nav aria-label="Main" className="mx-auto hidden items-center gap-1 rounded-pill lg:flex bg-surface/85 p-1.5 shadow-[0_0_0_1px_rgb(255_255_255/0.6)]">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-pill px-4 py-2 text-[0.92rem] font-semibold text-ink-2 transition-colors duration-200 hover:bg-surface hover:text-ink">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <a href={`${site.crmUrl}/admissions`} target="_blank" rel="noopener noreferrer" className="hidden px-3 text-[0.92rem] font-semibold whitespace-nowrap text-ink-2 hover:text-ink lg:inline">
            Sign in
          </a>
          <CtaButton href={`${site.crmUrl}/admissions`} size="sm" className="hidden sm:inline-flex">Start free trial</CtaButton>
          <MobileMenu links={LINKS} />
        </div>
      </div>
    </header>
  );
}
