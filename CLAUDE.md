@AGENTS.md

# Project: Agency Portfolio

A template-gallery agency site. Visitors browse trendy website designs, view each
design as a **multi-page showcase**, and submit an inquiry for the studio to build
a tailored version for them.

**Core flow:** Gallery (filter by purpose · multi-select designs) → Template detail
(page thumbnails + description) → Inquiry (pick package + describe site) → studio
builds a demo and hands it over.

**Business model:** done-for-you, **one-time + code handover** (the client owns the
repo). Packages are one-time, not subscriptions. A self-serve AI website builder was
considered and **deliberately not pursued** — see "Parked" below.

Content language: **English**. Visual tone: **dark modern** (`dark` class is hard-set
on `<html>` in `app/layout.tsx`).

## Tech stack

- **Next.js 16.2.7** (App Router, Turbopack) + **React 19** + TypeScript (strict).
  ⚠️ This is a modified Next.js — read `node_modules/next/dist/docs/` before using
  framework APIs (see AGENTS.md). `params` in dynamic routes is a `Promise` (await it).
- **Tailwind CSS v4** (`@tailwindcss/postcss`, `@import "tailwindcss"` — no config file).
- **shadcn/ui** (style: new-york, baseColor: neutral, CSS variables). Components in
  `components/ui/`. Helper `cn()` in `lib/utils.ts`. `components.json` configured.
- **Fonts:**
  - **Body → Wanted Sans** (`--font-sans`, "Wanted Sans Variable"). Loaded via a
    `<link>` in `app/layout.tsx` (a remote `@import` in CSS gets stripped by the bundler).
  - **Headings (h1–h6) → Paperlogy** (`--font-heading`). `@font-face` (5 weights) defined
    directly in `app/globals.css`; a base rule sets `h1…h6 { font-family: var(--font-heading) }`.
  - **Geist / Geist Mono** (`next/font/google`) remain as `--font-geist-sans` fallback / `--font-mono`.
  - **Playfair Display** (`--font-serif`, `next/font/google`) — used by editorial demos.
    Explicit `font-serif` on a heading wins over the global Paperlogy rule (class > element).
- **@anthropic-ai/sdk** — AI draft generation (Claude **Sonnet 4.6**). *(Parked — see below.)*
- **@clerk/nextjs** v7 — authentication. *(Parked.)* (v7 uses `<Show when="signed-in|signed-out">`,
  NOT `<SignedIn>/<SignedOut>`.)
- **@upstash/redis** — durable store: inquiry list + (parked) per-account draft quota.

## Architecture / key files

```
app/
  layout.tsx                  Root: dark theme, fonts (+ Wanted Sans <link>), conditional <ClerkProvider>, global <InquiryDialog>
  page.tsx                    Home: Navbar, Hero, LogoCloud, TemplatesShowcase, HowItWorks, Pricing, FAQ, CTA, Footer
  globals.css                 Tailwind v4 + shadcn tokens (oklch) + @theme fonts + Paperlogy @font-face + marquee
  templates/[slug]/page.tsx   Template detail (SSG, 20). Renders DemoBar → TemplatePages → TemplateAbout → SimilarTemplates
  preview/[slug]/page.tsx     Bare full demo, ALL pages stacked, non-interactive — iframe source for gallery card thumbnail
  preview/[slug]/[page]/page.tsx  Bare SINGLE page of a demo — iframe source for the page-thumbnail grid (SSG, slug×pages)
  build/[slug]/page.tsx       PARKED AI draft builder route (not linked in the UI)
  api/generate/route.ts       PARKED. POST: auth(401) → quota(429) → Claude/mock draft → {draft, source, usage}
  api/inquiry/route.ts        POST: validate → saveInquiry (Redis/in-memory) → notifyInquiry (Resend) → console
middleware.ts                 Clerk route protection for /build(.*) and /api/generate (pass-through if no keys)
lib/
  site.ts                     Brand config (name "Lumio" — placeholder, nav links)
  templates.ts                20 templates + categories + useCases + accent gradients + per-template description/pages.
                              `demoSlugs` = single source of truth. Exports SELECTED_TEMPLATES_KEY.
  packages.ts                 One-time build packages (Starter/Pro/Custom) — single source for pricing + inquiry
  inquiries.ts                server-only. saveInquiry() (Upstash LPUSH / in-memory) + notifyInquiry() (Resend REST)
  draft-schema.ts             PARKED. SiteDraft type + JSON schema + mockDraft() fallback
  auth.ts                     PARKED. server-only. clerkEnabled flag + resolveUser() stub
  usage.ts                    PARKED. server-only. consumeDraftQuota()/peekDraftQuota()
components/
  site/    navbar, hero, logo-cloud, templates-showcase (use-case filter + multi-select tray),
           template-card (select toggle + live iframe preview + useCase label), template-preview
           (scaled iframe; optional `page` prop), how-it-works, pricing (packages), faq, cta, footer,
           inquiry-dialog (packages + templates[] + description)
  demos/   registry.tsx (slug → demo component map, demos take optional `page` prop), demo-bar,
           template-pages (page-thumbnail grid), template-about (marketplace description panel),
           similar-templates (you-might-also-like), + 20 self-contained demo files
  draft/   draft-site (data-driven renderer) + build-studio (wizard) — PARKED
```

