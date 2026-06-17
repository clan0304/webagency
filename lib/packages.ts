// Productized one-time build packages (single source of truth for the pricing
// section and the inquiry dialog). Model: we build from a template and hand over
// the full source — you own the code. Prices are placeholders; tune freely.

export type SitePackage = {
  id: "starter" | "pro" | "custom";
  name: string;
  price: string;
  note: string;
  blurb: string;
  /** Who it's for — shown under the blurb. */
  bestFor: string;
  features: string[];
  /** Explicit out-of-scope items — keeps one-time projects from scope creep. */
  excludes?: string[];
  cta: string;
  highlighted?: boolean;
};

export const packages: SitePackage[] = [
  {
    id: "starter",
    name: "Starter",
    price: "From $500",
    note: "one-time",
    blurb: "A polished marketing site, tailored from a template and handed to you.",
    bestFor: "Landing pages, portfolios, brochure sites",
    features: [
      "1 template tailored to your brand",
      "Up to 1 page / 6 sections",
      "Copy & content polish",
      "Mobile-perfect & fast",
      "Full source code — you own the repo",
      "Deploy guide (one-click on Vercel)",
      "1 week of post-handoff support",
    ],
    excludes: ["No database / backend", "No bookings, cart, or logins"],
    cta: "Browse Starter designs",
  },
  {
    id: "pro",
    name: "Pro",
    price: "From $1,500",
    note: "one-time",
    blurb: "A dynamic site with a real backend — code and database handed over.",
    bestFor: "Booking, e-commerce & member sites",
    features: [
      "Everything in Starter",
      "Multi-page site",
      "Database + schema + seed data",
      "Bookings, cart, or auth wired up",
      "2 rounds of revisions",
      "Full code + DB handover",
      "2 weeks of post-handoff support",
    ],
    excludes: ["Hosting & domain billed to you", "Ongoing maintenance optional"],
    cta: "Browse Pro designs",
    highlighted: true,
  },
  {
    id: "custom",
    name: "Custom",
    price: "Let's talk",
    note: "from $3k",
    blurb: "Bespoke design and build, end to end — not from a template.",
    bestFor: "Complex products & integrations",
    features: [
      "Original design (not a template)",
      "Unlimited pages & integrations",
      "Web app / advanced backend",
      "Dedicated project lead",
      "Full handover + optional retainer",
    ],
    cta: "Book a call",
  },
];

export const packageById = (id?: string | null): SitePackage | null =>
  packages.find((p) => p.id === id) ?? null;
