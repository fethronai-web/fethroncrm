import type { StaticImageData } from "next/image";
import admissionCalendar from "../../public/images/blog/admission-calendar.jpg";
import apaar from "../../public/images/blog/apaar.jpg";
import dpdp from "../../public/images/blog/dpdp.jpg";
import erpGuide from "../../public/images/blog/erp-guide.jpg";
import facebookAds from "../../public/images/blog/facebook-ads.jpg";
import feeReminders from "../../public/images/blog/fee-reminders.jpg";
import increaseAdmissions from "../../public/images/blog/increase-admissions.jpg";
import replyFirst from "../../public/images/blog/reply-first.jpg";

/** Rich article blocks: rendered by sections/blog/ArticleBlocks.tsx */
export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: Array<{ title: string; text: string }> }
  | { type: "checklist"; items: string[] }
  | { type: "tip"; text: string }
  | { type: "warn"; text: string }
  | { type: "quote"; text: string; by?: string }
  | { type: "table"; head: string[]; rows: string[][]; caption?: string }
  | { type: "stats"; items: Array<{ value: string; label: string }> }
  | { type: "timeline"; items: Array<{ when: string; title: string; text: string }> }
  | { type: "image"; src: StaticImageData; alt: string; caption?: string };

export const BLOG_CATEGORIES = ["All", "Admissions", "Marketing", "Fees", "Communication", "Compliance", "Guides"] as const;
export type Category = Exclude<(typeof BLOG_CATEGORIES)[number], "All">;

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  cover: StaticImageData;
  date: string; // ISO
  readMins: number;
  author: string;
  takeaways: string[];
  blocks: Block[];
  sources?: Array<{ label: string; url: string }>;
}

const AUTHOR = "Fethron Editorial Team";

