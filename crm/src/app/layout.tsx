import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito, Outfit } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { Providers } from "./providers";

const display = Baloo_2({ subsets: ["latin", "devanagari"], weight: ["600", "700", "800"], variable: "--font-display-src", display: "swap" });
const body = Nunito({ subsets: ["latin"], variable: "--font-body-src", display: "swap" });
const brand = Outfit({ subsets: ["latin"], weight: ["600"], variable: "--font-brand-src", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Fethron CRM", template: "%s · Fethron CRM" },
  description: "Admissions CRM, fees, attendance and report cards for growing schools.",
  applicationName: "Fethron CRM",
  // The portal is private: never index it (the marketing site is what should rank).
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export const viewport: Viewport = { themeColor: "#2E5428", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${brand.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
