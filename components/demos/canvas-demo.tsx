"use client";

import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

// ── Canvas · Portfolio demo ──────────────────────────────────────────────
// Ultra-minimal designer portfolio shown as a static design showcase: all of
// its pages (Home / Work / About / Contact) are stacked vertically. The nav and
// CTAs are visual only (no interactivity), so the focus stays on the design.
// Generous negative space, typographic rhythm, monochrome zinc/neutral palette.
// No fake metrics, no client logo cloud — project imagery is curated tone blocks.

type Page = "Home" | "Work" | "About" | "Contact";
const pages: Page[] = ["Home", "Work", "About", "Contact"];

const featured = [
  { name: "Halcyon", category: "Brand & Web", year: "2026", tone: "from-zinc-200 to-zinc-300" },
  { name: "Monot", category: "Product Design", year: "2025", tone: "from-orange-100 to-amber-200" },
  { name: "Vertex Finance", category: "Design System", year: "2025", tone: "from-blue-100 to-indigo-200" },
  { name: "Lumen", category: "Identity", year: "2024", tone: "from-emerald-100 to-teal-200" },
];

const archive = [
  ["05", "Quanta", "Web Design", "2024"],
  ["06", "Northwind", "Art Direction", "2023"],
  ["07", "Studio Onez", "Brand", "2023"],
  ["08", "Aperture", "Editorial", "2022"],
];

const services = [
  "Brand identity",
  "Web design",
  "Product / UI",
  "Design systems",
  "Art direction",
  "Prototyping",
];

const process = [
  { step: "01", title: "Listen", body: "We start with the problem, not the pixels — understanding the audience, the constraints and what success actually looks like." },
  { step: "02", title: "Shape", body: "Type, grid and tone come first. A small set of decisions, made deliberately, that the whole project hangs from." },
  { step: "03", title: "Refine", body: "We iterate in the open, in real components — so what you sign off is what ships, not a flat picture of it." },
];

function ProjectCard({ name, category, year, tone, index }: {
  name: string;
  category: string;
  year: string;
  tone: string;
  index: number;
}) {
  return (
    <div className="group cursor-pointer">
      <div className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br ${tone}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.6),transparent_55%)]" />
        <span className="absolute left-5 top-5 font-mono text-sm text-neutral-500">
          0{index + 1}
        </span>
        <div className="absolute right-5 top-5 grid size-9 place-items-center rounded-full bg-white/70 opacity-0 transition-opacity group-hover:opacity-100">
          <ArrowUpRight className="size-4" />
        </div>
      </div>
      <div className="mt-4 flex items-baseline justify-between">
        <h3 className="text-xl font-medium tracking-tight">{name}</h3>
        <span className="font-mono text-sm text-neutral-400">{year}</span>
      </div>
      <p className="mt-1 text-sm text-neutral-500">{category}</p>
    </div>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      {/* hero */}
      <header className="mx-auto max-w-5xl px-6 pb-24 pt-16 md:pt-24">
        <p className="font-mono text-sm text-neutral-400">
          Seoul, KR — Independent design studio
        </p>
        <h1 className="mt-6 text-balance text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl">
          Crafting brands &amp;
          <br />
          interfaces with
          <br />
          <span className="text-neutral-400">intent and care.</span>
        </h1>
        <div className="mt-10 flex flex-wrap items-center gap-3 font-mono text-sm">
          <button
            onClick={() => go("Work")}
            className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-6 py-2.5 text-white transition-opacity hover:opacity-90"
          >
            View work
            <ArrowUpRight className="size-4" />
          </button>
          <button
            onClick={() => go("Contact")}
            className="rounded-full border border-neutral-300 px-6 py-2.5 text-neutral-600 transition-colors hover:border-neutral-900 hover:text-neutral-900"
          >
            Get in touch
          </button>
        </div>
      </header>

      {/* featured work preview */}
      <section className="mx-auto max-w-5xl px-6">
        <div className="flex items-center justify-between border-t border-neutral-200 pt-6">
          <h2 className="font-mono text-sm uppercase tracking-widest text-neutral-400">
            Selected Work
          </h2>
          <button
            onClick={() => go("Work")}
            className="font-mono text-sm text-neutral-400 transition-colors hover:text-neutral-900"
          >
            All projects
          </button>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2">
          {featured.map((p, i) => (
            <ProjectCard key={p.name} index={i} {...p} />
          ))}
        </div>
      </section>

      {/* about teaser */}
      <section className="mx-auto max-w-5xl px-6 py-28">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-balance text-3xl font-medium leading-snug tracking-tight md:text-4xl">
              I help founders turn fuzzy ideas into clear, confident products.
            </h2>
          </div>
          <div className="space-y-6 text-neutral-600">
            <p>
              For the past decade I&apos;ve partnered with startups and studios to
              shape identities, websites, and product interfaces — work that has to
              look effortless and perform under pressure.
            </p>
            <button
              onClick={() => go("About")}
              className="inline-flex items-center gap-2 font-mono text-sm text-neutral-500 underline-offset-4 transition-colors hover:text-neutral-900 hover:underline"
            >
              More about the studio
              <ArrowUpRight className="size-4" />
            </button>
          </div>
        </div>
      </section>

      <ContactStrip go={go} />
    </>
  );
}

