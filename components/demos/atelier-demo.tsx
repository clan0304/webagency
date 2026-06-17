"use client";

import type { ReactNode } from "react";
import { ArrowUpRight, Asterisk } from "lucide-react";

// ── Atelier · Creative agency demo ───────────────────────────────────────
// Bold, expressive studio site shown as a static design showcase: all of its
// pages (Home / Work / Studio / Contact) are stacked vertically — the nav and
// CTAs are visual only (no interactivity), so the focus stays on the design.
// Oversized type, off-white canvas, strong color blocks, serif italic accents
// (Playfair). Distinct from the minimal Canvas portfolio.

type Page = "Home" | "Work" | "Studio" | "Contact";
const pages: Page[] = ["Home", "Work", "Studio", "Contact"];

const work = [
  { name: "Halcyon", type: "Brand Identity", tone: "from-rose-400 to-orange-300", year: "26" },
  { name: "Vertex", type: "Website + Motion", tone: "from-indigo-500 to-violet-400", year: "26" },
  { name: "Monot", type: "Art Direction", tone: "from-lime-400 to-emerald-300", year: "25" },
  { name: "Lumen", type: "Campaign", tone: "from-amber-400 to-rose-300", year: "25" },
  { name: "Solene", type: "Packaging", tone: "from-fuchsia-500 to-rose-300", year: "25" },
  { name: "Aperture", type: "Web Design", tone: "from-cyan-400 to-sky-300", year: "24" },
];

const services = [
  "Branding",
  "Web Design",
  "Motion",
  "Strategy",
  "Art Direction",
  "Packaging",
];

const capabilities = [
  { title: "Brand Identity", body: "Naming, logo systems, type, color and the rules that hold it together across everything you make." },
  { title: "Web & Digital", body: "Sites and products that move — designed and built to feel as good as they look." },
  { title: "Motion & Film", body: "Title work, social cutdowns and campaign films that give a brand its rhythm." },
  { title: "Art Direction", body: "Photography, set, and styling direction for shoots that earn a second look." },
];

