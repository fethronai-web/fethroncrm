import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { CtaFooter } from "@/sections/CtaFooter";
import { LegalDoc } from "@/sections/LegalDoc";
import { Navbar } from "@/sections/Navbar";
import { PageHero } from "@/sections/PageHero";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy policy",
  description: "How Fethron collects, uses, shares and protects personal data, including children's data, under India's Digital Personal Data Protection Act, 2023.",
};


export default function PrivacyPage() {
  return (
    <main>
      <Navbar variant="solid" />
      <PageHero eyebrow="Legal" title="Privacy policy" subtitle="How we collect, use and protect personal data on this website and in Fethron CRM, in plain language." />
      <LegalDoc
        updated="8 December 2026"
        sections={[
          { id: "scope", title: "Who we are and what this covers", body: <>
            <p>This policy explains how <b>Fethron</b> ("we") handles personal data on crm.fethron.com and in the Fethron CRM service.</p>
            <ul>
              <li><b>Website visitors and demo requests:</b> Fethron decides how this data is used and is the <b>Data Fiduciary</b>.</li>
              <li><b>Data a school stores in Fethron CRM</b> (students, parents, staff, admissions, fees): the school is the Data Fiduciary, and Fethron processes that data only on the school's instructions as a <b>Data Processor</b>.</li>
            </ul>
          </> },
          { id: "collect", title: "Personal data we collect", body: <ul>
            <li><b>Contact details you give us:</b> name, school name, city, phone number and email when you request a demo, start a trial or contact support.</li>
            <li><b>Account data:</b> names, roles, login details and activity logs of school staff who use Fethron CRM.</li>
            <li><b>School data:</b> records the school enters, such as student and parent details, admissions, attendance, exams, fees and messages.</li>
            <li><b>Technical data:</b> device, browser, IP address and usage logs needed to keep the service secure and working.</li>
            <li><b>Payment data:</b> billing details. Card and UPI details are handled by our payment gateway; we do not store full card numbers.</li>
          </ul> },
          { id: "use", title: "How we use personal data", body: <ul>
            <li>To provide, maintain and support Fethron CRM for your school.</li>
            <li>To respond to demo requests, questions and support tickets.</li>
            <li>To send service messages such as receipts, security alerts and important updates.</li>
            <li>To keep the service secure, prevent misuse and meet legal obligations.</li>
            <li>To send product news, only where you have agreed. You can opt out at any time.</li>
          </ul> },
          { id: "basis", title: "Consent and legitimate uses", body: <p>We process personal data with your consent, or for legitimate uses permitted under the Digital Personal Data Protection Act, 2023 (for example, to provide a service you asked for or to comply with law). Where consent is the basis, you can withdraw it at any time; this does not affect processing already carried out.</p> },
          { id: "dpdp", title: "Children's data", body: <>
            <p>Schools use Fethron CRM to manage information about children (anyone under 18). Under the DPDP Act and Rules, processing a child's data generally requires <b>verifiable consent from a parent or lawful guardian</b>, subject to limited exemptions for educational institutions.</p>
            <ul>
              <li>Fethron CRM lets schools record parental consent with its purpose and date.</li>
              <li>Marketing consent is recorded separately from educational use.</li>
              <li>We do not track, profile or show targeted advertising to children, and we never use student data for advertising.</li>
            </ul>
          </> },
          { id: "sharing", title: "Who we share data with", body: <>
            <p>We do not sell personal data. We share it only with service providers who help us run Fethron CRM, under contracts that require them to protect it:</p>
            <ul>
              <li>Cloud hosting and backup providers</li>
              <li>Messaging providers (WhatsApp Business Platform by Meta, DLT-registered SMS providers, email delivery)</li>
              <li>Payment gateways chosen by the school for fee collection, and our own billing provider</li>
              <li>Customer support and analytics tools</li>
            </ul>
            <p>We may disclose data where required by law or by a lawful order of a court or government authority.</p>
          </> },
          { id: "storage", title: "Where data is stored", body: <p>School data in Fethron CRM is stored on servers in India. Some service providers, such as messaging platforms, may process limited data outside India where this is permitted under Indian law.</p> },
          { id: "security", title: "How we protect data", body: <p>We use encryption in transit and at rest, role-based access, audit logs, regular backups and security monitoring. See our <Link href="/security" className="text-forest-700 underline underline-offset-4">Security page</Link>. If a personal data breach occurs, we will notify the affected school and the Data Protection Board of India as required by law.</p> },
          { id: "retention", title: "How long we keep data", body: <ul>
            <li>School data is kept for as long as the school's account is active, and deleted or returned when the school asks or the contract ends, subject to legal requirements.</li>
            <li>Trial data is deleted 30 days after a trial ends unless the school subscribes.</li>
            <li>Demo request details are kept for up to 24 months unless you ask us to delete them sooner.</li>
          </ul> },
          { id: "rights", title: "Your rights", body: <>
            <p>Under the DPDP Act you can ask for a summary of your personal data and how it is processed; correction, completion, updating or erasure of your data; to withdraw consent; to nominate someone to exercise your rights; and to have grievances addressed.</p>
            <p>If your data was entered by a school (for example, as a parent), please contact the school first. We will help the school respond to your request.</p>
          </> },
          { id: "grievance", title: "Grievance redressal", body: <>
            <p>For questions or complaints about personal data, write to us at <a href={`mailto:${site.email}`} className="text-forest-700 underline underline-offset-4">{site.email}</a> with the subject "Data protection". Our grievance officer will handle your request.</p>
            <p>We will respond within the timelines set under the DPDP Rules. If you are not satisfied, you may approach the Data Protection Board of India.</p>
          </> },
          { id: "cookies", title: "Cookies", body: <p>This website uses only the cookies needed to run the site and measure basic usage. Fethron CRM uses secure session cookies to keep you signed in. We do not use cookies for advertising to children.</p> },
          { id: "changes", title: "Changes to this policy", body: <p>We may update this policy. We will post the new version here with a new date, and tell schools about significant changes by email.</p> },
          { id: "contact", title: "Contact", body: <p>Privacy questions: <a href={`mailto:${site.email}`} className="text-forest-700 underline underline-offset-4">{site.email}</a></p> },
        ]}
      />
      <CtaFooter />
    </main>
  );
}
