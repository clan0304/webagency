"use client";

import type { ReactNode } from "react";
import { ArrowUpRight, AtSign, Camera, Mail } from "lucide-react";

// ── Aperture · Photography demo ──────────────────────────────────────────
// Dark, image-forward portfolio. All of its pages (Home / Work / Series / About /
// Contact) are stacked vertically as a static design showcase — the nav and CTAs
// are visual only (no interactivity), so the focus stays on the design. Photos
// are warm-toned gradient frames (no assets needed).

type Page = "Home" | "Work" | "Series" | "About" | "Contact";
const pages: Page[] = ["Home", "Work", "Series", "About", "Contact"];

const gallery = [
  { tone: "from-amber-700 to-orange-900", span: "row-span-2", label: "Dunes / 2026" },
  { tone: "from-stone-500 to-stone-800", span: "", label: "Atelier" },
  { tone: "from-rose-800 to-amber-900", span: "", label: "Golden hour" },
  { tone: "from-neutral-600 to-neutral-900", span: "row-span-2", label: "Portrait No.4" },
  { tone: "from-orange-700 to-red-900", span: "", label: "Market" },
  { tone: "from-amber-600 to-stone-800", span: "", label: "Coastline" },
  { tone: "from-zinc-600 to-zinc-900", span: "", label: "Rooftops" },
  { tone: "from-rose-900 to-stone-900", span: "row-span-2", label: "Still life" },
  { tone: "from-amber-800 to-neutral-900", span: "", label: "Harvest" },
  { tone: "from-indigo-900 to-stone-900", span: "", label: "Blue hour" },
];

const series = [
  { name: "Northern Light", count: "24 frames", tone: "from-indigo-800 to-stone-900" },
  { name: "City After Rain", count: "18 frames", tone: "from-zinc-600 to-zinc-900" },
  { name: "Desert Study", count: "30 frames", tone: "from-orange-700 to-amber-900" },
  { name: "Harbour Mornings", count: "21 frames", tone: "from-sky-900 to-stone-900" },
  { name: "Market Colour", count: "16 frames", tone: "from-rose-800 to-amber-900" },
  { name: "Faces of Lisbon", count: "27 frames", tone: "from-stone-600 to-neutral-900" },
];

const process = [
  { step: "01", title: "Brief", body: "We talk through mood, location, and the feeling you want the frames to carry." },
  { step: "02", title: "Shoot", body: "A relaxed session on film and digital — no rushing the half-second that matters." },
  { step: "03", title: "Edit", body: "A hand-graded selection delivered as high-resolution files, ready to print." },
];

function GalleryGrid({ items }: { items: typeof gallery }) {
  return (
    <div className="grid auto-rows-[180px] grid-cols-2 gap-3 md:grid-cols-4">
      {items.map((g, i) => (
        <div
          key={i}
          className={`group relative overflow-hidden rounded-xl bg-gradient-to-br ${g.tone} ${g.span}`}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_20%,rgba(255,255,255,0.2),transparent_55%)]" />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-3 opacity-0 transition-opacity group-hover:opacity-100">
            <span className="font-mono text-xs text-white/90">{g.label}</span>
            <ArrowUpRight className="size-4 text-white/90" />
          </div>
        </div>
      ))}
    </div>
  );
}

