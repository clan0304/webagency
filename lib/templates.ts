// The template catalog shown on the landing page.
// Previews are generated with CSS (see TemplatePreview), so no image assets needed.

export type TemplateCategory =
  | "SaaS"
  | "AI"
  | "Portfolio"
  | "E-commerce"
  | "Business"
  | "Creative"
  | "Web3"
  | "Hospitality"
  | "Health"
  | "Education";

// What the site is *for* — surfaced prominently on each card so visitors can
// match a template to their business at a glance (independent of industry).
export type TemplateUseCase =
  | "Landing page"
  | "E-commerce"
  | "Booking"
  | "Class booking"
  | "Portfolio"
  | "Dashboard"
  | "Restaurant"
  | "Real estate"
  | "Course"
  | "Blog"
  | "Event"
  | "App"
  | "Agency"
  | "Business";

// sessionStorage key the gallery selection tray uses to hand chosen slugs to the
// inquiry dialog (opened via ?inquiry=selection).
export const SELECTED_TEMPLATES_KEY = "inquiry-templates";

// Controls which abstract mockup layout the preview renders.
export type PreviewLayout =
  | "hero"
  | "dashboard"
  | "commerce"
  | "gallery"
  | "split"
  | "editorial";

export type Template = {
  slug: string;
  name: string;
  category: TemplateCategory;
  /** What kind of site it is — shown as the headline label on each card. */
  useCase?: TemplateUseCase;
  tagline: string;
  /** Marketplace-style explainer shown below the live demo (what it is + who it suits). */
  description?: string;
  /** Page names the multi-page demo ships with (Home, Shop, About, …). */
  pages?: string[];
  tags: string[];
  layout: PreviewLayout;
  /** Tailwind gradient stops, e.g. "from-indigo-500 to-sky-400" */
  accent: string;
  /** featured templates get a "Popular" ribbon */
  popular?: boolean;
  /** true when a full live demo page exists at /templates/[slug] */
  demo?: boolean;
};

/** Slugs that have a fully built demo page. Every template now has one. */
export const demoSlugs = [
  "nimbus",
  "synapse",
  "pulseboard",
  "canvas",
  "aperture",
  "atelier",
  "vogue",
  "market",
  "meridian",
  "estate",
  "saveur",
  "voyage",
  "pulse",
  "mediq",
  "scholar",
  "gazette",
  "ledger",
  "summit",
  "apply",
  "amplify",
] as const;

// Ordered list of purposes used to drive the gallery filter (most common first).
export const useCases: TemplateUseCase[] = [
  "Landing page",
  "E-commerce",
  "Booking",
  "Class booking",
  "Portfolio",
  "Dashboard",
  "Business",
  "Restaurant",
  "Real estate",
  "Course",
  "Blog",
  "Event",
  "App",
  "Agency",
];

export const categories: TemplateCategory[] = [
  "SaaS",
  "AI",
  "Portfolio",
  "E-commerce",
  "Business",
  "Creative",
  "Web3",
  "Hospitality",
  "Health",
  "Education",
];

