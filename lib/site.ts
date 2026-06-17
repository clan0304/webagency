// Central place to tweak brand-wide copy. Swap `name` once you pick a real brand.
export const site = {
  name: "Lumio",
  tagline: "Pick a design. We build the website.",
  description:
    "Browse 18+ trendy website templates, choose the one that fits, and our studio turns it into a fully built, launch-ready site.",
  email: "hello@lumio.studio",
  social: {
    twitter: "#",
    github: "#",
    dribbble: "#",
  },
  nav: [
    { label: "Templates", href: "#templates" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "FAQ", href: "#faq" },
  ],
} as const;