export const POSTS: Post[] = [
  // ───────────────────────────────────────────────────────────── 1
  {
    slug: "how-to-increase-school-admissions",
    title: "How to increase school admissions: 15 proven strategies for 2027",
    excerpt: "A practical, season-long playbook for private schools: get found by the right parents, turn enquiries into visits, and turn visits into admissions.",
    category: "Admissions",
    cover: increaseAdmissions,
    date: "2026-12-05",
    readMins: 12,
    author: AUTHOR,
    takeaways: [
      "Most admissions are won by speed and follow-up, not by ad spend alone.",
      "Plan backwards from April: the busiest enquiry months are usually October to March.",
      "Track the source of every admission so next year's budget goes where it works.",
    ],
    blocks: [
      { type: "p", text: "For a growing private school, admissions decide almost everything: fee income, teacher hiring, even which new facilities you can afford. Yet many schools still run admissions from a paper register, an Excel sheet and a few WhatsApp groups. Enquiries get missed, follow-ups depend on memory, and nobody knows which marketing actually worked." },
      { type: "p", text: "This guide covers 15 strategies in the order a parent experiences your school: finding you, enquiring, visiting and finally enrolling. You don't need all of them on day one. Start with the ones that fix your biggest leak." },
      { type: "h2", id: "numbers", text: "Start with the numbers you already have" },
      { type: "p", text: "Before spending on ads, look at last season. Even rough numbers tell you where admissions are being lost." },
      {
        type: "table",
        head: ["Number", "Why it matters", "Where to find it"],
        rows: [
          ["Total enquiries", "Shows how well people find you", "Register, call log, WhatsApp"],
          ["Campus visits", "Shows how well you follow up", "Visitor book, counsellor notes"],
          ["Admissions", "Your real result", "Fee records"],
          ["Source of each admission", "Shows which marketing works", "Ask every new parent"],
        ],
        caption: "If visits are low compared with enquiries, fix follow-up before spending more on ads.",
      },
      { type: "h2", id: "get-found", text: "Part 1: Get found by the right parents" },
      {
        type: "steps",
        items: [
          { title: "Complete your Google Business Profile", text: "Add real photos of classrooms, labs and transport, correct timings and a phone number that is answered. Reply politely to every review. Many parents search \"schools near me\" before anything else." },
          { title: "Make your website work on phones", text: "Most parents will see your site on a phone. Put the admission enquiry form, fee range and location on the first screen." },
          { title: "Run local Facebook and Instagram lead ads", text: "Target parents within a realistic travel radius, not the whole city. Our step-by-step guide covers setup, budget and measurement." },
          { title: "Turn happy parents into referrals", text: "Ask satisfied parents to recommend you, and make it easy with a short WhatsApp message they can forward." },
          { title: "Stay visible offline", text: "Banners near pre-schools and housing societies, local newspaper inserts and community events still work in smaller towns. Add a phone number and a QR code that opens your enquiry form." },
        ],
      },
      { type: "h2", id: "enquiry-to-visit", text: "Part 2: Turn enquiries into campus visits" },
      {
        type: "steps",
        items: [
          { title: "Reply within minutes", text: "Parents usually enquire at several schools the same evening. The school that replies first, warmly, often gets the visit." },
          { title: "Offer specific visit slots", text: "\"Would Saturday 10:30 or Sunday 11:00 suit you?\" works better than \"When would you like to visit?\"." },
          { title: "Give every enquiry an owner", text: "Assign each enquiry to one counsellor, so it never falls between two desks." },
          { title: "Follow up on a fixed schedule", text: "Use a simple cadence (below) so follow-up doesn't depend on memory." },
          { title: "Answer fee questions honestly and early", text: "Share the fee range upfront. Parents who aren't a fit leave early, and those who stay are more serious." },
        ],
      },
      {
        type: "table",
        head: ["When", "Action"],
        rows: [
          ["Within minutes", "WhatsApp reply with visit slots"],
          ["Same day", "Counsellor call"],
          ["Day 3", "Share a short video tour or photos"],
          ["Day 7", "Second call; invite to an open day"],
          ["Day 14", "Final check-in; mark as lost with a reason if not interested"],
        ],
        caption: "A follow-up cadence most schools can run without extra staff.",
      },
      { type: "h2", id: "visit", text: "Part 3: Make the campus visit count" },
      {
        type: "steps",
        items: [
          { title: "Plan the visit route", text: "Show the spaces parents care about: classrooms, safety, transport, toilets and the activity areas. Keep it to 30 minutes." },
          { title: "Let parents meet a teacher", text: "A five-minute chat with a class teacher builds more trust than any brochure." },
          { title: "Send a thank-you the same day", text: "Summarise what they saw, the fee details and the next step on WhatsApp." },
        ],
      },
      { type: "h2", id: "close", text: "Part 4: Close the admission and learn from it" },
      {
        type: "steps",
        items: [
          { title: "Make admission and payment easy", text: "Online forms, document upload and UPI payment remove the last bit of friction." },
          { title: "Review every month, and after the season", text: "Which sources brought families who actually enrolled? Move next year's budget towards them." },
        ],
      },
      { type: "h2", id: "season", text: "Your admission season at a glance" },
      { type: "image", src: admissionCalendar, alt: "Wall calendar with admission season dates circled", caption: "Plan backwards from the session start in April." },
      {
        type: "timeline",
        items: [
          { when: "Oct – Nov", title: "Prepare", text: "Refresh the website and form, clean last year's enquiry list, plan ad budget and creatives." },
          { when: "Dec – Jan", title: "Peak enquiries", text: "Run lead ads, hold weekend open days, follow up daily." },
          { when: "Feb – Mar", title: "Convert", text: "Send offers and fee details, follow up with families who visited, collect admission fees online." },
          { when: "Apr", title: "Review", text: "Compare sources, counsellors and costs. Write down what to repeat next year." },
        ],
      },
      { type: "h2", id: "checklist", text: "Quick checklist" },
      {
        type: "checklist",
        items: [
          "Google Business Profile complete with photos and reviews",
          "Mobile-friendly website with an enquiry form",
          "Every enquiry replied to within an hour",
          "Every enquiry assigned to a counsellor",
          "A written follow-up schedule",
          "Source recorded for every admission",
        ],
      },
      { type: "tip", text: "Fethron CRM handles the second half of this list for you: instant WhatsApp replies, counsellor assignment, follow-up reminders and source reports. Try it free for 14 days." },
    ],
  },
  // ───────────────────────────────────────────────────────────── 2
  {
    slug: "facebook-ads-for-school-admissions",
    title: "Facebook & Instagram ads for school admissions: a step-by-step guide",
    excerpt: "How to set up a Meta lead campaign that brings real enquiries from parents near your school, what it should cost, and how to measure it properly.",
    category: "Marketing",
    cover: facebookAds,
    date: "2026-12-02",
    readMins: 11,
    author: AUTHOR,
    takeaways: [
      "Target parents within a realistic travel radius, never children.",
      "Use an instant form with one qualifying question and a consent checkbox.",
      "Judge campaigns by cost per admission, not cost per lead.",
    ],
    blocks: [
      { type: "p", text: "In Tier-2 and Tier-3 towns, Facebook and Instagram are where most parents spend time on their phones. A small, well-targeted lead campaign during admission season can fill your enquiry list for a fraction of what newspaper ads cost. But badly set up campaigns burn money on leads who never pick up the phone." },
      { type: "h2", id: "before", text: "Before you spend a rupee" },
      {
        type: "checklist",
        items: [
          "A Facebook Page with real photos, timings and a working phone number",
          "A Meta Business account and an ad account you control (not only your agency)",
          "A clear message: which classes are open and why parents should choose you",
          "Someone ready to call new leads within the hour",
          "A privacy notice link for your lead form",
        ],
      },
      { type: "h2", id: "setup", text: "Step-by-step setup" },
      {
        type: "steps",
        items: [
          { title: "Choose the Leads objective", text: "In Ads Manager, create a campaign with the Leads objective and select instant forms, so parents can enquire without leaving the app." },
          { title: "Set a realistic location", text: "Use a radius around your campus, usually 5 to 15 km, that matches how far families actually travel. Exclude areas you can't serve with transport." },
          { title: "Target adults only", text: "Admission ads should reach parents, roughly 25 to 50 years old. Never target children; it is against good practice and creates data-protection risk." },
          { title: "Start with a modest budget", text: "Run for 3 to 4 weeks before judging results, so the campaign has time to learn." },
          { title: "Build a short instant form", text: "Ask for the parent's name, mobile number and the class they want. Add one qualifying question and a consent checkbox linked to your privacy notice. Choose the higher-intent form type if offered." },
          { title: "Use real, local creative", text: "Real photos of your classrooms, teachers and events beat stock images. Make Hindi and English versions." },
          { title: "Connect leads to your CRM", text: "Downloading CSV files every morning means slow replies. Connect the form so every lead arrives instantly and gets a reply." },
        ],
      },
      { type: "h2", id: "budget", text: "Setting a sensible budget" },
      { type: "p", text: "Costs vary a lot by city, class and competition, so there is no single right number. Start with a modest monthly budget, let the campaign run for three to four weeks, and then decide based on how many families visited and enrolled, not on how many forms were filled." },
      {
        type: "stats",
        items: [
          { value: "5–15 km", label: "Radius most schools should target" },
          { value: "3–4 weeks", label: "Learning period before judging a campaign" },
          { value: "1 hour", label: "Target time to call every new lead" },
        ],
      },
      { type: "h2", id: "creative", text: "Ad creative that works for schools" },
      {
        type: "list",
        items: [
          "A 15–30 second video walk-through of your campus",
          "A teacher or principal speaking for 20 seconds about what makes the school different",
          "Clear text: \"Admissions open for Nursery to Class 9, 2027–28\"",
          "Your location and one strong reason to visit (transport, results, activities)",
        ],
      },
      { type: "h2", id: "mistakes", text: "Common mistakes to avoid" },
      {
        type: "list",
        items: [
          "Targeting the whole city instead of your catchment area",
          "Long forms with five or more questions",
          "No one calling leads until the next day",
          "Letting an agency own the ad account",
          "Judging success by cost per lead instead of admissions",
        ],
      },
      { type: "warn", text: "A cheap lead that never visits is expensive. Always track campaigns through to campus visits and admissions before increasing budget." },
      { type: "h2", id: "measure", text: "Measure what matters" },
      {
        type: "table",
        head: ["Metric", "What it tells you"],
        rows: [
          ["Cost per lead", "How efficiently ads find parents"],
          ["Contact rate", "How fast your team responds"],
          ["Visit rate", "Whether leads are genuinely interested"],
          ["Cost per admission", "The number that decides your budget"],
        ],
      },
    ],
    sources: [
      { label: "Inqrise: Facebook lead ads for schools in India", url: "https://inqrise.in/blog/facebook-lead-ads-education-india-guide/" },
    ],
  },
  // ───────────────────────────────────────────────────────────── 3
  {
    slug: "reduce-late-school-fee-payments",
    title: "How to reduce late fee payments: a WhatsApp reminder playbook",
    excerpt: "A polite, predictable reminder schedule, ready-to-use message templates in English and Hindi, and the payment setup that makes paying effortless.",
    category: "Fees",
    cover: feeReminders,
    date: "2026-11-20",
    readMins: 9,
    author: AUTHOR,
    takeaways: [
      "Most late payments come from forgetfulness and inconvenience, not refusal.",
      "A fixed reminder schedule with a one-tap UPI link fixes most of them.",
      "Never shame parents publicly; keep every message private and respectful.",
    ],
    blocks: [
      { type: "p", text: "Ask any school accountant about their hardest week and the answer is usually the one after a fee due date: phone calls, awkward conversations and a register full of pending dues. The good news is that most late payments aren't refusals. Parents forget, lose the fee slip, or find it inconvenient to visit the office." },
      { type: "h2", id: "why", text: "Why parents pay late" },
      {
        type: "list",
        items: [
          "They simply forgot the due date",
          "Paying means a trip to the school or the bank",
          "Salary arrives after the due date",
          "They aren't sure of the exact amount after concessions or fines",
        ],
      },
      { type: "h2", id: "schedule", text: "A reminder schedule that feels fair" },
      {
        type: "timeline",
        items: [
          { when: "7 days before", title: "Friendly heads-up", text: "Amount, due date and a payment link." },
          { when: "Due date", title: "Gentle reminder", text: "Same details, with the UPI link on top." },
          { when: "3 days after", title: "Polite follow-up", text: "Mention any late fine clearly and kindly." },
          { when: "10 days after", title: "Personal note", text: "Let the parent know the office will call to help." },
          { when: "20 days after", title: "Office call", text: "A respectful call to understand the situation and offer instalments if needed." },
        ],
      },
      { type: "h2", id: "templates", text: "Message templates you can copy" },
      { type: "quote", text: "Hello Mrs. Verma, this is Sunrise Public School. Riya's Term 2 fee of ₹6,500 is due on 10 January. You can pay securely with UPI here: [link]. Thank you!", by: "Before the due date" },
      { type: "quote", text: "नमस्ते वर्मा जी, सनराइज़ पब्लिक स्कूल की ओर से। रिया की दूसरी तिमाही की फ़ीस ₹6,500 आज देय है। आप यहाँ UPI से भुगतान कर सकते हैं: [link]। धन्यवाद!", by: "On the due date (Hindi)" },
      { type: "quote", text: "Thank you, Mrs. Verma. We've received ₹6,500 for Riya's Term 2 fee. Your receipt: [link].", by: "Payment received" },
      { type: "h2", id: "payment", text: "Make paying effortless" },
      {
        type: "table",
        head: ["Method", "Cost to the school", "Notes"],
        rows: [
          ["UPI", "No MDR on standard UPI payments; your gateway may charge a platform fee", "Fastest for parents; works on any phone"],
          ["Cards / net banking", "Typically around 2% + GST with payment gateways", "Useful for larger annual payments"],
          ["Cash / cheque", "No fee", "Needs manual entry and reconciliation"],
        ],
        caption: "Check current pricing with your payment gateway before deciding.",
      },
      { type: "h2", id: "office", text: "Give your office a live view" },
      { type: "p", text: "A defaulter list that updates the moment a payment arrives means your accountant calls only the families who still need a nudge, and never calls a parent who paid this morning." },
      { type: "warn", text: "Never share defaulter names in class groups or with students. Keep every reminder private, respectful and limited to the parent." },
      { type: "h2", id: "checklist", text: "Setup checklist" },
      {
        type: "checklist",
        items: [
          "Fee structure with instalments and due dates entered once",
          "Reminder schedule configured",
          "UPI payment link on every reminder",
          "Automatic receipts after payment",
          "Live defaulter list for the office",
        ],
      },
    ],
    sources: [
      { label: "Razorpay: payment gateway pricing for schools", url: "https://razorpay.com/blog/payment-gateway-pricing-for-schools-edtech-ngos-and-government-bodies-in-india/" },
    ],
  },
  // ───────────────────────────────────────────────────────────── 4
  {
    slug: "dpdp-act-for-schools",
    title: "DPDP Act 2023 for schools: a practical compliance guide",
    excerpt: "What India's Digital Personal Data Protection Act and the 2025 Rules mean for student and parent data, the timeline, and a step-by-step plan for schools.",
    category: "Compliance",
    cover: dpdp,
    date: "2026-11-12",
    readMins: 12,
    author: AUTHOR,
    takeaways: [
      "The DPDP Rules were notified on 13 November 2025 and apply in phases; most duties are expected from around May 2027.",
      "Processing a child's data generally needs verifiable consent from a parent or guardian, with a narrow exemption for schools.",
      "Start now: privacy notice, consent records, role-based access and a breach plan.",
    ],
    blocks: [
      { type: "warn", text: "This guide is general information, not legal advice. Laws and timelines can change; please confirm specifics with your legal adviser and the official notifications." },
      { type: "p", text: "Schools hold some of the most sensitive personal data in any community: children's names, dates of birth, photos, health notes, parents' phone numbers and fee records. India's Digital Personal Data Protection (DPDP) Act, 2023, together with the DPDP Rules notified in November 2025, sets out how this data must be handled." },
      { type: "h2", id: "timeline", text: "The timeline" },
      {
        type: "timeline",
        items: [
          { when: "Aug 2023", title: "DPDP Act passed", text: "The Act sets the framework for processing digital personal data in India." },
          { when: "13 Nov 2025", title: "DPDP Rules notified", text: "The Rules (G.S.R. 846(E)) were notified with a phased commencement over about 18 months." },
          { when: "Nov 2026", title: "Consent Manager provisions", text: "Registration framework for Consent Managers comes into effect." },
          { when: "~May 2027", title: "Main obligations", text: "Most substantive duties, including those on children's data, are expected to apply. MeitY has consulted on shortening the timeline, so keep watch." },
        ],
      },
      { type: "h2", id: "terms", text: "Key terms in plain language" },
      {
        type: "table",
        head: ["Term", "What it means for a school"],
        rows: [
          ["Data Principal", "The person the data is about. For a child, the parent or lawful guardian acts on their behalf."],
          ["Data Fiduciary", "Your school: you decide why and how data is used."],
          ["Data Processor", "Vendors who process data for you, such as your school software or SMS provider."],
          ["Consent Manager", "A registered platform that helps people give and withdraw consent."],
          ["Data Protection Board", "The authority that handles complaints and penalties."],
        ],
      },
      { type: "h2", id: "children", text: "Children's data" },
      { type: "p", text: "Under the Act, a child is anyone under 18. Before processing a child's personal data, the school generally needs verifiable consent from a parent or lawful guardian. The Rules allow this to be done using reliable identity details the school already holds, or details the parent provides." },
      { type: "p", text: "The Act also restricts tracking, behavioural monitoring and targeted advertising directed at children." },
      { type: "h3", text: "The educational exemption, and its limits" },
      { type: "p", text: "The Rules give educational institutions a narrow exemption: certain consent and monitoring restrictions don't apply where processing is limited to educational activities or the safety of enrolled children. Marketing, sharing with unrelated third parties, or non-educational uses are not covered, so admission ads and promotional messages still need proper consent." },
      { type: "h2", id: "plan", text: "A step-by-step plan for schools" },
      {
        type: "steps",
        items: [
          { title: "Map your data", text: "List what you collect (admissions, fees, attendance, health, photos), where it is stored and who can see it." },
          { title: "Publish a clear privacy notice", text: "Explain what you collect, why, how long you keep it and how parents can contact you, in simple language." },
          { title: "Record consent", text: "Keep a record of who consented, for what purpose and when. Keep marketing consent separate from educational use." },
          { title: "Limit access by role", text: "Teachers, accountants and counsellors should only see what their job needs." },
          { title: "Check your vendors", text: "Make sure software and messaging providers protect data, store it securely and sign a data processing agreement." },
          { title: "Plan for breaches", text: "Decide who does what if data is lost or leaked, including notifying the Board and affected families." },
          { title: "Set retention rules", text: "Don't keep data forever. Decide how long enquiry, student and alumni records are kept." },
          { title: "Name a contact", text: "Appoint someone parents can approach with data questions or grievances." },
        ],
      },
      { type: "h2", id: "penalties", text: "Penalties at a glance" },
      {
        type: "table",
        head: ["Failure", "Maximum penalty under the Act"],
        rows: [
          ["Not taking reasonable security safeguards", "Up to ₹250 crore"],
          ["Not notifying a personal data breach", "Up to ₹200 crore"],
          ["Breaching obligations relating to children", "Up to ₹200 crore"],
        ],
        caption: "From the Schedule to the DPDP Act, 2023. Actual penalties depend on the Board's assessment.",
      },
      { type: "h2", id: "vendor", text: "Questions to ask your software vendor" },
      {
        type: "checklist",
        items: [
          "Where is our data stored, and is it in India?",
          "Is data encrypted in transit and at rest?",
          "Can we control what each staff role can see?",
          "Is there an audit log of who changed what?",
          "How do you record and store parental consent?",
          "Can we export or delete a family's data on request?",
          "Will you sign a data processing agreement?",
        ],
      },
    ],
    sources: [
      { label: "DPDP Rules 2025: full text and effective dates", url: "https://dpdpa.dcomply.in/rules/" },
      { label: "DPDP Rules 2025 explained for schools", url: "https://sumsapplication.com/dpdp-rules-2025-explained-for-schools/" },
      { label: "Children's data under DPDP: consent for schools", url: "https://www.codesnag.ai/blogs/dpdp-childrens-data-verifiable-parental-consent-schools-edtech" },
      { label: "DPDP Act compliance for schools", url: "https://edacify.com/blog/dpdp-act-compliance-for-schools" },
    ],
  },
  // ───────────────────────────────────────────────────────────── 5
  {
    slug: "apaar-id-udise-plus-guide",
    title: "APAAR ID and UDISE+: a complete guide for CBSE schools",
    excerpt: "What APAAR is, how IDs are generated through UDISE+, the common problems schools face, and a checklist to be ready for board registration.",
    category: "Compliance",
    cover: apaar,
    date: "2026-11-02",
    readMins: 8,
    author: AUTHOR,
    takeaways: [
      "APAAR is a 12-digit lifelong academic ID, part of \"One Nation, One Student ID\".",
      "IDs are generated from verified UDISE+ data with parental consent.",
      "CBSE uses APAAR IDs for student registration and LOC from the 2026–27 session.",
    ],
    blocks: [
      { type: "tip", text: "Always check the latest CBSE circulars on cbse.gov.in for exact deadlines and formats." },
      { type: "p", text: "APAAR (Automated Permanent Academic Account Registry) gives every student a single academic ID that follows them from school to higher education. CBSE now relies on it for registrations, so clean records are no longer optional." },
      {
        type: "stats",
        items: [
          { value: "12-digit", label: "Unique, lifelong academic ID for each student" },
          { value: "UDISE+", label: "Source of the verified student data used to generate IDs" },
          { value: "2026–27", label: "Session from which CBSE requires it for registration and LOC" },
        ],
      },
      { type: "h2", id: "how", text: "How APAAR IDs are generated" },
      {
        type: "steps",
        items: [
          { title: "Verify UDISE+ records", text: "Make sure each student's name, date of birth and parents' details in UDISE+ match their documents." },
          { title: "Collect parental consent", text: "Parents give consent for the APAAR ID to be created." },
          { title: "Generate through the portal", text: "The school generates IDs using the verified UDISE+ data; IDs link to the student's DigiLocker." },
          { title: "Share and store", text: "Share the ID with parents and record it on the student's profile in your school system." },
        ],
      },
      { type: "h2", id: "problems", text: "Common problems and fixes" },
      {
        type: "table",
        head: ["Problem", "What to do"],
        rows: [
          ["Name or date of birth mismatch", "Correct the UDISE+ record against the student's documents first, then retry."],
          ["Parent hasn't given consent", "Explain the purpose simply and collect consent in writing or digitally."],
          ["Student missing from UDISE+", "Update the school's UDISE+ data before generating the ID."],
          ["IDs scattered across files", "Store each APAAR ID on the student profile in one system."],
        ],
      },
      { type: "h2", id: "checklist", text: "Checklist before board registration" },
      {
        type: "checklist",
        items: [
          "UDISE+ details verified for every student",
          "Parent consent collected and recorded",
          "APAAR ID stored on every student profile",
          "Students without an ID flagged and followed up",
          "Class-wise lists exported in the board's format",
        ],
      },
    ],
    sources: [
      { label: "CBSE circular on APAAR ID implementation", url: "https://www.cbse.gov.in/cbsenew/documents/Circular_Implementation_APAAR_ID_24012025_HINDI.pdf" },
      { label: "Careers360: APAAR ID mandatory for LOC from 2026–27", url: "https://news.careers360.com/cbse-board-exams-apaar-id-class-9-11-loc-registration-2026-27-two-level-10-maths-social-science-2028/amp" },
    ],
  },
  // ───────────────────────────────────────────────────────────── 6
  {
    slug: "how-to-choose-school-management-software",
    title: "How to choose school management software in India: a buyer's guide",
    excerpt: "The features that matter, what it should really cost, 20 questions to ask every vendor, and how to switch without chaos.",
    category: "Guides",
    cover: erpGuide,
    date: "2026-10-25",
    readMins: 11,
    author: AUTHOR,
    takeaways: [
      "List your must-haves before seeing demos, and include admissions, not just attendance and fees.",
      "Always ask for the all-in first-year cost, including SMS, app and payment charges.",
      "Test with your own data during a free trial before you sign.",
    ],
    blocks: [
      { type: "p", text: "Choosing school software is a decision your office will live with every day for years. Most schools pick after a single demo, and discover the gaps later: no admissions tracking, expensive SMS packs, or an app parents never install." },
      { type: "h2", id: "signs", text: "Signs you've outgrown registers and Excel" },
      {
        type: "checklist",
        items: [
          "Admission enquiries are lost between phone, WhatsApp and paper",
          "The office spends days chasing fee dues by phone",
          "Report cards take a week of manual work each term",
          "Nobody knows how many enquiries became admissions",
          "Data lives on one person's computer",
        ],
      },
      { type: "h2", id: "features", text: "Must-have features" },
      {
        type: "table",
        head: ["Feature", "Why it matters"],
        rows: [
          ["Admissions CRM", "Admissions decide your income; most budget software ignores them"],
          ["Fee reminders and online payment", "Improves cash flow without phone calls"],
          ["Attendance with parent alerts", "Daily trust-builder with families"],
          ["Report cards for your board", "CBSE, ICSE or State formats without manual work"],
          ["WhatsApp communication", "Parents read WhatsApp; they ignore SMS and app notifications"],
          ["Works on any phone", "Teachers and parents use budget Android phones"],
          ["Hindi and regional language", "Clarity for every parent"],
          ["Data export", "Your data must never be locked in"],
        ],
      },
      { type: "h2", id: "cost", text: "Comparing costs fairly" },
      { type: "p", text: "Headline prices are hard to compare because vendors include different things. Ask every vendor for the total cost of your first year, for your exact number of students, and compare those numbers side by side." },
      {
        type: "checklist",
        items: [
          "Total first-year cost for your school, including GST",
          "What is included and what is charged extra",
          "How SMS and WhatsApp messages are charged",
          "Setup, training or data-migration fees",
          "Charges on online fee payments",
        ],
      },
      { type: "warn", text: "Watch for hidden costs: expensive SMS packs, setup or training fees, separate charges for the parent app, and payment fees on online fees." },
      { type: "h2", id: "questions", text: "20 questions to ask every vendor" },
      { type: "h3", text: "Cost and contract" },
      { type: "list", items: ["What is the total first-year cost for our student count?", "What is included in the price, and what is extra?", "How do SMS and WhatsApp messages cost?", "Is there a setup or training fee?", "Can we leave and export our data any time?"] },
      { type: "h3", text: "Admissions and communication" },
      { type: "list", items: ["Can enquiries from Facebook and our website come in automatically?", "Can enquiries be assigned to counsellors with follow-up reminders?", "Can parents get WhatsApp messages automatically?", "Does it work in Hindi?", "Do parents need to install an app?"] },
      { type: "h3", text: "Daily operations" },
      { type: "list", items: ["Do report cards match our board's format?", "Can teachers mark attendance on a basic phone?", "Can fees be paid by UPI with automatic receipts?", "How are transport fees and routes handled?", "Can we see a live defaulter list?"] },
      { type: "h3", text: "Data and support" },
      { type: "list", items: ["Where is our data stored?", "Who can see what (role-based access)?", "How do you handle parental consent under the DPDP Act?", "Who will migrate our existing data?", "What support do we get, and how fast?"] },
      { type: "h2", id: "trial", text: "How to run a trial properly" },
      {
        type: "steps",
        items: [
          { title: "Use your own data", text: "Import a few real classes, not just sample data." },
          { title: "Involve the real users", text: "Let your accountant, two teachers and a counsellor use it for a week." },
          { title: "Test your hardest day", text: "Try fee-due day, a parent-teacher meeting notice and an admission enquiry flood." },
          { title: "Check the parent experience", text: "Send a test message and receipt to a staff member's phone." },
        ],
      },
      { type: "h2", id: "switch", text: "Switching without chaos" },
      {
        type: "timeline",
        items: [
          { when: "Week 1", title: "Export", text: "Export students, fee structures and dues from your current system or Excel." },
          { when: "Week 2", title: "Import & set up", text: "Import data, set up fee plans, users and message templates." },
          { when: "Week 3", title: "Parallel run", text: "Run both systems for a week to check everything matches." },
          { when: "Week 4", title: "Go live", text: "Switch fully, and inform parents about the new messages and payment links." },
        ],
      },
    ],
  },
  // ───────────────────────────────────────────────────────────── 7
  {
    slug: "whatsapp-for-schools-guide",
    title: "WhatsApp for schools: how to message parents the right way",
    excerpt: "Business App or Business Platform, what each message type costs, ready-made templates, and the do's and don'ts that keep parents happy.",
    category: "Communication",
    cover: replyFirst,
    date: "2026-10-15",
    readMins: 10,
    author: AUTHOR,
    takeaways: [
      "Growing schools need the WhatsApp Business Platform for automation and scale.",
      "Meta charges per delivered template message; replies within 24 hours of a parent's message are free.",
      "Get opt-in, use templates, respect quiet hours, and never share one family's data with another.",
    ],
    blocks: [
      { type: "p", text: "Parents in India read WhatsApp far more reliably than SMS, email or app notifications. Used well, it becomes the school's most trusted channel. Used badly, with spam, late-night messages and class groups full of personal details, it damages trust quickly." },
      { type: "h2", id: "app-vs-platform", text: "Business App vs Business Platform" },
      {
        type: "table",
        head: ["", "WhatsApp Business App", "WhatsApp Business Platform"],
        rows: [
          ["Cost", "Free", "Per delivered template message"],
          ["Users", "One phone plus linked devices", "Many staff, through software"],
          ["Automation", "Basic quick replies", "Auto-replies, CRM integration, scheduled reminders"],
          ["Bulk messages", "Broadcast lists with limits", "Approved templates to opted-in parents"],
          ["Best for", "Very small schools", "Growing schools with hundreds of families"],
        ],
      },
      { type: "h2", id: "costs", text: "Message types and costs" },
      { type: "p", text: "Meta charges for template messages the school starts, priced by category. Replies within the 24-hour window after a parent messages you are free. Rates change, so always check Meta's current rate card." },
      {
        type: "table",
        head: ["Category", "School example", "Charged?"],
        rows: [
          ["Utility", "Fee due reminder, absence alert, receipt", "Yes, a small fee per message"],
          ["Marketing", "Admission open-day invitation", "Yes, a higher fee per message"],
          ["Service", "Replying to a parent's question within 24 hours", "Free"],
        ],
        caption: "Check Meta's official pricing page for current rates.",
      },
      { type: "h2", id: "consent", text: "Get consent first" },
      { type: "p", text: "Ask parents at admission to opt in to WhatsApp updates, and record it. Keep promotional messages separate from essential updates like attendance and fees, and make it easy to opt out." },
      { type: "h2", id: "templates", text: "Templates for every moment" },
      { type: "quote", text: "Thank you for your interest in Sunrise Public School! Would you like to visit the campus? Reply 1 for Saturday 10:30 or 2 for Sunday 11:00.", by: "New admission enquiry" },
      { type: "quote", text: "नमस्ते! आज आरव स्कूल नहीं आया। अगर सब ठीक है तो कृपया हमें बताएँ। — सनराइज़ पब्लिक स्कूल", by: "Absence alert (Hindi)" },
      { type: "quote", text: "Riya's Term 1 report card is ready. View and download it here: [link].", by: "Report card" },
      { type: "quote", text: "Reminder: the Parent–Teacher Meeting is on Saturday, 14 Dec, 9 am to 12 noon. See you there!", by: "Event reminder" },
      { type: "h2", id: "dos-donts", text: "Do's and don'ts" },
      { type: "h3", text: "Do" },
      { type: "list", items: ["Use the parent's name and the child's name", "Keep messages short with one clear action", "Send between 8 am and 8 pm", "Reply to parent questions within working hours"] },
      { type: "h3", text: "Don't" },
      { type: "list", items: ["Add parents to large groups where everyone sees each other's numbers", "Share fee dues or marks in groups", "Send promotional messages without opt-in", "Message late at night"] },
      { type: "tip", text: "Keep your number's quality rating healthy: if many parents block or report you, Meta can limit how many messages you can send." },
    ],
    sources: [
      { label: "Meta: pricing on the WhatsApp Business Platform", url: "https://developers.facebook.com/docs/whatsapp/pricing" },
    ],
  },
];

export const postBySlug = (slug: string) => POSTS.find((p) => p.slug === slug);
export const formatPostDate = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(new Date(iso));
