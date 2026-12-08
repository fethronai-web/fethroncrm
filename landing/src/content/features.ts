import {
  Book02Icon, Facebook01Icon, Globe02Icon, RupeeIcon, UserMultiple02Icon, WhatsappIcon,
} from "@hugeicons/core-free-icons";
import type { StaticImageData } from "next/image";
import type { IconData } from "@/components/ui/Icon";
import academicsImg from "../../public/images/modules/academics.jpg";
import admissionsImg from "../../public/images/modules/admissions.jpg";
import feesImg from "../../public/images/modules/fees.jpg";
import leadsImg from "../../public/images/modules/leads.jpg";
import websiteImg from "../../public/images/modules/website.jpg";
import whatsappImg from "../../public/images/modules/whatsapp.jpg";

export interface FeatureModule {
  slug: string;
  name: string;
  icon: IconData;
  tagline: string;
  summary: string;
  image: StaticImageData;
  /** Lowest plan that includes it */
  plan: "Seed" | "Bloom" | "Enterprise";
  highlights: string[];
  sections: Array<{ title: string; body: string; points: string[] }>;
  faqs: Array<{ q: string; a: string }>;
}

export const FEATURES: FeatureModule[] = [
  {
    slug: "admissions-crm",
    name: "Admissions CRM",
    icon: UserMultiple02Icon,
    tagline: "Manage every admission enquiry in one place",
    summary: "One pipeline for every enquiry: who called, who visited, who needs a follow-up today, and which counsellor owns it.",
    image: admissionsImg,
    plan: "Seed",
    highlights: ["Visual pipeline from enquiry to admission", "Auto-assign leads to counsellors", "Follow-up reminders so no parent is forgotten", "Source and conversion reports"],
    sections: [
      {
        title: "Track every enquiry through clear stages",
        body: "Enquiries move through clear stages: New, Contacted, Visit booked, Visited, Offered, Fee paid, Admitted. Your team always knows what to do next.",
        points: ["Drag-free stage updates in one tap", "Lost reasons so you learn why parents chose another school", "Duplicate detection on parent mobile + child name"],
      },
      {
        title: "Assign leads to counsellors automatically",
        body: "Leads are assigned automatically by class or branch, and each counsellor sees their own list with today's follow-ups at the top.",
        points: ["Round-robin or rule-based assignment", "Call notes and history on every enquiry", "Overdue follow-ups highlighted"],
      },
      {
        title: "See which marketing brings admissions",
        body: "See where admissions really come from: Facebook, Google, your website, walk-ins or referrals. Spend next season's budget where it converts.",
        points: ["Enquiries and admissions by source", "Cost per admission when ads are connected", "Counsellor leaderboard"],
      },
    ],
    faqs: [
      { q: "Can we add walk-in and phone enquiries?", a: "Yes. Add them in seconds from the quick-add bar, or import a list from Excel." },
      { q: "Does every plan get the full CRM?", a: "Yes. Even Seed includes the complete admissions CRM with unlimited counsellor users." },
      { q: "Can we track RTE quota seats?", a: "Yes. Mark seat categories per class and track them separately in the pipeline." },
    ],
  },
  {
    slug: "lead-capture",
    name: "Facebook & Google leads",
    icon: Facebook01Icon,
    tagline: "Get Facebook and Google ad leads straight into your CRM",
    summary: "Connect your Facebook page and Google lead forms once. Every new lead arrives in the CRM instantly, with its campaign attached.",
    image: leadsImg,
    plan: "Seed",
    highlights: ["Meta Lead Ads sync", "Google Ads lead forms", "Website enquiry forms", "Campaign and ad name on every lead"],
    sections: [
      {
        title: "Sync Facebook and Instagram leads automatically",
        body: "Leads from Facebook and Instagram lead forms arrive in the CRM the moment a parent submits, so your team can call while interest is high.",
        points: ["One-time page connection", "Works for every form on the page", "Parent consent captured with the lead"],
      },
      {
        title: "Improve ads with real admission data",
        body: "When a lead becomes an admission, Fethron can tell Meta. Your campaigns learn to find more parents who actually enrol, not just fill forms.",
        points: ["Conversion events sent back to Meta", "Stage-level reporting per campaign", "Works with the Admission Booster add-on"],
      },
      {
        title: "Capture enquiries from your website",
        body: "Bloom and higher plans include a school website whose enquiry and admission forms post straight into the same pipeline.",
        points: ["Spam-filtered forms", "Class and branch fields", "Instant WhatsApp confirmation to the parent"],
      },
    ],
    faqs: [
      { q: "Do we need a developer to connect Facebook?", a: "No. You log in with Facebook once and pick your page. We handle the rest." },
      { q: "Will old leads come in too?", a: "New leads sync automatically. Older leads can be imported from a CSV export." },
      { q: "Do you run the ads for us?", a: "Yes. Bloom includes 3 months of Meta ads management every admission season, Enterprise covers the full season, and Seed schools can add the Admission Booster. Ad spend is paid to Meta directly." },
    ],
  },
  {
    slug: "whatsapp",
    name: "WhatsApp messaging",
    icon: WhatsappIcon,
    tagline: "Message parents on WhatsApp automatically",
    summary: "Automatic WhatsApp replies to new enquiries, fee reminders, notices and report cards, in Hindi or English.",
    image: whatsappImg,
    plan: "Seed",
    highlights: ["Instant reply to new enquiries", "Fee reminders with a UPI link", "Notices and holiday alerts", "Hindi and English templates"],
    sections: [
      {
        title: "Reply to new enquiries instantly",
        body: "Parents enquire at several schools at once. Fethron sends a warm reply within a minute, with visit slots, while other schools are still checking their inbox.",
        points: ["Template messages approved for WhatsApp Business", "Visit booking buttons", "Hand-over to a counsellor anytime"],
      },
      {
        title: "Send notices and alerts to parents",
        body: "WhatsApp is where parents already are. Send absence alerts, circulars and report-card links without paper or SMS.",
        points: ["Broadcast by class or section", "Delivery and read status", "Opt-out handling built in"],
      },
      {
        title: "See what happened to every message",
        body: "Know which parents received and read each message, and follow up only where it matters.",
        points: ["Delivered and read status", "Message history for every family", "Low-credit alerts before you run out"],
      },
    ],
    faqs: [
      { q: "Do we need a separate WhatsApp number?", a: "We recommend a dedicated school number for the WhatsApp Business Platform. We help you set it up." },
      { q: "Can parents reply?", a: "Yes. Replies show up in the CRM conversation, and your team can respond from there." },
      { q: "Is there a cost for messages?", a: "WhatsApp charges a small fee per business-initiated message. Every plan includes message credits, and you can top up any time." },
    ],
  },
  {
    slug: "fees",
    name: "Fees & payments",
    icon: RupeeIcon,
    tagline: "Collect school fees online, on time",
    summary: "Fee structures, instalments, concessions and late fines, with gentle WhatsApp reminders and UPI payment links.",
    image: feesImg,
    plan: "Seed",
    highlights: ["Fee plans with instalments", "WhatsApp dues reminders", "UPI and card payments", "Live defaulter list"],
    sections: [
      {
        title: "Set up fee structures once",
        body: "Create fee structures by class, add sibling discounts and scholarships, and let Fethron generate dues for every student automatically.",
        points: ["Instalments and due dates", "Concessions and late fines", "Transport fee by route"],
      },
      {
        title: "Automatic reminders with payment links",
        body: "Parents get a friendly WhatsApp reminder with a UPI link before and after the due date. Receipts arrive automatically when they pay.",
        points: ["Configurable reminder schedule", "Payment link on every reminder", "Digital receipts with your school letterhead"],
      },
      {
        title: "Live view of collections and dues",
        body: "Today's collection, pending dues by class and a defaulter list you can act on, all updated the moment money arrives.",
        points: ["Cash and cheque entry too", "Tally-friendly exports", "Fees paid directly to your school's account"],
      },
    ],
    faqs: [
      { q: "Does the money come to Fethron?", a: "No. Payments go directly to your school's own payment-gateway account." },
      { q: "Can we record cash payments?", a: "Yes. Cash, cheque and bank transfers can be recorded with receipts." },
      { q: "Are online payments in Seed?", a: "Yes. Every plan includes online UPI fee payments with instant receipts." },
    ],
  },
  {
    slug: "academics",
    name: "Attendance & report cards",
    icon: Book02Icon,
    tagline: "Manage attendance, exams and report cards",
    summary: "Daily attendance with absence alerts, exams and marks entry, and report cards for CBSE and State boards.",
    image: academicsImg,
    plan: "Seed",
    highlights: ["Quick daily attendance on any phone", "Absence alerts to parents", "Marks entry and grading", "CBSE, State board and NEP report cards"],
    sections: [
      {
        title: "Daily attendance with absence alerts",
        body: "Teachers mark attendance from any phone, even on a weak connection. Parents of absent students get a WhatsApp alert automatically.",
        points: ["Works offline and syncs later", "Period-wise or daily", "Monthly reports per class"],
      },
      {
        title: "Exams, marks entry and grading",
        body: "Create exams, enter marks subject by subject, and let Fethron calculate grades using your board's scheme.",
        points: ["Custom grading schemes", "Co-scholastic areas", "Result analysis by class and subject"],
      },
      {
        title: "Report cards for CBSE and State boards",
        body: "Generate print-ready report cards for the whole class, and share them with parents as a WhatsApp link.",
        points: ["CBSE and State board formats", "NEP Holistic Progress Card ready", "APAAR ID on student records"],
      },
    ],
    faqs: [
      { q: "Can we use our existing report-card design?", a: "Yes. Send us your format and we set it up during onboarding." },
      { q: "Do teachers need laptops?", a: "No. Everything works on a basic Android phone in the browser." },
      { q: "Is biometric attendance supported?", a: "Biometric and RFID devices can be connected on the Group plan." },
    ],
  },
  {
    slug: "website",
    name: "School website",
    icon: Globe02Icon,
    tagline: "A professional website for your school",
    summary: "A fast, mobile-friendly school website with your own domain, connected to the admissions CRM.",
    image: websiteImg,
    plan: "Bloom",
    highlights: ["Your own domain", "Online admission form", "Gallery, notices and events", "CBSE mandatory disclosure page"],
    sections: [
      {
        title: "Designed for mobile first",
        body: "Most parents will see your website on a phone. Every page loads fast and looks great on small screens.",
        points: ["Mobile-first themes", "Fast loading on 4G", "Hindi and English content"],
      },
      {
        title: "Admission forms connected to your CRM",
        body: "Enquiry and admission forms post straight into the CRM, so no enquiry gets lost in an email inbox.",
        points: ["Online admission form with documents", "Instant WhatsApp confirmation", "Spam protection"],
      },
      {
        title: "Easy updates by your own staff",
        body: "Post notices, events and gallery photos yourself in minutes. We host and maintain everything.",
        points: ["Simple editor", "Free SSL and hosting", "Search-friendly pages"],
      },
    ],
    faqs: [
      { q: "Can we keep our current domain?", a: "Yes. Point your domain to Fethron and we handle SSL and hosting." },
      { q: "Is the website in Seed?", a: "No. The website starts from Bloom. Seed covers the full CRM and school management." },
      { q: "Can we update it ourselves?", a: "Yes. Notices, events, gallery and pages can be edited from the CRM." },
    ],
  },
];

export const featureBySlug = (slug: string) => FEATURES.find((f) => f.slug === slug);