export const templates: Template[] = [
  {
    slug: "nimbus",
    name: "Nimbus",
    category: "SaaS",
    tagline: "Conversion-focused landing for software products.",
    tags: ["Landing", "Pricing", "Dark"],
    layout: "hero",
    accent: "from-indigo-500 to-sky-400",
    popular: true,
    demo: true,
  },
  {
    slug: "synapse",
    name: "Synapse",
    category: "AI",
    tagline: "Launch page for AI tools and agents.",
    tags: ["AI", "Waitlist", "Glow"],
    layout: "hero",
    accent: "from-violet-500 to-fuchsia-400",
    popular: true,
    demo: true,
  },
  {
    slug: "pulseboard",
    name: "Pulseboard",
    category: "SaaS",
    tagline: "Analytics dashboard product showcase.",
    tags: ["Dashboard", "Charts", "B2B"],
    layout: "dashboard",
    accent: "from-emerald-500 to-teal-400",
  },
  {
    slug: "canvas",
    name: "Canvas",
    category: "Portfolio",
    tagline: "Minimal portfolio for designers & devs.",
    tags: ["Personal", "Minimal", "Case studies"],
    layout: "split",
    accent: "from-zinc-400 to-zinc-200",
    popular: true,
    demo: true,
  },
  {
    slug: "aperture",
    name: "Aperture",
    category: "Creative",
    tagline: "Full-bleed gallery for photographers.",
    tags: ["Photography", "Gallery", "Lightbox"],
    layout: "gallery",
    accent: "from-amber-500 to-orange-400",
    demo: true,
  },
  {
    slug: "atelier",
    name: "Atelier",
    category: "Creative",
    tagline: "Bold studio site for creative agencies.",
    tags: ["Agency", "Motion", "Showreel"],
    layout: "split",
    accent: "from-rose-500 to-pink-400",
    demo: true,
  },
  {
    slug: "vogue",
    name: "Vogue",
    category: "E-commerce",
    tagline: "Fashion storefront with editorial feel.",
    tags: ["Shop", "Lookbook", "Cart"],
    layout: "commerce",
    accent: "from-pink-500 to-rose-400",
    popular: true,
    demo: true,
  },
  {
    slug: "market",
    name: "Market",
    category: "E-commerce",
    tagline: "Multi-category online store.",
    tags: ["Shop", "Catalog", "Checkout"],
    layout: "commerce",
    accent: "from-orange-500 to-amber-400",
  },
  {
    slug: "meridian",
    name: "Meridian",
    category: "Business",
    tagline: "Polished site for consulting & finance.",
    tags: ["Corporate", "Trust", "Services"],
    layout: "hero",
    accent: "from-blue-600 to-cyan-400",
  },
  {
    slug: "estate",
    name: "Estate",
    category: "Business",
    tagline: "Listings & inquiries for real estate.",
    tags: ["Real estate", "Listings", "Map"],
    layout: "gallery",
    accent: "from-teal-500 to-emerald-400",
  },
  {
    slug: "saveur",
    name: "Saveur",
    category: "Hospitality",
    tagline: "Menu-first site for restaurants & cafés.",
    tags: ["Restaurant", "Menu", "Reservations"],
    layout: "editorial",
    accent: "from-red-500 to-orange-400",
    demo: true,
  },
  {
    slug: "voyage",
    name: "Voyage",
    category: "Hospitality",
    tagline: "Booking-ready hotel & travel template.",
    tags: ["Hotel", "Booking", "Gallery"],
    layout: "gallery",
    accent: "from-sky-500 to-indigo-400",
  },
  {
    slug: "pulse",
    name: "Pulse",
    category: "Health",
    tagline: "Energetic landing for gyms & fitness.",
    tags: ["Fitness", "Classes", "Membership"],
    layout: "split",
    accent: "from-lime-500 to-emerald-400",
  },
  {
    slug: "mediq",
    name: "Mediq",
    category: "Health",
    tagline: "Trustworthy site for clinics & care.",
    tags: ["Clinic", "Booking", "Calm"],
    layout: "hero",
    accent: "from-cyan-500 to-blue-400",
  },
  {
    slug: "scholar",
    name: "Scholar",
    category: "Education",
    tagline: "Course & cohort landing page.",
    tags: ["Course", "LMS", "Enroll"],
    layout: "dashboard",
    accent: "from-purple-500 to-indigo-400",
  },
  {
    slug: "gazette",
    name: "Gazette",
    category: "Education",
    tagline: "Editorial blog & magazine layout.",
    tags: ["Blog", "Magazine", "Typography"],
    layout: "editorial",
    accent: "from-stone-400 to-amber-200",
  },
  {
    slug: "ledger",
    name: "Ledger",
    category: "Web3",
    tagline: "Web3 / crypto product landing.",
    tags: ["Web3", "Token", "Neon"],
    layout: "hero",
    accent: "from-fuchsia-500 to-purple-400",
  },
  {
    slug: "summit",
    name: "Summit",
    category: "Business",
    tagline: "Event & conference one-pager.",
    tags: ["Event", "Schedule", "Tickets"],
    layout: "editorial",
    accent: "from-indigo-500 to-blue-400",
  },
  {
    slug: "apply",
    name: "Apply",
    category: "SaaS",
    tagline: "Mobile app showcase with store badges.",
    tags: ["App", "Mobile", "Features"],
    layout: "split",
    accent: "from-emerald-500 to-cyan-400",
  },
  {
    slug: "amplify",
    name: "Amplify",
    category: "Creative",
    tagline: "Bold landing for musicians & artists.",
    tags: ["Music", "Tour", "Media"],
    layout: "gallery",
    accent: "from-violet-600 to-rose-400",
  },
];

