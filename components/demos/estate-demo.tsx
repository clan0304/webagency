"use client";

import type { ReactNode } from "react";
import {
  MapPin,
  Search,
  Heart,
  ArrowRight,
  Phone,
  Mail,
  Home,
  ArrowUpRight,
} from "lucide-react";

// ── Estate · Real-estate demo ────────────────────────────────────────────
// Light, teal/emerald property site. All of its pages (Home / Listings / About /
// Contact) are stacked vertically as a static design showcase — the nav and CTAs
// are visual only (no interactivity), so the focus stays on the design. Property
// imagery is gradient tone blocks (no assets needed).

type Page = "Home" | "Listings" | "About" | "Contact";
const pages: Page[] = ["Home", "Listings", "About", "Contact"];

const listings = [
  {
    id: 1,
    price: "$1,250,000",
    address: "47 Harborview Terrace",
    city: "San Francisco, CA",
    meta: "4 bd · 3 ba · 2,400 sqft",
    tag: "For Sale",
    from: "from-teal-400",
    to: "to-emerald-300",
  },
  {
    id: 2,
    price: "$875,000",
    address: "12 Elmwood Drive",
    city: "Austin, TX",
    meta: "3 bd · 2 ba · 1,820 sqft",
    tag: "For Sale",
    from: "from-emerald-400",
    to: "to-teal-300",
  },
  {
    id: 3,
    price: "$2,100,000",
    address: "88 Ridgeline Court",
    city: "Seattle, WA",
    meta: "5 bd · 4 ba · 3,600 sqft",
    tag: "New",
    from: "from-teal-500",
    to: "to-cyan-300",
  },
  {
    id: 4,
    price: "$640,000",
    address: "204 Sycamore Lane",
    city: "Denver, CO",
    meta: "3 bd · 2 ba · 1,540 sqft",
    tag: "For Sale",
    from: "from-emerald-500",
    to: "to-green-300",
  },
  {
    id: 5,
    price: "$1,490,000",
    address: "9 Cedarwood Bluff",
    city: "Miami, FL",
    meta: "4 bd · 3 ba · 2,900 sqft",
    tag: "Hot",
    from: "from-teal-400",
    to: "to-emerald-500",
  },
  {
    id: 6,
    price: "$520,000",
    address: "331 Maple Street",
    city: "Nashville, TN",
    meta: "2 bd · 2 ba · 1,200 sqft",
    tag: "For Sale",
    from: "from-cyan-400",
    to: "to-teal-400",
  },
];

const gallery = [
  { caption: "Sunlit Living", tone: "from-teal-300 to-emerald-200", span: "row-span-2" },
  { caption: "Open Kitchen", tone: "from-emerald-300 to-teal-200", span: "" },
  { caption: "Garden View", tone: "from-cyan-300 to-teal-300", span: "" },
  { caption: "Primary Suite", tone: "from-teal-400 to-emerald-300", span: "row-span-2" },
  { caption: "Quiet Study", tone: "from-emerald-200 to-green-200", span: "" },
  { caption: "Evening Terrace", tone: "from-teal-300 to-cyan-200", span: "" },
];

const values = [
  {
    title: "Verified listings",
    body: "Every property is checked and photographed before it goes live, so what you browse is what you visit.",
  },
  {
    title: "Local advisors",
    body: "Agents who actually know the neighborhood — schools, commutes, and the streets worth living on.",
  },
  {
    title: "Honest guidance",
    body: "No pressure and no upsell. We help you find the right home, whether you buy this month or next year.",
  },
];

const offices = [
  { city: "San Francisco", line: "210 Market Street, Suite 400", hours: "Mon–Sat · 9–6" },
  { city: "Austin", line: "55 Congress Avenue", hours: "Mon–Fri · 9–6" },
  { city: "Seattle", line: "1100 Pine Street", hours: "Mon–Sat · 9–6" },
];

