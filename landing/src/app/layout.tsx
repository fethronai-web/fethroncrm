import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito, Outfit } from "next/font/google";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/seo/JsonLd";
import { SupportBot } from "@/components/support/SupportBot";
import { ImageWarmup } from "@/components/ui/ImageWarmup";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { organizationLd, websiteLd } from "@/lib/seo";
import { StickyHeader } from "@/sections/StickyHeader";
import { indexable, site } from "@/lib/site";
import "./globals.css";

const brand = Outfit({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-brand-src", display: "swap" });
const body = Nunito({ subsets: ["latin"], variable: "--font-body-src", display: "swap" });
const hindi = Baloo_2({ subsets: ["devanagari"], weight: ["500", "600"], variable: "--font-hindi-src", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Fethron CRM: the all-in-one CRM built for schools", template: "%s · Fethron CRM" },
  description:
    "Admissions CRM and school management software for Indian schools: Facebook & Google lead capture, WhatsApp follow-ups, online fee collection, attendance and report cards. From ₹1,667/month with a 14-day free trial.",
  applicationName: "Fethron CRM",
  category: "education software",
  creator: "Fethron",
  publisher: "Fethron",
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: "Fethron CRM", locale: "en_IN", url: "/" },
  twitter: { card: "summary_large_image" },
  robots: indexable
    ? { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }
    : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#F3F1E8", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${brand.variable} ${body.variable} ${hindi.variable}`}>
      <body>
        <StickyHeader />
        <SmoothScroll>{children}</SmoothScroll>
        <SupportBot />
        <ImageWarmup />
        <JsonLd data={[organizationLd(), websiteLd()]} />
      </body>
    </html>
  );
}