// Purpose label per template — keyed by slug so the catalog above stays readable.
const useCaseBySlug: Record<string, TemplateUseCase> = {
  nimbus: "Landing page",
  synapse: "Landing page",
  pulseboard: "Dashboard",
  canvas: "Portfolio",
  aperture: "Portfolio",
  atelier: "Agency",
  vogue: "E-commerce",
  market: "E-commerce",
  meridian: "Business",
  estate: "Real estate",
  saveur: "Restaurant",
  voyage: "Booking",
  pulse: "Class booking",
  mediq: "Booking",
  scholar: "Course",
  gazette: "Blog",
  ledger: "Landing page",
  summit: "Event",
  apply: "App",
  amplify: "Portfolio",
};

// Marketplace blurb shown below each demo — what the design is and who it suits.
const descriptionBySlug: Record<string, string> = {
  nimbus: "A conversion-first SaaS landing — product hero, feature rows, and clear calls to action. Best for software products, B2B tools, and startups chasing signups.",
  synapse: "A bold AI-product site with a bento feature grid and docs. Built for AI tools, agents, and modern tech startups.",
  pulseboard: "A developer-platform and analytics product site with a live dashboard and code samples. For data tools, dev platforms, and B2B SaaS.",
  canvas: "A minimal, typography-led portfolio with clean case studies. Great for designers, developers, and freelancers.",
  aperture: "An image-forward photography portfolio with a masonry gallery. For photographers, visual artists, and studios.",
  atelier: "A bold studio site for creative agencies — big type and showreel energy. For agencies and design studios.",
  vogue: "An editorial fashion storefront with a lookbook feel and product grid. For clothing brands, boutiques, and lifestyle shops.",
  market: "A multi-category online store with catalog, categories, and checkout. For general e-commerce and marketplaces.",
  meridian: "A polished corporate site for consulting and finance. For professional services and B2B firms.",
  estate: "A real-estate site with listings, gallery, and inquiry. For agencies, brokers, and property developers.",
  saveur: "A menu-first restaurant site with reservations. For cafés, restaurants, and bistros.",
  voyage: "A booking-ready hotel and travel site with rich imagery. For hotels, resorts, and travel brands.",
  pulse: "An energetic fitness site with class schedule and trainers. For gyms, studios, and fitness coaches.",
  mediq: "A calm, trustworthy clinic site with appointment booking. For clinics, dentists, and healthcare practices.",
  scholar: "A course and cohort site with curriculum and enrollment. For online courses, bootcamps, and educators.",
  gazette: "An editorial blog and magazine layout with strong typography. For publications, newsletters, and content sites.",
  ledger: "A neon web3 / crypto product site with token and protocol sections. For web3 projects and DeFi apps.",
  summit: "An event and conference site with schedule and speakers. For conferences, meetups, and launch events.",
  apply: "A mobile-app showcase with feature highlights and store links. For app makers and product launches.",
  amplify: "A bold site for musicians and artists with tour dates and media. For bands, creators, and entertainers.",
};

// Pages each multi-page demo ships with (mirrors the in-demo top nav).
const pagesBySlug: Record<string, string[]> = {
  nimbus: ["Home", "Features", "Docs", "Contact"],
  synapse: ["Home", "Features", "Docs", "Contact"],
  pulseboard: ["Home", "Product", "Docs", "Contact"],
  canvas: ["Home", "Work", "About", "Contact"],
  aperture: ["Home", "Work", "Series", "About", "Contact"],
  atelier: ["Home", "Work", "Studio", "Contact"],
  vogue: ["Home", "Shop", "Lookbook", "About", "Contact"],
  market: ["Home", "Shop", "Categories", "About", "Contact"],
  meridian: ["Home", "Services", "About", "Contact"],
  estate: ["Home", "Listings", "About", "Contact"],
  saveur: ["Home", "Menu", "About", "Reservations"],
  voyage: ["Home", "Rooms", "Experiences", "Contact"],
  pulse: ["Home", "Classes", "Trainers", "Membership"],
  mediq: ["Home", "Services", "Doctors", "Book"],
  scholar: ["Home", "Curriculum", "Instructors", "Enroll"],
  gazette: ["Home", "Articles", "Topics", "About"],
  ledger: ["Home", "Product", "Docs", "Community"],
  summit: ["Home", "Schedule", "Speakers", "Tickets"],
  apply: ["Home", "Features", "Download", "Support"],
  amplify: ["Home", "Music", "Tour", "About"],
};

// Every template ships with a live demo — flag them from the single source of truth.
const demoSet = new Set<string>(demoSlugs);
for (const template of templates) {
  template.demo = demoSet.has(template.slug);
  template.useCase = useCaseBySlug[template.slug];
  template.description = descriptionBySlug[template.slug];
  template.pages = pagesBySlug[template.slug];
}