function SeriesGrid({ go }: { go: (p: Page) => void }) {
  return (
    <div className="grid gap-5 md:grid-cols-3">
      {series.map((s) => (
        <button key={s.name} onClick={() => go("Series")} className="group text-left">
          <div className={`relative aspect-[4/3] overflow-hidden rounded-xl bg-gradient-to-br ${s.tone}`}>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <div className="font-serif text-xl">{s.name}</div>
              <div className="font-mono text-xs text-white/60">{s.count}</div>
            </div>
            <div className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-white/10 opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
              <ArrowUpRight className="size-4" />
            </div>
          </div>
        </button>
      ))}
    </div>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      {/* hero */}
      <header className="mx-auto max-w-7xl px-6 pt-10">
        <h1 className="max-w-4xl text-balance font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl">
          Light, caught at the
          <span className="italic text-amber-400"> right moment.</span>
        </h1>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
          <p className="max-w-md text-neutral-400">
            Mira Okafor — photographer working across portrait, travel, and
            editorial. Based in Lisbon, shooting worldwide.
          </p>
          <span className="font-mono text-sm text-neutral-500">
            Available — Summer 2026
          </span>
        </div>

        {/* hero feature image */}
        <div className="relative mt-10 aspect-[21/9] overflow-hidden rounded-2xl bg-gradient-to-br from-amber-700 via-orange-800 to-neutral-950">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,200,120,0.35),transparent_55%)]" />
          <div className="absolute bottom-5 left-5 font-mono text-sm text-white/80">
            ☀ Sahara, Morocco — Hasselblad 907X
          </div>
        </div>
      </header>

      {/* selected frames preview */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="font-serif text-3xl tracking-tight md:text-4xl">
            Selected frames
          </h2>
          <button
            onClick={() => go("Work")}
            className="text-sm text-neutral-400 underline-offset-4 hover:text-white hover:underline"
          >
            View archive
          </button>
        </div>
        <GalleryGrid items={gallery.slice(0, 6)} />
      </section>

      {/* series preview */}
      <section className="border-y border-white/10 bg-white/[0.02] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 flex items-end justify-between">
            <h2 className="font-serif text-3xl tracking-tight md:text-4xl">Series</h2>
            <button
              onClick={() => go("Series")}
              className="text-sm text-neutral-400 underline-offset-4 hover:text-white hover:underline"
            >
              All series
            </button>
          </div>
          <SeriesGrid go={go} />
        </div>
      </section>

      {/* about teaser */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br from-stone-600 to-neutral-900">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.2),transparent_55%)]" />
          </div>
          <div className="flex flex-col justify-center">
            <p className="font-mono text-sm text-amber-400">About</p>
            <h2 className="mt-4 font-serif text-3xl leading-snug tracking-tight md:text-4xl">
              I chase the half-second before a moment becomes a memory.
            </h2>
            <p className="mt-5 text-neutral-400">
              Twelve years behind the lens, from magazine covers to quiet personal
              series. I shoot on film and digital, and I care more about feeling
              than perfection.
            </p>
            <button
              onClick={() => go("About")}
              className="mt-8 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm hover:bg-white/10"
            >
              More about me
              <ArrowUpRight className="size-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function WorkPage({ go }: { go: (p: Page) => void }) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <p className="font-mono text-sm text-amber-400">Work</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight md:text-6xl">The archive</h1>
      <p className="mt-4 max-w-md text-neutral-400">
        A selection of frames from portrait, travel, and editorial sessions —
        shot across the last few years, on film and digital.
      </p>

      <div className="mt-12">
        <GalleryGrid items={gallery} />
      </div>

      <div className="mt-16 rounded-2xl border border-white/10 bg-white/[0.02] p-10 text-center">
        <h2 className="font-serif text-2xl tracking-tight md:text-3xl">
          Looking for a specific kind of frame?
        </h2>
        <p className="mx-auto mt-3 max-w-md text-neutral-400">
          Prints from the archive are available on request, and most work can be
          licensed for editorial use.
        </p>
        <button
          onClick={() => go("Contact")}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3 text-sm font-medium text-neutral-950"
        >
          Get in touch
          <ArrowUpRight className="size-4" />
        </button>
      </div>
    </section>
  );
}

function SeriesPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="font-mono text-sm text-amber-400">Series</p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight md:text-6xl">
          Ongoing bodies of work
        </h1>
        <p className="mt-4 max-w-md text-neutral-400">
          Longer projects, shot over months rather than minutes — each one a study
          in a single place, time, or light.
        </p>

        <div className="mt-12">
          <SeriesGrid go={go} />
        </div>
      </section>

      <section className="border-t border-white/10 py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-3xl leading-tight tracking-tight md:text-4xl">
            A series is just patience with a shutter.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-neutral-400">
            I return to the same streets and shorelines until the light agrees —
            the frames you see here are the ones that finally did.
          </p>
        </div>
      </section>
    </>
  );
}

function AboutPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <p className="font-mono text-sm text-amber-400">About</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight md:text-6xl">
          I chase the half-second before a moment becomes a memory.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-neutral-400">
          Twelve years behind the lens, from magazine covers to quiet personal
          series. I shoot on film and digital, and I care more about feeling than
          perfection — the slight grain, the imperfect light, the frame that feels
          true.
        </p>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-8">
        <div className="relative aspect-[16/7] overflow-hidden rounded-2xl bg-gradient-to-br from-stone-600 via-stone-700 to-neutral-900">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(255,200,120,0.2),transparent_55%)]" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="font-serif text-2xl tracking-tight md:text-3xl">How a shoot runs</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {process.map((p) => (
            <div key={p.step} className="border-t border-white/10 pt-6">
              <div className="font-mono text-sm text-amber-400">{p.step}</div>
              <h3 className="mt-2 font-serif text-2xl">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="mx-auto max-w-2xl px-6 py-20 text-center">
          <h2 className="font-serif text-3xl tracking-tight md:text-4xl">
            Let&apos;s make something together.
          </h2>
          <p className="mt-3 text-neutral-400">
            Portraits, weddings, travel, editorial — tell me what you have in mind.
          </p>
          <button
            onClick={() => go("Contact")}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3 text-sm font-medium text-neutral-950"
          >
            Book a shoot
            <ArrowUpRight className="size-4" />
          </button>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-16">
      <p className="font-mono text-sm text-amber-400">Contact</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight md:text-6xl">Book a session</h1>
      <p className="mt-4 max-w-md text-neutral-400">
        Portraits, weddings, travel, editorial. Tell me what you&apos;re dreaming
        up and I&apos;ll get back within a day or two.
      </p>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              placeholder="Name"
              className="h-12 rounded-lg border border-white/15 bg-white/[0.03] px-4 text-sm outline-none placeholder:text-neutral-500 focus:border-amber-400"
            />
            <input
              type="email"
              placeholder="Email"
              className="h-12 rounded-lg border border-white/15 bg-white/[0.03] px-4 text-sm outline-none placeholder:text-neutral-500 focus:border-amber-400"
            />
          </div>
          <textarea
            rows={5}
            placeholder="What are you dreaming up?"
            className="rounded-lg border border-white/15 bg-white/[0.03] p-4 text-sm outline-none placeholder:text-neutral-500 focus:border-amber-400"
          />
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-amber-400 px-7 text-sm font-medium text-neutral-950">
            <Mail className="size-4" />
            Send message
          </button>
        </form>

        <div>
          <h2 className="font-serif text-2xl">Studio</h2>
          <div className="mt-6 grid gap-6">
            <div className="border-t border-white/10 pt-4">
              <div className="font-medium">Email</div>
              <div className="mt-1 flex items-center gap-2 font-mono text-sm text-neutral-400">
                <Mail className="size-4 text-amber-400" />
                mira@aperture.photo
              </div>
            </div>
            <div className="border-t border-white/10 pt-4">
              <div className="font-medium">Social</div>
              <div className="mt-1 flex items-center gap-2 font-mono text-sm text-neutral-400">
                <AtSign className="size-4 text-amber-400" />
                aperture
              </div>
            </div>
            <div className="border-t border-white/10 pt-4">
              <div className="font-medium">Based in</div>
              <div className="mt-1 font-mono text-sm text-neutral-400">
                Lisbon · shooting worldwide
              </div>
            </div>
          </div>
          <p className="mt-8 text-sm text-neutral-400">
            For licensing &amp; press, the same inbox reaches me fastest.
          </p>
        </div>
      </div>
    </section>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-white/10 bg-white/[0.02] py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber-400/70">
        {name}
      </span>
    </div>
  );
}

export function ApertureDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Work: <WorkPage go={go} />,
    Series: <SeriesPage go={go} />,
    About: <AboutPage go={go} />,
    Contact: <ContactPage />,
  };

  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-100 antialiased">
      {/* nav (visual only) */}
      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
          <span className="flex items-center gap-2 text-lg font-medium tracking-tight">
            <Camera className="size-5 text-amber-400" />
            Aperture
          </span>
          <div className="hidden gap-8 text-sm md:flex">
            {pages.map((p) => (
              <span key={p} className="text-neutral-400">
                {p}
              </span>
            ))}
          </div>
          <span className="rounded-full border border-white/20 px-4 py-1.5 text-sm">
            Book a shoot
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
          <PageDivider name="Series" />
          {pageEls.Series}
          <PageDivider name="About" />
          {pageEls.About}
          <PageDivider name="Contact" />
          {pageEls.Contact}
        </>
      )}

      {/* footer */}
      <footer className="border-t border-white/10 py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-4">
          <div>
            <span className="flex items-center gap-2 text-lg font-medium tracking-tight">
              <Camera className="size-5 text-amber-400" />
              Aperture
            </span>
            <p className="mt-3 max-w-xs text-sm text-neutral-500">
              Photography by Mira Okafor — portrait, travel, and editorial.
            </p>
          </div>
          {[
            ["Explore", ["Work", "Series", "About"]],
            ["Studio", ["About", "Book a shoot", "Contact"]],
            ["Connect", ["Email", "Social", "Licensing"]],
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
        <div className="mx-auto mt-10 flex max-w-7xl items-center justify-between px-6 font-mono text-xs text-neutral-500">
          <span>© 2026 Aperture Studio</span>
          <span>Lisbon · Worldwide</span>
        </div>
      </footer>
    </div>
  );
}
