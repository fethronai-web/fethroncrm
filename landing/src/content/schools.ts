/**
 * Schools parents can find on Fethron. Only schools on Fethron CRM are listed: an enquiry made here
 * lands in that school's CRM under "From Fethron", so every listing must be a real partner school.
 *
 * SAMPLE_LISTINGS: until the first partner schools sign up, these are clearly-labelled sample
 * listings, the pages are noindex and kept out of the sitemap. Set to false once real data is in.
 */
export const SAMPLE_LISTINGS = true;

export const CLASSES = ["Nursery", "LKG", "UKG", "Class 1", "Class 2", "Class 3", "Class 4", "Class 5", "Class 6", "Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"] as const;
export type ClassName = (typeof CLASSES)[number];
export const BOARDS = ["CBSE", "ICSE", "State board"] as const;
export type Board = (typeof BOARDS)[number];
export const BUDGETS = [
  { key: "u25", label: "Under ₹25,000 a year", max: 25_000 },
  { key: "25-50", label: "₹25,000 – ₹50,000 a year", max: 50_000 },
  { key: "50-100", label: "₹50,000 – ₹1 lakh a year", max: 1_00_000 },
  { key: "100+", label: "Above ₹1 lakh a year", max: Number.POSITIVE_INFINITY },
] as const;
export type BudgetKey = (typeof BUDGETS)[number]["key"];

export const FACILITIES = ["School bus", "Smart classes", "Sports ground", "Library", "Science labs", "Computer lab", "Daycare", "CCTV", "Hostel", "Activity clubs"] as const;
export type Facility = (typeof FACILITIES)[number];

export interface School {
  slug: string;
  name: string;
  city: string;
  area: string;
  board: Board;
  /** Lowest and highest class, as indexes into CLASSES */
  classes: [from: number, to: number];
  medium: "English" | "Hindi" | "English & Hindi";
  type: "Co-ed" | "Girls" | "Boys";
  /** Yearly tuition, rupees */
  fee: [min: number, max: number];
  students: number;
  established: number;
  facilities: Facility[];
  about: string;
  highlights: string[];
  visitHours: string;
  admissionsOpen: boolean;
  /** Visual accent for the card art */
  accent: "forest" | "sky" | "peach" | "butter";
}

export const SCHOOLS: School[] = [
  {
    slug: "sunrise-public-school-bareilly", name: "Sunrise Public School", city: "Bareilly", area: "Civil Lines", board: "CBSE", classes: [0, 14],
    medium: "English", type: "Co-ed", fee: [32_000, 58_000], students: 1240, established: 1998,
    facilities: ["School bus", "Smart classes", "Sports ground", "Library", "Science labs", "Computer lab", "CCTV", "Activity clubs"],
    about: "A CBSE school in the middle of Civil Lines with small sections, a large playground and buses covering most of the city.",
    highlights: ["35 students per section", "Buses on 6 routes", "Weekly parent updates on WhatsApp"],
    visitHours: "Mon – Sat, 9 am – 1 pm", admissionsOpen: true, accent: "forest",
  },
  {
    slug: "green-valley-academy-bareilly", name: "Green Valley Academy", city: "Bareilly", area: "Pilibhit Bypass", board: "CBSE", classes: [0, 10],
    medium: "English", type: "Co-ed", fee: [24_000, 42_000], students: 780, established: 2006,
    facilities: ["School bus", "Smart classes", "Sports ground", "Library", "Computer lab", "Daycare"],
    about: "A green campus on the bypass with a daycare for working parents and an early-years wing.",
    highlights: ["Daycare till 5 pm", "Early-years wing", "Monthly parent-teacher meet"],
    visitHours: "Mon – Fri, 10 am – 2 pm", admissionsOpen: true, accent: "sky",
  },
  {
    slug: "little-steps-school-bareilly", name: "Little Steps School", city: "Bareilly", area: "Rajendra Nagar", board: "State board", classes: [0, 8],
    medium: "English & Hindi", type: "Co-ed", fee: [12_000, 21_000], students: 430, established: 2012,
    facilities: ["School bus", "Library", "Sports ground", "CCTV"],
    about: "A neighbourhood school with friendly fees, bilingual teaching and a strong focus on reading.",
    highlights: ["Bilingual classrooms", "Reading hour every day", "Fees in 4 instalments"],
    visitHours: "Mon – Sat, 9 am – 12 noon", admissionsOpen: true, accent: "peach",
  },
  {
    slug: "holy-path-convent-moradabad", name: "Holy Path Convent School", city: "Moradabad", area: "Civil Lines", board: "ICSE", classes: [0, 12],
    medium: "English", type: "Co-ed", fee: [45_000, 78_000], students: 1560, established: 1985,
    facilities: ["School bus", "Smart classes", "Sports ground", "Library", "Science labs", "Computer lab", "Activity clubs", "CCTV"],
    about: "An ICSE school with a long track record in board results, music and inter-school sports.",
    highlights: ["ISC Science and Commerce", "School band and choir", "Inter-school sports teams"],
    visitHours: "Mon – Fri, 9 am – 12 noon", admissionsOpen: true, accent: "butter",
  },
  {
    slug: "brightway-school-moradabad", name: "Brightway School", city: "Moradabad", area: "Kanth Road", board: "CBSE", classes: [0, 10],
    medium: "English", type: "Co-ed", fee: [22_000, 38_000], students: 690, established: 2010,
    facilities: ["School bus", "Smart classes", "Computer lab", "Library", "Sports ground"],
    about: "A mid-sized CBSE school with smart classrooms in every section and a robotics club from Class 4.",
    highlights: ["Robotics club from Class 4", "Smart class in every room", "GPS-tracked buses"],
    visitHours: "Mon – Sat, 9 am – 1 pm", admissionsOpen: true, accent: "sky",
  },
  {
    slug: "vidya-niketan-lucknow", name: "Vidya Niketan Senior Secondary", city: "Lucknow", area: "Gomti Nagar", board: "CBSE", classes: [3, 14],
    medium: "English", type: "Co-ed", fee: [55_000, 96_000], students: 2100, established: 1992,
    facilities: ["School bus", "Smart classes", "Sports ground", "Library", "Science labs", "Computer lab", "Activity clubs", "CCTV", "Hostel"],
    about: "A large senior-secondary school with all three streams, a hostel for outstation students and coaching-friendly timings.",
    highlights: ["Science, Commerce and Humanities", "Hostel for Class 9 – 12", "Career counselling cell"],
    visitHours: "Mon – Sat, 10 am – 1 pm", admissionsOpen: true, accent: "forest",
  },
  {
    slug: "kids-kingdom-lucknow", name: "Kids Kingdom Pre-School", city: "Lucknow", area: "Aliganj", board: "State board", classes: [0, 2],
    medium: "English", type: "Co-ed", fee: [28_000, 36_000], students: 160, established: 2015,
    facilities: ["Daycare", "CCTV", "Activity clubs", "School bus"],
    about: "A play-based pre-school with a daycare, small batches and a live CCTV view for parents.",
    highlights: ["12 children per teacher", "Daycare till 6 pm", "Live CCTV for parents"],
    visitHours: "Mon – Fri, 10 am – 12 noon", admissionsOpen: true, accent: "peach",
  },
  {
    slug: "saraswati-girls-inter-college-shahjahanpur", name: "Saraswati Girls Inter College", city: "Shahjahanpur", area: "Sadar Bazar", board: "State board", classes: [3, 14],
    medium: "Hindi", type: "Girls", fee: [9_000, 16_000], students: 940, established: 1979,
    facilities: ["Library", "Science labs", "Computer lab", "Sports ground", "CCTV"],
    about: "A girls' inter college with affordable fees, strong UP Board results and a safe, central campus.",
    highlights: ["Girls-only campus", "UP Board Science and Arts", "Scholarship help for toppers"],
    visitHours: "Mon – Sat, 9 am – 12 noon", admissionsOpen: false, accent: "butter",
  },
];

