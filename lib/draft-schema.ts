// Shape of an AI-generated website draft. Kept flat and constraint-free so it
// works with Claude structured outputs (json_schema) — no min/max/recursion.

export type DraftFeature = { title: string; description: string };
export type DraftStat = { value: string; label: string };

export type SiteDraft = {
  brand: string;
  tagline: string;
  hero: {
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  features: DraftFeature[];
  stats: DraftStat[];
  about: { title: string; body: string };
  testimonial: { quote: string; author: string; role: string };
  finalCta: { headline: string; subtext: string; button: string };
};

// JSON Schema for Claude's `output_config.format` (structured outputs).
// Every object sets additionalProperties:false and lists required keys.
export const SITE_DRAFT_SCHEMA = {
  type: "object",
  additionalProperties: false,
  properties: {
    brand: { type: "string" },
    tagline: { type: "string" },
    hero: {
      type: "object",
      additionalProperties: false,
      properties: {
        headline: { type: "string" },
        subheadline: { type: "string" },
        ctaPrimary: { type: "string" },
        ctaSecondary: { type: "string" },
      },
      required: ["headline", "subheadline", "ctaPrimary", "ctaSecondary"],
    },
    features: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          title: { type: "string" },
          description: { type: "string" },
        },
        required: ["title", "description"],
      },
    },
    stats: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        properties: {
          value: { type: "string" },
          label: { type: "string" },
        },
        required: ["value", "label"],
      },
    },
    about: {
      type: "object",
      additionalProperties: false,
      properties: {
        title: { type: "string" },
        body: { type: "string" },
      },
      required: ["title", "body"],
    },
    testimonial: {
      type: "object",
      additionalProperties: false,
      properties: {
        quote: { type: "string" },
        author: { type: "string" },
        role: { type: "string" },
      },
      required: ["quote", "author", "role"],
    },
    finalCta: {
      type: "object",
      additionalProperties: false,
      properties: {
        headline: { type: "string" },
        subtext: { type: "string" },
        button: { type: "string" },
      },
      required: ["headline", "subtext", "button"],
    },
  },
  required: [
    "brand",
    "tagline",
    "hero",
    "features",
    "stats",
    "about",
    "testimonial",
    "finalCta",
  ],
} as const;

export type DraftBrief = {
  businessName: string;
  industry: string;
  description: string;
  tone: string;
};

// Deterministic, offline-safe draft. Used when ANTHROPIC_API_KEY is missing or
// the API call fails, so the whole flow stays demoable without a key.
export function mockDraft(brief: DraftBrief): SiteDraft {
  const name = brief.businessName.trim() || "Your Brand";
  const industry = brief.industry.trim() || "modern business";
  const desc =
    brief.description.trim() ||
    `a ${industry} crafted to help customers do more with less`;

  return {
    brand: name,
    tagline: `${name} — built for ${industry}`,
    hero: {
      headline: `The ${industry} platform your customers will love`,
      subheadline: `${name} turns ${desc} into a fast, beautiful experience — ready to launch in days, not months.`,
      ctaPrimary: "Get started",
      ctaSecondary: "See how it works",
    },
    features: [
      {
        title: "Built for speed",
        description: `Everything ${name} ships is fast, responsive, and tuned for conversion from the first visit.`,
      },
      {
        title: "Tailored to you",
        description: `We shape the design around ${industry}, your brand, and the customers you actually serve.`,
      },
      {
        title: "Launch-ready",
        description:
          "Hosting, analytics, and SEO are wired in, so you go live with confidence, not a checklist.",
      },
      {
        title: "Room to grow",
        description:
          "Add pages, features, and integrations as you scale — the foundation is built to keep up.",
      },
    ],
    stats: [
      { value: "1 week", label: "Typical launch" },
      { value: "100%", label: "Mobile-perfect" },
      { value: "24/7", label: "Support" },
      { value: "∞", label: "Customizable" },
    ],
    about: {
      title: `Why ${name}`,
      body: `${name} is ${desc}. We pair a designer's eye with a builder's discipline so your site looks effortless and performs under pressure — the kind of first impression that earns trust in ${industry}.`,
    },
    testimonial: {
      quote: `Working with the team behind ${name} was the easiest part of launching. We picked a design, they made it ours, and we were live in a week.`,
      author: "A happy founder",
      role: `Owner, ${industry}`,
    },
    finalCta: {
      headline: `Ready to launch ${name}?`,
      subtext:
        "Tell us a little more about your project and we'll turn this draft into a fully built, launch-ready site.",
      button: "Request this build",
    },
  };
}
