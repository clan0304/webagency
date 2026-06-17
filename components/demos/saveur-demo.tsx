"use client";

import type { ReactNode } from "react";
import { ArrowRight, Clock, MapPin, Phone } from "lucide-react";

// ── Saveur · Restaurant demo ─────────────────────────────────────────────
// Warm, moody fine-dining site shown as a static design showcase: all of its pages
// (Home / Menu / About / Reservations) are stacked vertically — the nav and CTAs are
// visual only (no interactivity), so the focus stays on the design. Serif display type
// (Playfair), menu front-and-center with price leaders, reservation-first CTA,
// atmospheric red/orange tones. Imagery is curated gradient tone blocks (no assets needed).

type Page = "Home" | "Menu" | "About" | "Reservations";
const pages: Page[] = ["Home", "Menu", "About", "Reservations"];

const menu = {
  Starters: [
    ["Burrata & heirloom tomato", "basil oil, aged balsamic", 16],
    ["Tuna crudo", "yuzu, avocado, sesame", 19],
    ["Wild mushroom velouté", "truffle, chive", 14],
    ["Charred octopus", "smoked paprika, salsa verde", 18],
  ],
  Mains: [
    ["Dry-aged ribeye", "bone marrow, charred shallot", 42],
    ["Line-caught sea bass", "fennel, saffron, mussels", 36],
    ["Hand-rolled tagliatelle", "slow ragù, parmesan", 28],
    ["Hearth-roasted chicken", "confit garlic, jus", 30],
  ],
  Desserts: [
    ["Dark chocolate fondant", "salted caramel, gold leaf", 13],
    ["Vanilla bean crème brûlée", "seasonal berries", 11],
    ["Poached pear", "almond, honey, mascarpone", 12],
  ],
};

const courses = [
  { name: "Wood fire", body: "A single open hearth at the centre of the room — every plate touched by flame and smoke." },
  { name: "Seasonal", body: "A short menu that changes as the growers we know by name bring us what is best that week." },
  { name: "Unhurried", body: "One sitting a night. Your table is yours for the evening, never turned." },
];

const gallery = [
  { caption: "The hearth", tone: "from-orange-800 to-[#171210]", span: "row-span-2" },
  { caption: "Cellar", tone: "from-amber-900 to-[#171210]", span: "" },
  { caption: "The pass", tone: "from-red-900 to-[#171210]", span: "" },
  { caption: "Dining room", tone: "from-stone-700 to-[#171210]", span: "row-span-2" },
  { caption: "Morning prep", tone: "from-amber-800 to-[#171210]", span: "" },
  { caption: "Last pour", tone: "from-orange-900 to-[#171210]", span: "" },
];

function Hero({ go }: { go: (p: Page) => void }) {
  return (
    <header className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(217,160,80,0.18),transparent_60%)]" />
      <div className="mx-auto max-w-4xl px-6 pb-16 pt-16 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-amber-100/50">
          Seasonal European · Dinner Tue – Sun
        </p>
        <h1 className="mt-6 text-balance font-serif text-6xl leading-[1.0] tracking-tight text-amber-50 md:text-8xl">
          A table worth
          <br />
          <span className="italic text-amber-400">lingering at.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-amber-100/60">
          Seasonal European plates, a quiet room, and a cellar worth the
          detour. Open for dinner Tuesday through Sunday.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => go("Reservations")}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 px-7 py-3 font-medium text-[#171210] transition-opacity hover:opacity-90"
          >
            Reserve a table
            <ArrowRight className="size-4" />
          </button>
          <button
            onClick={() => go("Menu")}
            className="rounded-full border border-amber-100/20 px-7 py-3 transition-colors hover:bg-amber-100/5"
          >
            View the menu
          </button>
        </div>
      </div>

      {/* atmospheric strip */}
      <div className="mx-auto grid max-w-6xl grid-cols-3 gap-3 px-6">
        {["from-amber-800 to-[#171210]", "from-orange-900 to-[#171210]", "from-stone-700 to-[#171210]"].map(
          (tone, i) => (
            <div
              key={i}
              className={`aspect-[4/3] rounded-xl bg-gradient-to-br ${tone}`}
            />
          ),
        )}
      </div>
    </header>
  );
}