## The template catalog (20, all have multi-page demos)

`lib/templates.ts` entry: `slug, name, category, useCase, tagline, tags, layout, accent,
popular?, demo?, description?, pages?`. `description` + `pages` are assigned by slug in
maps at the bottom of the file (alongside `useCase`); `demo` from `demoSlugs`.

- **category** (industry): SaaS, AI, Portfolio, E-commerce, Business, Creative, Web3,
  Hospitality, Health, Education.
- **useCase** (purpose — drives the gallery filter): Landing page, E-commerce, Booking,
  Class booking, Portfolio, Dashboard, Business, Restaurant, Real estate, Course, Blog,
  Event, App, Agency. Exported ordered list = `useCases`.
- **pages**: the page names each demo ships with (Home, Shop, About, …) — mirrors the
  demo's nav and feeds the page-thumbnail grid.

Notable: synapse (AI/bento), nimbus (SaaS), vogue (fashion/serif — **multi-page reference
implementation**), canvas (portfolio/minimal), atelier (agency/bold), ledger (web3/neon).

## Demo architecture (IMPORTANT)

Each demo (`components/demos/<slug>-demo.tsx`) is a **static design showcase** — not a
working app. Pattern (vogue-demo.tsx is the reference):

- `"use client"`. Internal page sub-components (`HomePage`, `ShopPage`, …) + a `PageDivider`
  helper styled to that demo's palette.
- Signature `({ page }: { page?: string } = {})` with `const pageEls: Record<string, ReactNode>`
  mapping each page name → its component. Render:
  `{page && pageEls[page] ? pageEls[page] : (<>…all pages stacked with <PageDivider/>…</>)}`.
  → **single page** for `/preview/[slug]/[page]`, **all stacked** for `/preview/[slug]`.
- **Nav and CTAs are visual-only** (a no-op `const go = () => {}`), so the focus stays on the
  design and nothing confuses the viewer. A few demos keep genuine *in-page* widgets (synapse
  FAQ accordion, summit day-tabs, scholar curriculum accordion, market cart/wishlist, amplify
  player) — those stay interactive.
- **No mock data**: no fabricated KPI/stat bands ("4.2B events", "99.99% uptime"), no fake
  customer logo clouds ("Trusted by Vercel/Stripe…"), no named testimonials, and **no
  pricing/subscription/free-trial** anywhere inside demos.

The **template detail page** (`/templates/[slug]`) does NOT render the live demo full-screen.
It shows: `DemoBar` → `TemplatePages` (up to 4 page thumbnails — scaled iframes of
`/preview/[slug]/[page]`, 1/row mobile, 2/row `sm+`) → `TemplateAbout` (description, pages,
highlights, "you own the code", CTA) → `SimilarTemplates` (same useCase → category).

## Features built

1. **Gallery** (`templates-showcase.tsx`) — filter by **use case**; each card shows a **live
   iframe preview of the real design** (`template-preview.tsx`, iframes `/preview/[slug]`,
   scaled, lazy-mounted, CSS skeleton fallback) + a useCase label. **Multi-select** designs
   via a corner toggle → sticky tray → "Request a demo" (stashes slugs in sessionStorage under
   `SELECTED_TEMPLATES_KEY`, opens `?inquiry=selection`).
2. **Template detail / multi-page showcase** — see "Demo architecture" above.
3. **Inquiry modal** (`inquiry-dialog.tsx`) — opens via `?inquiry=<slug>` / `?inquiry=selection`
   / `?inquiry=general&pkg=<id>` (global, mounted in layout). Shows selected design(s) + a
   **package** selector + a "describe your site" field. POSTs `{name, email, company, package,
   templates[], message}` to `/api/inquiry`.
