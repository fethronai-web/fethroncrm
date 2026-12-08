import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { HeroIntro } from "@/components/ui/HeroIntro";
import { cx } from "@/lib/cx";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  /** With an image the hero becomes a split layout (copy left, visual right). */
  image?: StaticImageData;
  imageAlt?: string;
  className?: string;
}

/** Header block for inner pages: soft sky-to-paper panel; centred, or split with a visual. */
export function PageHero({ eyebrow, title, subtitle, children, image, imageAlt = "", className }: PageHeroProps) {
  return (
    <section className="p-2.5 pt-0 md:p-3 md:pt-0">
      <div className={cx("relative overflow-hidden rounded-[28px] bg-[linear-gradient(180deg,#dbe8ee_0%,#eef1e6_55%,var(--color-surface)_100%)] md:rounded-[36px]", className)}>
        {image ? (
          <HeroIntro className="container-x grid items-center gap-10 pt-12 pb-14 md:pt-16 md:pb-20 lg:grid-cols-[1.05fr_1fr]">
            <div>
              <span data-hero className="eyebrow">{eyebrow}</span>
              <h1 data-hero className="mt-6 max-w-2xl text-[2.4rem] leading-[1.05] text-ink sm:text-5xl md:text-[3.6rem]">{title}</h1>
              {subtitle && <p data-hero className="mt-5 max-w-xl text-[1.05rem] leading-relaxed font-semibold text-ink-2 md:text-lg">{subtitle}</p>}
              {children && <div data-hero className="mt-8">{children}</div>}
            </div>
            <div data-hero className="relative aspect-[4/3] overflow-hidden rounded-[28px] shadow-[0_40px_80px_-44px_rgb(27_51_24/0.5)]">
              <Image src={image} alt={imageAlt} fill preload placeholder="blur" sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
          </HeroIntro>
        ) : (
          <HeroIntro className="container-x pt-16 pb-14 text-center md:pt-24 md:pb-20">
            <span data-hero className="eyebrow">{eyebrow}</span>
            <h1 data-hero className="mx-auto mt-6 max-w-3xl text-[2.4rem] text-ink sm:text-5xl md:text-6xl">{title}</h1>
            {subtitle && <p data-hero className="mx-auto mt-5 max-w-2xl text-[1.05rem] leading-relaxed font-semibold text-ink-2 md:text-lg">{subtitle}</p>}
            {children && <div data-hero className="mt-8">{children}</div>}
          </HeroIntro>
        )}
      </div>
    </section>
  );
}
