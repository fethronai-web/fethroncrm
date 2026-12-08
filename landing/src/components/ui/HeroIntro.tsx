"use client";

import gsap from "gsap";
import { type ElementType, type ReactNode, useEffect, useRef } from "react";

/**
 * Smooth entrance for hero content, powered by GSAP.
 * Mark children with `data-hero`; they fade/slide in, in DOM order.
 *  - Starts only after web fonts are ready + one frame, so it never fights with font swap,
 *    hydration or the first paint (which is what made the CSS version feel jumpy/instant).
 *  - Compositor-only properties (opacity + translate3d), one timeline, power3.out easing.
 *  - Fail-safe: CSS reveals [data-hero] after 2.5s even if JS never runs.
 *  - Reduced motion: shown immediately.
 */
export function HeroIntro({ as: Tag = "div", className, children }: { as?: ElementType; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>("[data-hero]"));
    if (!els.length) return;
    // Cancel the CSS fail-safe; GSAP owns these elements from now on.
    for (const el of els) el.style.animation = "none";

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(els, { autoAlpha: 1 });
      return;
    }
    gsap.set(els, { autoAlpha: 0, y: 22, force3D: true });

    let cancelled = false;
    let tl: gsap.core.Timeline | undefined;
    const start = () => {
      if (cancelled) return;
      tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(els, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.09, clearProps: "transform,willChange" });
    };
    const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
    (fonts?.ready ?? Promise.resolve()).then(() => requestAnimationFrame(() => requestAnimationFrame(start)));

    return () => {
      cancelled = true;
      tl?.kill();
    };
  }, []);

  return <Tag ref={ref} className={className}>{children}</Tag>;
}