4. **Packages + Pricing** (`lib/packages.ts`, `pricing.tsx`) — one-time **Starter (From $500)**,
   **Pro (From $1,500)**, **Custom (Let's talk · from $3k)**. Emphasis: full source code,
   you own the repo. Single source feeds both the pricing section and the inquiry chips.
5. **Inquiry backend** (`api/inquiry` + `lib/inquiries.ts`) — persists to Upstash list (or
   in-memory) and emails the studio via Resend when keys are set; always `console.info`s.

## Conventions & gotchas (IMPORTANT)

- **lucide-react is v1 here — brand/social icons were REMOVED.** Do NOT import
  `Instagram`, `Github`, `Twitter`, `Linkedin`, `Slack`, `Apple`, `Google`, `Figma`,
  etc. (build fails). Use generic glyphs; render social/store links as plain text.
- **Demos are static design showcases** — do not add working nav/CTAs to them; keep the
  no-op `go`. Don't reintroduce pricing/trials/mock-data into demos.
- **Korean fonts load via CDN:** a remote `@import url(...)` in CSS is stripped by the
  bundler — load the font *stylesheet* with a `<link>` in `app/layout.tsx` (React 19 hoists
  it), and define `@font-face` directly for self-referenced files (Paperlogy). Fonts depend
  on jsdelivr at runtime; offline → system fallback.
- **Graceful-fallback pattern for all secrets.** App runs fully with NO keys:
  - No Resend keys (`RESEND_API_KEY` / `INQUIRY_NOTIFY_EMAIL`) → inquiries still saved + logged, no email.
  - No Upstash keys → inquiries (and parked quota) use in-memory fallback (resets on restart).
  - No Clerk keys → auth bypassed (`"dev-user"` stub); ClerkProvider/middleware no-op. *(Parked.)*
  - No `ANTHROPIC_API_KEY` → `/api/generate` returns deterministic `mockDraft`. *(Parked.)*
- **Marquee**: `animate-marquee` utility (globals.css `@theme`); duplicate the list twice
  inside an `overflow-hidden` wrapper.
- **Apostrophes in JSX text** must be escaped (`&apos;`) — and never put `&apos;` inside
  plain JS string literals (renders literally).

## Run / build / verify

```bash
npm run dev -- -p 3100     # port 3000 is occupied by an unrelated Clerk app on this machine
npm run build              # source of truth (SSG ~129 pages + type check)
npx next start -p 3100     # serve the production build
```
Internet is required at build (next/font/google) and at runtime (Wanted Sans / Paperlogy CDN).
Note: in **dev**, the gallery mounts ~20 preview iframes, so first load is slow — use a
production build to judge real speed.

## Environment variables (.env.local — all optional in dev, see .env.example)

| Var | Purpose | Without it |
|---|---|---|
| `RESEND_API_KEY` / `INQUIRY_NOTIFY_EMAIL` | Email the studio on new inquiry | saved + logged, no email |
| `INQUIRY_FROM_EMAIL` | Verified sender | Resend sandbox sender |
| `UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` | Durable inquiry store (+ parked quota) | in-memory |
| `ANTHROPIC_API_KEY` | *(Parked)* real Claude drafts | mock drafts |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` / `CLERK_SECRET_KEY` | *(Parked)* login + route protection | auth bypassed |
| `FREE_DRAFT_LIMIT` | *(Parked)* free drafts per account | 5 |

## Parked (in repo, not in the live UX)

The **self-serve AI website builder** was built then shelved when the model settled on
done-for-you + code handover. Still present but **not linked anywhere**: `/build/[slug]`,
`components/draft/build-studio.tsx`, `app/api/generate`, `lib/draft-schema.ts`, `lib/auth.ts`,
`lib/usage.ts`, Clerk/Anthropic/quota wiring. `draft-site.tsx` (data-driven renderer) is the
reusable core if a self-edit feature is ever revived. Leave parked unless asked to remove.

## Known follow-ups / not done yet

- Brand name "Lumio" is a placeholder (`lib/site.ts`).
- `/api/inquiry` emails/logs only — no CRM; no payment (Stripe) on the inquiry yet.
- Fonts depend on the jsdelivr CDN; consider self-hosting woff2 via `next/font/local`.
- Page-thumbnail grid caps at 4 pages; some templates have 5 (last one is dropped).
