import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { CtaFooter } from "@/sections/CtaFooter";
import { LegalDoc } from "@/sections/LegalDoc";
import { Navbar } from "@/sections/Navbar";
import { PageHero } from "@/sections/PageHero";

export const metadata: Metadata = {
  alternates: { canonical: "/terms" },
  title: "Terms of service",
  description: "The terms for using Fethron CRM: trial, yearly plans, billing, data ownership, acceptable use, liability and governing law.",
};

const a = "text-forest-700 underline underline-offset-4";

export default function TermsPage() {
  return (
    <main>
      <Navbar variant="solid" />
      <PageHero eyebrow="Legal" title="Terms of service" subtitle="The agreement between your school and Fethron for using Fethron CRM." />
      <LegalDoc
        updated="8 December 2026"
        sections={[
          { id: "acceptance", title: "Acceptance", body: <p>These terms form an agreement between <b>Fethron</b> and the school or organisation that signs up ("you"). By starting a trial or subscribing, you confirm you are authorised to accept them on behalf of your school.</p> },
          { id: "definitions", title: "Definitions", body: <ul>
            <li><b>Service:</b> Fethron CRM, including the web app, websites built with it, and related support.</li>
            <li><b>Customer Data:</b> data you or your users enter into the Service, including student, parent and staff data.</li>
            <li><b>Users:</b> people you allow to use the Service, such as staff, teachers and parents.</li>
          </ul> },
          { id: "accounts", title: "Accounts and users", body: <ul>
            <li>You are responsible for your users, their access levels and keeping login details secure.</li>
            <li>Tell us promptly at <a className={a} href={`mailto:${site.email}`}>{site.email}</a> if you suspect unauthorised access.</li>
          </ul> },
          { id: "trial", title: "Free trial", body: <p>New schools get a 14-day free trial without payment details. Trial data is deleted 30 days after the trial ends unless you subscribe. Features available during the trial may differ from your chosen plan.</p> },
          { id: "billing", title: "Plans, billing and taxes", body: <ul>
            <li>Plans are billed <b>yearly in advance</b>. Prices are in Indian rupees and exclude GST, which is added to the invoice.</li>
            <li>Active students above your plan's limit are billed at the published rate at renewal.</li>
            <li>WhatsApp and SMS messages are charged at the provider's rates, from your message credits.</li>
            <li>For managed ad campaigns, ad spend is paid by you directly to the ad platform and is not part of our fees.</li>
          </ul> },
          { id: "renewal", title: "Renewal and price changes", body: <p>Subscriptions renew for another year unless cancelled before the renewal date. If you renew on time, your price stays the same for the next year. We will give at least 30 days' notice of any price change at renewal.</p> },
          { id: "refunds", title: "Cancellation and refunds", body: <p>Because every school gets a 14-day free trial before paying, <b>payments are non-refundable</b>. You can cancel at any time and keep using the Service until the end of the paid year. See our <Link className={a} href="/refund-policy">Cancellation &amp; refund policy</Link>.</p> },
          { id: "data", title: "Customer Data", body: <ul>
            <li>You own your Customer Data. We process it only to provide the Service and as described in our <Link className={a} href="/privacy">privacy policy</Link>.</li>
            <li>You are responsible for having the right to collect and use it, including parental consent where required by law.</li>
            <li>You can export your data at any time. After termination, data is available for export for 30 days and then deleted, unless the law requires otherwise.</li>
          </ul> },
          { id: "use", title: "Acceptable use", body: <ul>
            <li>Use the Service only for your school's lawful purposes.</li>
            <li>Do not send messages to parents who have not opted in, or send spam.</li>
            <li>Do not upload unlawful content, attempt to break security, or reverse-engineer the Service.</li>
          </ul> },
          { id: "third-party", title: "Third-party services", body: <p>Some features depend on third parties such as Meta (WhatsApp, Facebook, Instagram), Google and payment gateways. Their own terms apply to your use of them, and we are not responsible for their availability or decisions, such as ad or template approvals.</p> },
          { id: "ip", title: "Intellectual property", body: <p>Fethron owns the Service, its software and design. You receive a non-exclusive, non-transferable right to use it during your subscription. Your logo, content and Customer Data remain yours.</p> },
          { id: "confidentiality", title: "Confidentiality", body: <p>Each party will keep the other's confidential information private and use it only to perform this agreement.</p> },
          { id: "availability", title: "Availability and support", body: <p>We aim to keep the Service available at all times, excluding planned maintenance, which we will announce in advance where possible. Support channels depend on your plan.</p> },
          { id: "warranty", title: "Warranties and disclaimers", body: <p>We will provide the Service with reasonable skill and care. Apart from that, the Service is provided "as is", and we do not guarantee particular results such as a number of admissions or leads.</p> },
          { id: "liability", title: "Limitation of liability", body: <p>To the extent permitted by law, Fethron's total liability for any claim relating to the Service is limited to the fees you paid in the 12 months before the claim. Neither party is liable for indirect or consequential losses, such as loss of profit.</p> },
          { id: "indemnity", title: "Indemnity", body: <p>You will indemnify Fethron against claims arising from your misuse of the Service or from Customer Data you collected without the necessary rights or consent.</p> },
          { id: "termination", title: "Suspension and termination", body: <p>We may suspend access for unpaid invoices after notice, or immediately for serious misuse or security risks. Either party may terminate for material breach not fixed within 30 days of written notice.</p> },
          { id: "law", title: "Governing law and disputes", body: <p>These terms are governed by the laws of India. The parties will first try to resolve disputes amicably. Unresolved disputes will be referred to arbitration under the Arbitration and Conciliation Act, 1996, with the seat of arbitration in the city of Fethron's registered office.</p> },
          { id: "force-majeure", title: "Force majeure", body: <p>Neither party is liable for delays caused by events beyond its reasonable control, such as natural disasters, network outages or government action.</p> },
          { id: "changes", title: "Changes to these terms", body: <p>We may update these terms. We will notify schools of material changes at least 30 days in advance. Continuing to use the Service after that means you accept the updated terms.</p> },
          { id: "contact", title: "Contact", body: <p>Questions about these terms: <a className={a} href={`mailto:${site.email}`}>{site.email}</a>.</p> },
        ]}
      />
      <CtaFooter />
    </main>
  );
}