function WorkPage() {
  return (
    <>
      <header className="mx-auto max-w-5xl px-6 pb-16 pt-16 md:pt-24">
        <p className="font-mono text-sm text-neutral-400">Work</p>
        <h1 className="mt-6 text-balance text-5xl font-medium leading-[1.05] tracking-tight md:text-7xl">
          Selected projects,
          <br />
          <span className="text-neutral-400">2022 — 2026.</span>
        </h1>
        <p className="mt-8 max-w-md text-neutral-600">
          A small, considered body of work — brand systems, websites and product
          interfaces built one decision at a time.
        </p>
      </header>

      <section className="mx-auto max-w-5xl px-6">
        <div className="grid gap-x-6 gap-y-14 md:grid-cols-2">
          {featured.map((p, i) => (
            <ProjectCard key={p.name} index={i} {...p} />
          ))}
        </div>

        {/* archive list */}
        <div className="mt-20 flex items-center justify-between border-t border-neutral-200 pt-6">
          <h2 className="font-mono text-sm uppercase tracking-widest text-neutral-400">
            Archive
          </h2>
          <span className="font-mono text-sm text-neutral-400">Earlier work</span>
        </div>
        <div className="mt-4">
          {archive.map(([n, name, cat, year]) => (
            <a
              key={name}
              href="#"
              onClick={(e) => e.preventDefault()}
              className="group flex items-center gap-4 border-b border-neutral-200 py-6 transition-colors hover:bg-neutral-50"
            >
              <span className="w-8 font-mono text-sm text-neutral-400">{n}</span>
              <span className="flex-1 text-xl font-medium tracking-tight transition-transform group-hover:translate-x-2">
                {name}
              </span>
              <span className="hidden font-mono text-sm text-neutral-400 sm:block">
                {cat}
              </span>
              <span className="w-12 text-right font-mono text-sm text-neutral-400">
                {year}
              </span>
              <ArrowUpRight className="size-4 text-neutral-400 opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          ))}
        </div>
      </section>

      <div className="py-28" />
    </>
  );
}

function AboutPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <header className="mx-auto max-w-5xl px-6 pb-16 pt-16 md:pt-24">
        <p className="font-mono text-sm text-neutral-400">About</p>
        <h1 className="mt-6 text-balance text-4xl font-medium leading-[1.1] tracking-tight md:text-6xl">
          A one-person studio,
          <br />
          <span className="text-neutral-400">obsessed with the details.</span>
        </h1>
      </header>

      <section className="mx-auto max-w-5xl px-6">
        <div className="grid gap-12 border-t border-neutral-200 pt-12 md:grid-cols-2">
          <div className="space-y-6 text-neutral-600">
            <p>
              For the past decade I&apos;ve partnered with startups and studios to
              shape identities, websites, and product interfaces — work that has to
              look effortless and perform under pressure.
            </p>
            <p>
              I work directly, with no layers in between. That means fewer
              hand-offs, faster decisions, and a clearer line from the first
              conversation to the thing that ships.
            </p>
          </div>
          <div>
            <h2 className="font-mono text-sm uppercase tracking-widest text-neutral-400">
              Services
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-6 font-mono text-sm">
              {services.map((s) => (
                <span key={s} className="text-neutral-500">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* process */}
      <section className="mx-auto max-w-5xl px-6 py-28">
        <h2 className="font-mono text-sm uppercase tracking-widest text-neutral-400">
          How I work
        </h2>
        <div className="mt-10 grid gap-12 md:grid-cols-3">
          {process.map((p) => (
            <div key={p.step} className="border-t border-neutral-200 pt-6">
              <span className="font-mono text-sm text-neutral-400">{p.step}</span>
              <h3 className="mt-3 text-xl font-medium tracking-tight">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <ContactStrip go={go} />
    </>
  );
}

function ContactPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-28 pt-16 md:pt-24">
      <p className="font-mono text-sm text-neutral-400">Contact</p>
      <h1 className="mt-6 text-balance text-4xl font-medium leading-[1.1] tracking-tight md:text-6xl">
        Have a project
        <br />
        <span className="text-neutral-400">in mind?</span>
      </h1>

      <div className="mt-16 grid gap-16 border-t border-neutral-200 pt-12 md:grid-cols-2">
        <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              placeholder="Name"
              className="h-12 rounded-lg border border-neutral-300 bg-white px-4 text-sm outline-none focus:border-neutral-900"
            />
            <input
              type="email"
              placeholder="Email"
              className="h-12 rounded-lg border border-neutral-300 bg-white px-4 text-sm outline-none focus:border-neutral-900"
            />
          </div>
          <textarea
            rows={5}
            placeholder="Tell me about the project"
            className="rounded-lg border border-neutral-300 bg-white p-4 text-sm outline-none focus:border-neutral-900"
          />
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-neutral-900 px-7 text-sm text-white transition-opacity hover:opacity-90">
            Send message
            <ArrowUpRight className="size-4" />
          </button>
        </form>

        <div>
          <h2 className="font-mono text-sm uppercase tracking-widest text-neutral-400">
            Elsewhere
          </h2>
          <div className="mt-6 grid gap-4 font-mono text-sm text-neutral-500">
            <span className="text-neutral-900">hello@canvas.studio</span>
            <a href="#" onClick={(e) => e.preventDefault()} className="transition-colors hover:text-neutral-900">
              Dribbble
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className="transition-colors hover:text-neutral-900">
              Read.cv
            </a>
            <a href="#" onClick={(e) => e.preventDefault()} className="transition-colors hover:text-neutral-900">
              Are.na
            </a>
          </div>
          <p className="mt-10 max-w-xs text-sm leading-relaxed text-neutral-600">
            Currently taking on a small number of projects for late 2026. The best
            way to start is a short note about what you&apos;re making.
          </p>
        </div>
      </div>
    </section>
  );
}

function ContactStrip({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 py-28 text-center">
        <p className="font-mono text-sm text-neutral-400">Have a project in mind?</p>
        <button
          onClick={() => go("Contact")}
          className="mt-6 inline-block text-balance text-4xl font-medium tracking-tight underline-offset-8 hover:underline md:text-6xl"
        >
          Let&apos;s work together
        </button>
        <div className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2 font-mono text-sm text-neutral-500">
          <span className="text-neutral-900">hello@canvas.studio</span>
          <button onClick={() => go("Work")} className="transition-colors hover:text-neutral-900">
            Work
          </button>
          <button onClick={() => go("About")} className="transition-colors hover:text-neutral-900">
            About
          </button>
        </div>
      </section>

      {/* tools marquee */}
      <section className="border-y border-neutral-200 py-5">
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-8 pr-8 font-mono text-sm uppercase tracking-widest text-neutral-400">
            {[...Array(2)].flatMap((_, k) =>
              ["Brand", "Web", "Product", "Type", "Motion", "Systems"].map((t) => (
                <span key={`${k}-${t}`} className="flex items-center gap-8">
                  {t} <span className="text-neutral-300">/</span>
                </span>
              )),
            )}
          </div>
        </div>
      </section>
    </>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-neutral-200 bg-neutral-50 py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-400">
        {name}
      </span>
    </div>
  );
}

export function CanvasDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Work: <WorkPage />,
    About: <AboutPage go={go} />,
    Contact: <ContactPage />,
  };

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900 antialiased">
      {/* nav (visual only) */}
      <nav className="border-b border-neutral-200">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
          <span className="font-medium tracking-tight">Canvas</span>
          <div className="hidden gap-8 font-mono text-sm text-neutral-500 sm:flex">
            {pages.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
          <span className="inline-flex items-center gap-2 font-mono text-sm text-neutral-500">
            <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
            Available
          </span>
        </div>
      </nav>

      {/* a single page, or all pages stacked */}
      {page && pageEls[page] ? (
        pageEls[page]
      ) : (
        <>
          {pageEls.Home}
          <PageDivider name="Work" />
          {pageEls.Work}
          <PageDivider name="About" />
          {pageEls.About}
          <PageDivider name="Contact" />
          {pageEls.Contact}
        </>
      )}

      {/* footer */}
      <footer className="border-t border-neutral-200 py-8">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 font-mono text-xs text-neutral-400">
          <span>© 2026 Canvas Studio</span>
          <div className="flex gap-6">
            {pages.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
          <span>Made with intent</span>
        </div>
      </footer>
    </div>
  );
}