function ListingCard({ l }: { l: (typeof listings)[number] }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-neutral-100 hover:shadow-md transition-shadow group">
      {/* Gradient photo block */}
      <div className={`relative h-48 bg-gradient-to-br ${l.from} ${l.to}`}>
        <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 30% 30%, rgba(255,255,255,0.25) 0%, transparent 60%)" }} />
        <span className="absolute top-3 left-3 bg-white/90 text-neutral-800 text-xs font-semibold px-2.5 py-1 rounded-full">
          {l.tag}
        </span>
        <span className="absolute top-3 right-3 grid place-items-center bg-white/90 p-1.5 rounded-full">
          <Heart className="w-4 h-4 text-neutral-500" />
        </span>
      </div>
      <div className="p-5">
        <p className="font-serif text-2xl font-bold text-neutral-900 mb-1">{l.price}</p>
        <div className="flex items-center gap-1 text-sm text-neutral-600 mb-2">
          <MapPin className="w-3.5 h-3.5 text-teal-500 shrink-0" />
          <span>{l.address}, {l.city}</span>
        </div>
        <p className="text-xs text-neutral-500 font-medium">{l.meta}</p>
      </div>
    </div>
  );
}

function SearchCard() {
  return (
    <div className="bg-white rounded-2xl shadow-2xl p-4 md:p-6 flex flex-col md:flex-row gap-3 text-left">
      <div className="flex-1 flex flex-col gap-1">
        <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wide px-1">Location</label>
        <div className="flex items-center gap-2 border border-neutral-200 rounded-xl px-3 py-2">
          <MapPin className="w-4 h-4 text-teal-500 shrink-0" />
          <input
            placeholder="City, zip, or neighborhood"
            className="w-full text-sm outline-none bg-transparent placeholder:text-neutral-400"
          />
        </div>
      </div>
      <div className="flex-1 flex flex-col gap-1">
        <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wide px-1">Property type</label>
        <select
          className="border border-neutral-200 rounded-xl px-3 py-2.5 text-sm bg-transparent outline-none text-neutral-700"
        >
          {["Any", "House", "Condo", "Townhouse", "Land"].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="flex-1 flex flex-col gap-1">
        <label className="text-xs font-semibold text-neutral-500 uppercase tracking-wide px-1">Price range</label>
        <select
          className="border border-neutral-200 rounded-xl px-3 py-2.5 text-sm bg-transparent outline-none text-neutral-700"
        >
          {["Any", "Under $500k", "$500k–$1M", "$1M–$2M", "$2M+"].map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      </div>
      <div className="flex flex-col justify-end">
        <span className="flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-400 text-white font-semibold px-6 py-2.5 rounded-xl whitespace-nowrap w-full md:w-auto">
          <Search className="w-4 h-4" /> Search
        </span>
      </div>
    </div>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-teal-600 via-emerald-500 to-teal-400 py-24 px-6">
        <div className="absolute inset-0 opacity-20" style={{ background: "radial-gradient(ellipse at 70% 40%, #fff 0%, transparent 70%)" }} />
        <div className="relative max-w-3xl mx-auto text-center">
          <p className="text-teal-100 text-sm font-semibold uppercase tracking-widest mb-3">Find your place in the world</p>
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Discover homes you&apos;ll<br />love to live in
          </h1>
          <p className="text-teal-50 text-lg mb-10 max-w-xl mx-auto">
            Browse verified listings across the country — from cozy city flats to sprawling suburban estates.
          </p>
          <SearchCard />
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-1">Hand-picked</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold">Featured listings</h2>
          </div>
          <button
            onClick={() => go("Listings")}
            className="hidden md:flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700"
          >
            View all <ArrowRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.slice(0, 3).map((l) => (
            <ListingCard key={l.id} l={l} />
          ))}
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="bg-white border-y border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-1">Step inside</p>
              <h2 className="font-serif text-3xl md:text-4xl font-bold">Spaces worth seeing</h2>
            </div>
            <button
              onClick={() => go("Listings")}
              className="hidden md:flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700"
            >
              Browse homes <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid auto-rows-[200px] grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((g) => (
              <div
                key={g.caption}
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${g.tone} ${g.span}`}
              >
                <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 40% 20%, rgba(255,255,255,0.4) 0%, transparent 60%)" }} />
                <span className="absolute bottom-4 left-4 font-serif text-lg font-semibold text-white/90">
                  {g.caption}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SPLIT */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Tone block standing in for advisor photo */}
          <div className="relative rounded-3xl overflow-hidden h-80 bg-gradient-to-br from-teal-100 to-emerald-200">
            <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 60% 30%, rgba(255,255,255,0.5) 0%, transparent 65%)" }} />
            <span className="absolute bottom-6 left-6 font-serif text-2xl font-bold text-white/90">
              Your next chapter
            </span>
          </div>
          <div>
            <p className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-3">Expert guidance</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold leading-snug mb-5">
              Talk to a trusted<br />real-estate advisor
            </h2>
            <p className="text-neutral-500 text-base leading-relaxed mb-8">
              Our advisors have deep local knowledge and years of experience. Whether you&apos;re buying your first home or selling a long-time one, we&apos;re here every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => go("Contact")}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-400 text-white font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
              >
                Book a viewing <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => go("About")}
                className="flex items-center justify-center gap-2 border border-neutral-300 text-neutral-700 font-semibold px-6 py-3 rounded-full hover:border-teal-400 hover:text-teal-600 transition-colors"
              >
                About us
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ListingsPage() {
  const filters = ["All", "House", "Condo", "Townhouse", "Land"];
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <p className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-3">Listings</p>
      <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight mb-4">Homes for sale</h1>
      <p className="text-neutral-600 max-w-md mb-8">
        Verified listings across the country, updated as new homes come to market.
      </p>

      <div className="mb-10">
        <SearchCard />
      </div>

      <div className="flex flex-wrap gap-2 mb-10">
        {filters.map((f, i) => (
          <button
            key={f}
            className={
              i === 0
                ? "rounded-full bg-gradient-to-r from-teal-500 to-emerald-400 px-4 py-1.5 text-sm font-semibold text-white"
                : "rounded-full border border-neutral-300 px-4 py-1.5 text-sm text-neutral-600 transition-colors hover:border-teal-400 hover:text-teal-600"
            }
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {listings.map((l) => (
          <ListingCard key={l.id} l={l} />
        ))}
      </div>
    </section>
  );
}

function AboutPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <p className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-3">Our story</p>
        <h1 className="font-serif text-4xl md:text-6xl font-bold leading-tight tracking-tight mb-6">
          Real estate, made human.
        </h1>
        <p className="max-w-xl mx-auto text-neutral-600">
          Estate started with a simple belief: finding a home should feel exciting, not exhausting. We pair verified listings with advisors who know their cities, so every search ends somewhere you actually want to be.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-8">
        <div className="relative h-72 md:h-96 overflow-hidden rounded-3xl bg-gradient-to-br from-teal-300 via-emerald-200 to-teal-200">
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 60% 30%, rgba(255,255,255,0.5) 0%, transparent 65%)" }} />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="border-t-2 border-teal-400 pt-6">
              <h3 className="font-serif text-2xl font-bold mb-3">{v.title}</h3>
              <p className="text-sm leading-relaxed text-neutral-600">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-gradient-to-r from-teal-600 via-emerald-500 to-teal-400 px-6">
        <div className="max-w-2xl mx-auto py-20 text-center text-white">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-3">Ready to find yours?</h2>
          <p className="text-teal-50 mb-7">
            Browse the latest homes or talk to an advisor about what you&apos;re looking for.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => go("Listings")}
              className="inline-flex items-center justify-center gap-2 bg-white text-teal-600 font-semibold px-7 py-3 rounded-full hover:opacity-90 transition-opacity"
            >
              View listings <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => go("Contact")}
              className="inline-flex items-center justify-center gap-2 border border-white/70 text-white font-semibold px-7 py-3 rounded-full hover:bg-white/10 transition-colors"
            >
              Book a viewing
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <p className="text-teal-600 text-sm font-semibold uppercase tracking-widest mb-3">Contact</p>
      <h1 className="font-serif text-4xl md:text-6xl font-bold tracking-tight mb-12">Book a viewing</h1>

      <div className="grid gap-12 md:grid-cols-2">
        <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              placeholder="Name"
              className="h-12 rounded-xl border border-neutral-300 bg-white px-4 text-sm outline-none focus:border-teal-500"
            />
            <input
              type="email"
              placeholder="Email"
              className="h-12 rounded-xl border border-neutral-300 bg-white px-4 text-sm outline-none focus:border-teal-500"
            />
          </div>
          <input
            placeholder="Property or area of interest"
            className="h-12 rounded-xl border border-neutral-300 bg-white px-4 text-sm outline-none focus:border-teal-500"
          />
          <textarea
            rows={5}
            placeholder="Tell us what you're looking for"
            className="rounded-xl border border-neutral-300 bg-white p-4 text-sm outline-none focus:border-teal-500"
          />
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-teal-500 to-emerald-400 px-7 text-sm font-semibold text-white hover:opacity-90 transition-opacity">
            <Mail className="w-4 h-4" />
            Send request
          </button>
        </form>

        <div>
          <h2 className="font-serif text-2xl font-bold mb-6">Offices</h2>
          <div className="grid gap-6">
            {offices.map((o) => (
              <div key={o.city} className="border-t border-neutral-200 pt-4">
                <div className="font-semibold">{o.city}</div>
                <div className="mt-1 flex items-center gap-1.5 text-sm text-neutral-600">
                  <MapPin className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                  {o.line}
                </div>
                <div className="mt-0.5 text-sm text-neutral-400">{o.hours}</div>
              </div>
            ))}
          </div>
          <p className="mt-8 flex items-center gap-2 text-sm text-neutral-600">
            <Phone className="w-4 h-4 text-teal-500" />
            +1 (800) 555-0199
          </p>
          <p className="mt-2 text-sm text-neutral-600">
            General enquiries: <span className="text-teal-600">hello@estate.example</span>
          </p>
        </div>
      </div>
    </section>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-neutral-200 bg-teal-50/60 py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-teal-500/70">
        {name}
      </span>
    </div>
  );
}

export function EstateDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Listings: <ListingsPage />,
    About: <AboutPage go={go} />,
    Contact: <ContactPage />,
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans antialiased">
      {/* NAV (visual only) */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="flex items-center gap-2 font-serif text-2xl font-bold tracking-tight text-teal-600">
            <Home className="w-5 h-5" />
            Estate
          </span>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
            {pages.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </nav>
          <span className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-400 text-white text-sm font-semibold px-4 py-2 rounded-full">
            Book a viewing <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </header>

      {/* a single page, or all pages stacked */}
      {page && pageEls[page] ? (
        pageEls[page]
      ) : (
        <>
          {pageEls.Home}
          <PageDivider name="Listings" />
          {pageEls.Listings}
          <PageDivider name="About" />
          {pageEls.About}
          <PageDivider name="Contact" />
          {pageEls.Contact}
        </>
      )}

      {/* FOOTER */}
      <footer className="border-t border-neutral-200 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm text-neutral-600">
          <div>
            <p className="font-serif text-xl font-bold text-teal-600 mb-3">Estate</p>
            <p className="leading-relaxed text-neutral-400">Modern real-estate for modern people. Find, buy, and sell with confidence.</p>
          </div>
          {[
            { heading: "Explore", links: ["Home", "Listings", "About", "Contact"] },
            { heading: "Company", links: ["About us", "Our story", "Offices", "Contact"] },
            { heading: "Support", links: ["Book a viewing", "Help", "Privacy", "Terms"] },
          ].map((col) => (
            <div key={col.heading}>
              <p className="font-semibold text-neutral-900 mb-3">{col.heading}</p>
              <ul className="space-y-2">
                {col.links.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-neutral-100 py-4 px-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between text-xs text-neutral-400 gap-2">
          <p>&copy; 2026 Estate, Inc. All rights reserved.</p>
          <p className="flex gap-4">
            <span>About</span>
            <span>Listings</span>
            <span>Contact</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