function MenuList({ limit }: { limit?: number }) {
  return (
    <div className="space-y-12">
      {Object.entries(menu).map(([section, items]) => (
        <div key={section}>
          <h3 className="font-serif text-2xl italic text-amber-400">
            {section}
          </h3>
          <div className="mt-5 space-y-5">
            {(limit ? items.slice(0, limit) : items).map(([name, desc, price]) => (
              <div key={name as string} className="flex items-baseline gap-3">
                <div>
                  <div className="text-amber-50">{name}</div>
                  <div className="text-sm text-amber-100/50">{desc}</div>
                </div>
                <div className="mx-2 flex-1 border-b border-dotted border-amber-100/20" />
                <div className="font-serif text-lg text-amber-200">${price}</div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <Hero go={go} />

      {/* story teaser */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="font-mono text-sm text-amber-400">Our story</p>
            <h2 className="mt-4 font-serif text-4xl leading-snug tracking-tight text-amber-50">
              Cooked with fire, served without fuss.
            </h2>
            <p className="mt-5 text-amber-100/60">
              Chef Elena Marchetti built Saveur around a single open hearth and a
              short, changing menu. Ingredients come from growers we know by name,
              and nothing leaves the pass unless it&apos;s worth your evening.
            </p>
            <button
              onClick={() => go("About")}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-amber-100/20 px-7 py-3 text-sm transition-colors hover:bg-amber-100/5"
            >
              Read our story
              <ArrowRight className="size-4" />
            </button>
          </div>
          <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-gradient-to-br from-orange-800 to-stone-900">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,200,120,0.3),transparent_55%)]" />
          </div>
        </div>
      </section>

      {/* menu preview */}
      <section className="border-y border-amber-100/10 bg-black/20 py-24">
        <div className="mx-auto max-w-3xl px-6">
          <h2 className="text-center font-serif text-4xl tracking-tight text-amber-50 md:text-5xl">
            From the menu
          </h2>
          <p className="mt-3 text-center font-mono text-sm text-amber-100/40">
            A taste of tonight · changes with the season
          </p>
          <div className="mt-12">
            <MenuList limit={2} />
          </div>
          <div className="mt-12 text-center">
            <button
              onClick={() => go("Menu")}
              className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3 text-sm font-medium text-[#171210]"
            >
              See the full menu
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </section>

      {/* reservation invite */}
      <section className="mx-auto max-w-2xl px-6 py-24 text-center">
        <h2 className="font-serif text-4xl tracking-tight text-amber-50 md:text-5xl">
          One sitting a night.
        </h2>
        <p className="mx-auto mt-5 max-w-md text-amber-100/60">
          The room is small and the evening is yours. Reserve ahead — your table
          is never turned.
        </p>
        <button
          onClick={() => go("Reservations")}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3 font-medium text-[#171210]"
        >
          Reserve a table
          <ArrowRight className="size-4" />
        </button>
      </section>
    </>
  );
}

function MenuPage({ go }: { go: (p: Page) => void }) {
  return (
    <section className="mx-auto max-w-3xl px-6 py-16">
      <div className="text-center">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-amber-400">
          The menu
        </p>
        <h1 className="mt-4 font-serif text-5xl tracking-tight text-amber-50 md:text-6xl">
          Dinner
        </h1>
        <p className="mt-3 font-mono text-sm text-amber-100/40">
          Served Tuesday – Sunday · changes with the season
        </p>
      </div>

      <div className="mt-14">
        <MenuList />
      </div>

      <div className="mt-14 rounded-2xl border border-amber-100/15 bg-amber-100/[0.03] p-8 text-center">
        <h3 className="font-serif text-2xl text-amber-50">The tasting menu</h3>
        <p className="mx-auto mt-3 max-w-md text-sm text-amber-100/60">
          A five-course journey through the season, hearth to table, at $85 per
          guest. Wine pairing available.
        </p>
        <button
          onClick={() => go("Reservations")}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3 text-sm font-medium text-[#171210]"
        >
          Reserve for the tasting menu
          <ArrowRight className="size-4" />
        </button>
      </div>
    </section>
  );
}

function AboutPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <p className="font-mono text-sm uppercase tracking-[0.3em] text-amber-400">
          Our story
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-tight tracking-tight text-amber-50 md:text-6xl">
          Cooked with fire,
          <br />
          served without fuss.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-amber-100/60">
          Chef Elena Marchetti built Saveur around a single open hearth and a
          short, changing menu. Ingredients come from growers we know by name,
          and nothing leaves the pass unless it&apos;s worth your evening.
        </p>
        <p className="mt-6 font-serif text-xl italic text-amber-200/80">
          — Elena Marchetti, Chef &amp; Owner
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-8">
        <div className="relative aspect-[16/7] overflow-hidden rounded-2xl bg-gradient-to-br from-orange-800 via-red-900 to-stone-900">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(255,200,120,0.3),transparent_55%)]" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          {courses.map((c) => (
            <div key={c.name} className="border-t border-amber-100/15 pt-6">
              <h3 className="font-serif text-2xl text-amber-50">{c.name}</h3>
              <p className="mt-3 text-sm leading-relaxed text-amber-100/60">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* gallery */}
      <section className="mx-auto max-w-6xl px-6 py-8">
        <div className="grid auto-rows-[200px] grid-cols-2 gap-4 md:grid-cols-3">
          {gallery.map((g) => (
            <div
              key={g.caption}
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${g.tone} ${g.span}`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_20%,rgba(255,200,120,0.25),transparent_55%)]" />
              <span className="absolute bottom-4 left-4 font-serif text-lg text-amber-50/80">
                {g.caption}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-amber-100/10">
        <div className="mx-auto max-w-2xl px-6 py-20 text-center">
          <h2 className="font-serif text-4xl tracking-tight text-amber-50">
            Best understood in person.
          </h2>
          <p className="mt-3 text-amber-100/60">
            The room is small. Reserve ahead and let the evening unfold.
          </p>
          <button
            onClick={() => go("Reservations")}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-amber-400 px-7 py-3 font-medium text-[#171210]"
          >
            Reserve a table
            <ArrowRight className="size-4" />
          </button>
        </div>
      </section>
    </>
  );
}

function ReservationsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="font-mono text-sm uppercase tracking-[0.3em] text-amber-400">
        Reservations
      </p>
      <h1 className="mt-3 font-serif text-5xl tracking-tight text-amber-50 md:text-6xl">
        Reserve a table
      </h1>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        {/* form */}
        <form
          className="rounded-2xl border border-amber-100/15 bg-amber-100/[0.03] p-7"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid gap-4">
            <label className="grid gap-1.5 text-sm text-amber-100/60">
              Name
              <input
                placeholder="Your name"
                className="h-12 rounded-lg border border-amber-100/15 bg-black/20 px-4 text-sm text-amber-50 outline-none placeholder:text-amber-100/30 focus:border-amber-400"
              />
            </label>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm text-amber-100/60">
                Date
                <input
                  type="date"
                  className="h-12 rounded-lg border border-amber-100/15 bg-black/20 px-4 text-sm text-amber-50 outline-none focus:border-amber-400"
                />
              </label>
              <label className="grid gap-1.5 text-sm text-amber-100/60">
                Time
                <select className="h-12 rounded-lg border border-amber-100/15 bg-black/20 px-4 text-sm text-amber-50 outline-none focus:border-amber-400">
                  <option>18:00</option>
                  <option>18:30</option>
                  <option>19:00</option>
                  <option>19:30</option>
                  <option>20:00</option>
                  <option>20:30</option>
                  <option>21:00</option>
                </select>
              </label>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <label className="grid gap-1.5 text-sm text-amber-100/60">
                Party size
                <select className="h-12 rounded-lg border border-amber-100/15 bg-black/20 px-4 text-sm text-amber-50 outline-none focus:border-amber-400">
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                    <option key={n}>{n} {n === 1 ? "guest" : "guests"}</option>
                  ))}
                </select>
              </label>
              <label className="grid gap-1.5 text-sm text-amber-100/60">
                Phone
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  className="h-12 rounded-lg border border-amber-100/15 bg-black/20 px-4 text-sm text-amber-50 outline-none placeholder:text-amber-100/30 focus:border-amber-400"
                />
              </label>
            </div>

            <label className="grid gap-1.5 text-sm text-amber-100/60">
              Notes
              <textarea
                rows={3}
                placeholder="Allergies, occasion, anything we should know"
                className="rounded-lg border border-amber-100/15 bg-black/20 p-4 text-sm text-amber-50 outline-none placeholder:text-amber-100/30 focus:border-amber-400"
              />
            </label>

            <button className="mt-1 w-full rounded-full bg-amber-400 py-3 font-medium text-[#171210]">
              Request reservation
            </button>
            <p className="text-center text-xs text-amber-100/40">
              We confirm by phone within the hour.
            </p>
          </div>
        </form>

        {/* visit details */}
        <div>
          <h2 className="font-serif text-2xl text-amber-50">Visit us</h2>
          <div className="mt-6 space-y-5 text-amber-100/70">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-5 text-amber-400" />
              <span>
                14 Rue des Lumières
                <br />
                Old Town, 1100
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 size-5 text-amber-400" />
              <span>
                Tue – Sun · 18:00 – 23:00
                <br />
                Closed Mondays
              </span>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 size-5 text-amber-400" />
              <span>+1 (555) 248-0192</span>
            </div>
          </div>

          <div className="mt-8 aspect-[5/4] overflow-hidden rounded-2xl bg-gradient-to-br from-stone-700 to-[#171210]">
            <div className="size-full bg-[radial-gradient(circle_at_50%_30%,rgba(255,200,120,0.18),transparent_55%)]" />
          </div>

          <p className="mt-6 text-sm text-amber-100/60">
            Private dining &amp; events:{" "}
            <span className="text-amber-50">events@saveur.example</span>
          </p>
        </div>
      </div>
    </section>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-white/10 bg-black/20 py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-amber-400/70">
        {name}
      </span>
    </div>
  );
}

export function SaveurDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Menu: <MenuPage go={go} />,
    About: <AboutPage go={go} />,
    Reservations: <ReservationsPage />,
  };

  return (
    <div className="min-h-screen bg-[#171210] font-sans text-amber-50/90 antialiased">
      {/* nav (visual only) */}
      <nav className="border-b border-amber-100/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <span className="font-serif text-2xl tracking-tight text-amber-50">
            Saveur
          </span>
          <div className="hidden gap-8 text-sm text-amber-100/60 md:flex">
            {pages.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
          <span className="rounded-full bg-amber-400 px-5 py-2 text-sm font-medium text-[#171210]">
            Reserve
          </span>
        </div>
      </nav>

      {/* a single page, or all pages stacked */}
      {page && pageEls[page] ? (
        pageEls[page]
      ) : (
        <>
          {pageEls.Home}
          <PageDivider name="Menu" />
          {pageEls.Menu}
          <PageDivider name="About" />
          {pageEls.About}
          <PageDivider name="Reservations" />
          {pageEls.Reservations}
        </>
      )}

      {/* footer */}
      <footer className="border-t border-amber-100/10 py-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-4">
          <div>
            <div className="font-serif text-2xl text-amber-50">Saveur</div>
            <p className="mt-3 text-sm text-amber-100/50">
              Cooked with fire, served without fuss.
            </p>
          </div>
          {([
            ["Dine", ["The menu", "Tasting menu", "Reservations"]],
            ["The room", ["Our story", "The hearth", "Gallery"]],
            ["Visit", ["Reservations", "Hours & location", "Private events"]],
          ] as [string, string[]][]).map(([title, links]) => (
            <div key={title}>
              <div className="text-sm font-medium text-amber-50">{title}</div>
              <ul className="mt-4 space-y-2 text-sm text-amber-100/50">
                {links.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-6xl px-6 font-mono text-xs text-amber-100/40">
          © 2026 Saveur · Crafted with fire
        </p>
      </footer>
    </div>
  );
}
