export interface FaqItem { q: string; a: string; featured?: boolean }
export interface FaqCategory { id: string; label: string; items: FaqItem[] }

export const FAQ_CATEGORIES: FaqCategory[] = [
  {
    id: "getting-started",
    label: "Getting started",
    items: [
      { q: "How long does setup take?", a: "Most schools are live within a week. Send us your Excel sheet or old ERP export and we import students and fee structures for free.", featured: true },
      { q: "Do we need to install anything?", a: "No. Fethron CRM runs in the browser on any phone, tablet or laptop. Staff and parents can add it to their home screen like an app." },
      { q: "Will you train our staff?", a: "Yes. Every plan includes live training for the office, teachers and counsellors, plus short video guides in Hindi and English." },
    ],
  },
  {
    id: "pricing",
    label: "Pricing & billing",
    items: [
      { q: "Can I pay monthly?", a: "Plans are billed yearly, which keeps the price low. Seed works out to about ₹1,667 a month.", featured: true },
      { q: "What happens after the 14-day trial?", a: "Pick a yearly plan to keep going. If you don't, your trial data stays exportable for 30 days, then it's deleted.", featured: true },
      { q: "Are prices inclusive of GST?", a: "No. Prices exclude 18% GST, which is added on the invoice." },
      { q: "What if we cross our student limit?", a: "Nothing stops working. We'll help you move to the plan that fits your school at renewal." },
    ],
  },
  {
    id: "admissions",
    label: "Admissions & leads",
    items: [
      { q: "How do Facebook leads reach the CRM?", a: "Connect your Facebook page once. Every lead form submission lands in the CRM instantly and can get an automatic WhatsApp reply within a minute.", featured: true },
      { q: "Do you run our ads?", a: "Yes. Bloom includes 3 months of Meta ads management every admission season, Enterprise covers the full season, and Seed schools can add the Admission Booster. Ad spend is paid to Meta directly." },
      { q: "Can we track walk-ins and phone calls?", a: "Yes. Add them from the quick-add bar in seconds, or import a list." },
    ],
  },
  {
    id: "parents",
    label: "Parents & WhatsApp",
    items: [
      { q: "Do parents need to download an app?", a: "No. Parents open everything from a WhatsApp link on any phone. They can add it to their home screen if they like.", featured: true },
      { q: "Is there a cost for WhatsApp messages?", a: "WhatsApp charges a small fee for each message a business sends. Every plan includes message credits, and you can top up any time." },
      { q: "Can messages go in Hindi?", a: "Yes. Templates can be in Hindi, English or both." },
    ],
  },
  {
    id: "data",
    label: "Data & security",
    items: [
      { q: "Is our school's data safe?", a: "Data is stored in India, access is role-based, and parental consent is recorded in line with India's DPDP Act. See our Security page for details.", featured: true },
      { q: "Who owns the data?", a: "Your school does. You can export everything in standard formats at any time." },
      { q: "Do you sell or use our data for ads?", a: "Never. Student and parent data is used only to run your school's account." },
    ],
  },
];

export const FEATURED_FAQ = FAQ_CATEGORIES.flatMap((c) => c.items.filter((i) => i.featured));
