"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

/**
 * Below-the-fold images are lazy, so the first screen loads fast. Once the page has finished
 * loading and the browser is idle, this flips the remaining lazy images to eager (at low priority),
 * so every section's photo is already there by the time the visitor scrolls to it.
 * Skipped on Data Saver and 2G connections to respect visitors' mobile data.
 */
export function ImageWarmup() {
  const pathname = usePathname();

  // biome-ignore lint/correctness/useExhaustiveDependencies: re-run for each page after client navigation
  useEffect(() => {
    const net = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    if (net?.saveData || /(^|-)2g$/.test(net?.effectiveType ?? "")) return;

    let timer = 0;
    let idle = 0;
    const warm = () => {
      for (const img of document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]')) {
        img.fetchPriority = "low";
        img.loading = "eager";
      }
    };
    const schedule = () => {
      timer = window.setTimeout(() => {
        if ("requestIdleCallback" in window) idle = window.requestIdleCallback(warm, { timeout: 2500 });
        else warm();
      }, 800);
    };

    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      window.clearTimeout(timer);
      if (idle) window.cancelIdleCallback(idle);
    };
  }, [pathname]);

  return null;
}