/** Cities that have schools listed (used by the list filters). */
export const CITIES = [...new Set(SCHOOLS.map((s) => s.city))].sort();

/**
 * Every district city of Uttar Pradesh, for the parent request. A parent in a city with no partner
 * school yet can still send a request: it waits until a school there joins.
 */
export const UP_CITIES = [
  "Agra", "Aligarh", "Ambedkar Nagar", "Amethi", "Amroha", "Auraiya", "Ayodhya", "Azamgarh", "Baghpat", "Bahraich",
  "Ballia", "Balrampur", "Banda", "Barabanki", "Bareilly", "Basti", "Bhadohi", "Bijnor", "Budaun", "Bulandshahr",
  "Chandauli", "Chitrakoot", "Deoria", "Etah", "Etawah", "Farrukhabad", "Fatehpur", "Firozabad", "Ghaziabad", "Ghazipur",
  "Gonda", "Gorakhpur", "Greater Noida", "Hamirpur", "Hapur", "Hardoi", "Hathras", "Jalaun (Orai)", "Jaunpur", "Jhansi",
  "Kannauj", "Kanpur", "Kanpur Dehat", "Kasganj", "Kaushambi", "Kushinagar", "Lakhimpur Kheri", "Lalitpur", "Lucknow", "Maharajganj",
  "Mahoba", "Mainpuri", "Mathura", "Mau", "Meerut", "Mirzapur", "Moradabad", "Muzaffarnagar", "Noida", "Pilibhit",
  "Pratapgarh", "Prayagraj", "Raebareli", "Rampur", "Saharanpur", "Sambhal", "Sant Kabir Nagar", "Shahjahanpur", "Shamli", "Shravasti",
  "Siddharthnagar", "Sitapur", "Sonbhadra", "Sultanpur", "Unnao", "Varanasi",
] as const;
export const schoolBySlug = (slug: string) => SCHOOLS.find((s) => s.slug === slug);
export const classRange = (s: School) => (s.classes[0] === s.classes[1] ? CLASSES[s.classes[0]] : `${CLASSES[s.classes[0]]} – ${CLASSES[s.classes[1]]}`);
export const teachesClass = (s: School, c: string) => {
  const i = CLASSES.indexOf(c as ClassName);
  return i < 0 || (i >= s.classes[0] && i <= s.classes[1]);
};
export const fitsBudget = (s: School, key: string) => {
  const b = BUDGETS.find((x) => x.key === key);
  return !b || s.fee[0] <= b.max;
};

/** Schools that fit a parent's request (same logic on the server and in the browser). */
export function matchSchools(r: { city?: string; className?: string; board?: string; budget?: string; slug?: string }): School[] {
  if (r.slug) { const s = schoolBySlug(r.slug); return s ? [s] : []; }
  return SCHOOLS.filter((s) => s.admissionsOpen && (!r.city || s.city === r.city) && (!r.className || teachesClass(s, r.className)) && (!r.board || r.board === "Any board" || s.board === r.board) && (!r.budget || fitsBudget(s, r.budget)));
}