function Hero({ go }: { go: (p: Page) => void }) {
  return (
    <header className="mx-auto max-w-7xl px-6 pb-16 pt-12 md:pt-20">
      <h1 className="text-[14vw] font-semibold leading-[0.9] tracking-tighter md:text-[10rem]">
        We design
        <br />
        brands people{" "}
        <span className="font-serif italic font-normal text-rose-600">
          remember.
        </span>
      </h1>
      <div className="mt-12 grid gap-8 border-t border-neutral-300 pt-8 md:grid-cols-3">
        <p className="max-w-md text-lg text-neutral-600 md:col-span-2">
          Atelier is an independent design studio building bold identities,
          websites, and campaigns for ambitious teams — work that earns
          attention and keeps it.
        </p>
        <div className="flex items-start justify-start md:justify-end">
          <button
            onClick={() => go("Work")}
            className="group inline-flex items-center gap-2 text-lg font-medium"
          >
            See our work
            <span className="grid size-9 place-items-center rounded-full bg-neutral-950 text-white transition-transform group-hover:rotate-45">
              <ArrowUpRight className="size-4" />
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

function ServicesMarquee() {
  return (
    <section className="border-y border-neutral-950 bg-neutral-950 py-5 text-[#f3f1ec]">
      <div className="relative overflow-hidden">
        <div className="flex w-max animate-marquee items-center gap-6 pr-6 text-3xl font-medium tracking-tight md:text-4xl">
          {[...Array(2)].flatMap((_, k) =>
            services.map((s) => (
              <span key={`${k}-${s}`} className="flex items-center gap-6">
                {s}
                <Asterisk className="size-6 text-rose-500" />
              </span>
            )),
          )}
        </div>
      </div>
    </section>
  );
}

function WorkCard({ name, type, tone, year }: { name: string; type: string; tone: string; year: string }) {
  return (
    <div className="group cursor-pointer">
      <div
        className={`relative aspect-[16/11] overflow-hidden rounded-3xl bg-gradient-to-br ${tone}`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
        <span className="absolute right-6 top-6 font-serif text-2xl italic text-white/80">
          &apos;{year}
        </span>
        <div className="absolute bottom-6 left-6 flex translate-y-2 items-center gap-2 text-white opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <span className="grid size-10 place-items-center rounded-full bg-white text-neutral-950">
            <ArrowUpRight className="size-5" />
          </span>
          <span className="text-lg font-medium">View case study</span>
        </div>
      </div>
      <div className="mt-4 flex items-baseline justify-between">
        <h3 className="text-2xl font-semibold tracking-tight">{name}</h3>
        <span className="text-neutral-500">{type}</span>
      </div>
    </div>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <Hero go={go} />
      <ServicesMarquee />

      {/* selected work preview */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="flex items-end justify-between">
          <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
            Selected work
          </h2>
          <button
            onClick={() => go("Work")}
            className="font-serif text-xl italic text-neutral-500 hover:text-neutral-950"
          >
            View all
          </button>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {work.slice(0, 4).map((p) => (
            <WorkCard key={p.name} {...p} />
          ))}
        </div>
      </section>

      {/* approach */}
      <section className="border-t border-neutral-300">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="font-serif text-xl italic text-rose-600">How we work</p>
          <div className="mt-10 grid gap-12 md:grid-cols-3">
            {[
              ["01", "Listen", "We dig into your goals, audience, and what makes you different — before a single pixel moves."],
              ["02", "Make", "Rapid concepts, tight feedback loops, and craft obsession until it feels inevitable."],
              ["03", "Launch", "We ship it polished and set you up to run with it — guidelines, files, and support."],
            ].map(([n, title, body]) => (
              <div key={n} className="border-t border-neutral-950 pt-5">
                <span className="font-serif text-2xl italic text-neutral-400">{n}</span>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-neutral-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactBanner go={go} />
    </>
  );
}

function WorkPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-12 md:pt-16">
        <p className="font-serif text-xl italic text-rose-600">Selected work</p>
        <h1 className="mt-3 text-[12vw] font-semibold leading-[0.9] tracking-tighter md:text-[8rem]">
          Work that
          <br />
          gets{" "}
          <span className="font-serif italic font-normal text-rose-600">noticed.</span>
        </h1>
        <p className="mt-8 max-w-xl text-lg text-neutral-600">
          A selection of identities, sites, and campaigns built with studio
          partners over the past few years.
        </p>
      </section>

      <ServicesMarquee />

      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="grid gap-6 md:grid-cols-2">
          {work.map((p) => (
            <WorkCard key={p.name} {...p} />
          ))}
        </div>
      </section>
    </>
  );
}

function StudioPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-12 md:pt-16">
        <p className="font-serif text-xl italic text-rose-600">The studio</p>
        <h1 className="mt-3 text-[12vw] font-semibold leading-[0.9] tracking-tighter md:text-[8rem]">
          Small team,{" "}
          <span className="font-serif italic font-normal text-rose-600">big</span>
          <br />
          ambitions.
        </h1>
        <div className="mt-12 grid gap-8 border-t border-neutral-300 pt-8 md:grid-cols-3">
          <p className="max-w-md text-lg text-neutral-600 md:col-span-2">
            Atelier is an independent design studio. We keep the team tight on
            purpose — every project gets the people who pitched it, from first
            sketch to launch. No layers, no handoffs, no diluted ideas.
          </p>
          <div className="flex items-start justify-start md:justify-end">
            <button
              onClick={() => go("Contact")}
              className="group inline-flex items-center gap-2 text-lg font-medium"
            >
              Start a project
              <span className="grid size-9 place-items-center rounded-full bg-neutral-950 text-white transition-transform group-hover:rotate-45">
                <ArrowUpRight className="size-4" />
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* studio image block */}
      <section className="mx-auto max-w-7xl px-6 pb-8">
        <div className="relative aspect-[16/7] overflow-hidden rounded-3xl bg-gradient-to-br from-rose-400 via-fuchsia-400 to-indigo-500">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.35),transparent_55%)]" />
          <span className="absolute bottom-6 left-6 font-serif text-2xl italic text-white/80">
            The studio, mid-mess.
          </span>
        </div>
      </section>

      {/* capabilities */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="text-4xl font-semibold tracking-tight md:text-5xl">
          What we do
        </h2>
        <div className="mt-12 grid gap-12 md:grid-cols-2">
          {capabilities.map((c) => (
            <div key={c.title} className="border-t border-neutral-950 pt-5">
              <h3 className="text-2xl font-semibold tracking-tight">{c.title}</h3>
              <p className="mt-2 text-neutral-600">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* beliefs */}
      <section className="border-t border-neutral-300">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <p className="font-serif text-xl italic text-rose-600">What we believe</p>
          <div className="mt-10 grid gap-12 md:grid-cols-3">
            {[
              ["Bold beats safe", "Forgettable is the only real risk. We make the brave choice and back it with craft."],
              ["Ideas before pixels", "Every project starts with a sharp thought. Execution is how we prove it."],
              ["Built to be run", "We hand over systems your team can actually use — not files no one can open."],
            ].map(([title, body]) => (
              <div key={title} className="border-t border-neutral-950 pt-5">
                <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-2 text-neutral-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactBanner go={go} />
    </>
  );
}

function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-12 pt-12 md:pt-16">
      <p className="font-serif text-xl italic text-rose-600">Got something in mind?</p>
      <h1 className="mt-3 text-[12vw] font-semibold leading-[0.9] tracking-tighter md:text-[8rem]">
        Let&apos;s make
        <br />
        something{" "}
        <span className="font-serif italic font-normal text-rose-600">bold.</span>
      </h1>

      <div className="mt-14 grid gap-12 border-t border-neutral-300 pt-12 md:grid-cols-2">
        <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              placeholder="Name"
              className="h-12 rounded-xl border border-neutral-300 bg-white px-4 text-sm outline-none focus:border-neutral-950"
            />
            <input
              type="email"
              placeholder="Email"
              className="h-12 rounded-xl border border-neutral-300 bg-white px-4 text-sm outline-none focus:border-neutral-950"
            />
          </div>
          <input
            placeholder="Company"
            className="h-12 rounded-xl border border-neutral-300 bg-white px-4 text-sm outline-none focus:border-neutral-950"
          />
          <textarea
            rows={5}
            placeholder="Tell us about the project"
            className="rounded-xl border border-neutral-300 bg-white p-4 text-sm outline-none focus:border-neutral-950"
          />
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-neutral-950 px-7 text-sm font-medium text-white transition-opacity hover:opacity-80">
            Start a project
            <ArrowUpRight className="size-4" />
          </button>
        </form>

        <div className="flex flex-col gap-8">
          <div className="border-t border-neutral-950 pt-5">
            <p className="font-serif text-xl italic text-neutral-500">Say hello</p>
            <a
              href="#"
              className="mt-2 inline-flex items-center gap-2 text-2xl font-semibold tracking-tight hover:text-rose-600"
            >
              hello@atelier.studio
            </a>
          </div>
          <div className="border-t border-neutral-950 pt-5">
            <p className="font-serif text-xl italic text-neutral-500">New business</p>
            <p className="mt-2 text-lg text-neutral-700">
              Tell us the shape of the project and a rough timeline — we&apos;ll
              come back within two working days.
            </p>
          </div>
          <div className="border-t border-neutral-950 pt-5">
            <p className="font-serif text-xl italic text-neutral-500">Studio</p>
            <p className="mt-2 text-lg text-neutral-700">
              Mostly remote, often in Lisbon. We work with teams worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactBanner({ go }: { go: (p: Page) => void }) {
  return (
    <section className="border-t border-neutral-300">
      <div className="mx-auto max-w-7xl px-6 py-24 text-center">
        <p className="font-serif text-xl italic text-neutral-500">
          Got something in mind?
        </p>
        <h2 className="mt-4 text-[12vw] font-semibold leading-[0.95] tracking-tighter md:text-[8rem]">
          Let&apos;s make
          <br />
          something{" "}
          <span className="font-serif italic font-normal text-rose-600">bold.</span>
        </h2>
        <button
          onClick={() => go("Contact")}
          className="mt-10 inline-flex items-center gap-2 rounded-full bg-neutral-950 px-8 py-4 text-lg font-medium text-white transition-opacity hover:opacity-80"
        >
          Start a project
          <ArrowUpRight className="size-5" />
        </button>
      </div>
    </section>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-neutral-300 bg-[#f3f1ec] py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-400">
        {name}
      </span>
    </div>
  );
}

export function AtelierDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Work: <WorkPage />,
    Studio: <StudioPage go={go} />,
    Contact: <ContactPage />,
  };

  return (
    <div className="min-h-screen bg-[#f3f1ec] font-sans text-neutral-950 antialiased">
      {/* nav (visual only) */}
      <nav className="border-b border-neutral-300">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <span className="flex items-center text-xl font-semibold tracking-tight">
            Atelier
            <Asterisk className="size-4" />
          </span>
          <div className="hidden gap-8 text-sm text-neutral-500 md:flex">
            {pages.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
          <span className="rounded-full bg-neutral-950 px-5 py-2 text-sm text-white">
            Start a project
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
          <PageDivider name="Studio" />
          {pageEls.Studio}
          <PageDivider name="Contact" />
          {pageEls.Contact}
        </>
      )}

      {/* footer */}
      <footer className="border-t border-neutral-300 py-12">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-4">
          <div>
            <span className="flex items-center text-xl font-semibold tracking-tight">
              Atelier
              <Asterisk className="size-4" />
            </span>
            <p className="mt-3 text-sm text-neutral-500">
              An independent design studio for brands people remember.
            </p>
          </div>
          {[
            ["Studio", ["Work", "Studio", "Approach", "Contact"]],
            ["Explore", ["Selected work", "What we do", "Start a project"]],
            ["Connect", ["Instagram", "Behance", "LinkedIn", "Contact"]],
          ].map(([title, links]) => (
            <div key={title as string}>
              <div className="text-sm font-medium">{title}</div>
              <ul className="mt-4 space-y-2 text-sm text-neutral-500">
                {(links as string[]).map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-7xl px-6 text-xs text-neutral-400">
          © 2026 Atelier Studio. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
