import type { Metadata } from "next";
import { site } from "@/lib/site";
import { CtaFooter } from "@/sections/CtaFooter";
import { LegalDoc } from "@/sections/LegalDoc";
import { Navbar } from "@/sections/Navbar";
import { PageHero } from "@/sections/PageHero";

export const metadata: Metadata = {
  alternates: { canonical: "/refund-policy" },
  title: "Cancellation & refund policy",
  description: "Fethron CRM offers a 14-day free trial, so payments are non-refundable. How cancellation works, and what happens with duplicate or failed payments.",
};

const a = "text-forest-700 underline underline-offset-4";

export default function RefundPolicyPage() {
  return (
    <main>
      <Navbar variant="solid" />
      <PageHero eyebrow="Legal" title="Cancellation & refund policy" subtitle="Try everything free for 14 days first. Once you pay, the plan is yours for the full year." />
      <LegalDoc
        updated="8 December 2026"
        sections={[
          { id: "trial", title: "Try before you pay", body: <p>Every school gets a <b>14-day free trial</b> with no payment details required, so you can test Fethron CRM with your own data before deciding. If you don't subscribe, the trial simply ends and nothing is charged.</p> },
          { id: "no-refunds", title: "No refunds", body: <>
            <p>Because the free trial lets you evaluate the Service fully before paying, <b>all payments are final and non-refundable</b>. This includes:</p>
            <ul>
              <li>Yearly plan fees, including renewals</li>
              <li>Add-ons and services such as the Admission Booster, ads management and the branded web app</li>
              <li>WhatsApp and SMS message credits</li>
            </ul>
          </> },
          { id: "cancel", title: "Cancelling your plan", body: <ul>
            <li>You can cancel at any time from your account or by emailing us.</li>
            <li>Your plan stays active until the end of the year you have paid for.</li>
            <li>To avoid a renewal charge, cancel before your renewal date.</li>
            <li>You can export all your data before your plan ends.</li>
          </ul> },
          { id: "ad-spend", title: "Ad spend", body: <p>For managed ad campaigns, ad spend is paid by the school directly to Meta or Google and is governed by their own policies.</p> },
          { id: "errors", title: "Duplicate or failed payments", body: <p>If you were charged twice for the same invoice, or money was deducted for a payment that failed, we will return the extra amount in full to the original payment method, usually within 7 working days of confirming it.</p> },
          { id: "contact", title: "Contact", body: <p>Billing questions: <a className={a} href={`mailto:${site.email}`}>{site.email}</a>.</p> },
        ]}
      />
      <CtaFooter />
    </main>
  );
}
