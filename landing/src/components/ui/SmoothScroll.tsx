"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { type ReactNode, useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

/**
 * Smooth scrolling: Lenis driven by GSAP's ticker (one shared animation loop).
 * Why Lenis instead of GSAP ScrollSmoother: Lenis keeps *native* scrolling (no position:fixed
 * content wrapper), so fixed headers, anchor links, deep links (/pricing#compare), find-in-page
 * and accessibility tools all behave normally, and it is ~3 KB.
 *  - Desktop (mouse/trackpad): smooth wheel with gentle inertia.
 *  - Touch devices: native momentum scrolling (syncTouch off): smoother on low-end phones.
 *  - prefers-reduced-motion: Lenis disables smoothing automatically.
 */
export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      syncTouch: false,
      anchors: { offset: -24 },
      stopInertiaOnNavigate: true,
    });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
