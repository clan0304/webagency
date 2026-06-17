"use client";

import type { ReactNode } from "react";
import { ArrowRight, Heart, Mail, Search, ShoppingBag } from "lucide-react";

// ── Vogue · Fashion e-commerce demo ──────────────────────────────────────
// Light, editorial storefront. All of its pages (Home / Shop / Lookbook / About /
// Contact) are stacked vertically as a static design showcase — the nav and CTAs
// are visual only (no interactivity), so the focus stays on the design. Product
// imagery is curated tone blocks (no assets needed).

type Page = "Home" | "Shop" | "Lookbook" | "About" | "Contact";
const pages: Page[] = ["Home", "Shop", "Lookbook", "About", "Contact"];

const products = [
  { name: "Wool Overcoat", price: 320, tone: "from-stone-300 to-stone-400" },
  { name: "Silk Slip Dress", price: 180, tone: "from-rose-200 to-rose-300" },
  { name: "Tailored Trouser", price: 145, tone: "from-neutral-300 to-neutral-400" },
  { name: "Cashmere Knit", price: 210, tone: "from-amber-200 to-amber-300" },
  { name: "Leather Tote", price: 290, tone: "from-stone-400 to-stone-500" },
  { name: "Pleated Skirt", price: 130, tone: "from-orange-200 to-amber-200" },
  { name: "Linen Shirt", price: 120, tone: "from-sky-100 to-sky-200" },
  { name: "Suede Loafer", price: 240, tone: "from-amber-300 to-amber-400" },
  { name: "Merino Scarf", price: 85, tone: "from-rose-200 to-rose-300" },
];

const collections = [
  { name: "The Autumn Edit", tone: "from-amber-300 to-orange-300" },
  { name: "Essentials", tone: "from-stone-300 to-neutral-400" },
  { name: "Evening", tone: "from-rose-300 to-pink-300" },
];

const lookbook = [
  { caption: "Atelier No.1", tone: "from-stone-300 to-stone-400", span: "row-span-2" },
  { caption: "Coastal Wool", tone: "from-sky-200 to-stone-300", span: "" },
  { caption: "Evening Edit", tone: "from-rose-300 to-pink-300", span: "" },
  { caption: "Tailored Lines", tone: "from-neutral-300 to-neutral-500", span: "row-span-2" },
  { caption: "Knit Study", tone: "from-amber-200 to-amber-300", span: "" },
  { caption: "Autumn Light", tone: "from-orange-200 to-amber-200", span: "" },
];

const values = [
  { title: "Natural fabrics", body: "Italian and Japanese mills, chosen for how they age — not how they photograph." },
  { title: "Made to last", body: "Considered construction over seasonal churn. Fewer, better pieces." },
  { title: "Quietly made", body: "Small runs in fair workshops, with as little waste as we can manage." },
];

const stores = [
  { city: "Seoul", line: "12 Apgujeong-ro, Gangnam", hours: "Mon–Sat · 11–8" },
  { city: "Lisbon", line: "Rua do Alecrim 42", hours: "Mon–Sat · 10–7" },
  { city: "Tokyo", line: "5-3 Daikanyama, Shibuya", hours: "Daily · 11–8" },
];

function Hero({ go }: { go: (p: Page) => void }) {
  return (
    <header className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-12 md:grid-cols-2 md:py-16">
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">
          Autumn / Winter 2026
        </p>
        <h1 className="mt-4 font-serif text-5xl leading-[1.05] tracking-tight md:text-7xl">
          Quiet
          <br />
          luxury,
          <br />
          <span className="italic text-neutral-500">redefined.</span>
        </h1>
        <p className="mt-6 max-w-sm text-neutral-600">
          Considered pieces in natural fabrics, made to last beyond the season.
        </p>
        <div className="mt-8 flex gap-3">
          <button
            onClick={() => go("Shop")}
            className="inline-flex items-center gap-2 rounded-full bg-neutral-900 px-7 py-3 text-sm text-white transition-opacity hover:opacity-90"
          >
            Shop the collection
            <ArrowRight className="size-4" />
          </button>
          <button
            onClick={() => go("Lookbook")}
            className="rounded-full border border-neutral-300 px-7 py-3 text-sm transition-colors hover:bg-neutral-100"
          >
            Lookbook
          </button>
        </div>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br from-stone-300 via-stone-200 to-amber-200">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.5),transparent_50%)]" />
        <span className="absolute bottom-5 left-5 font-serif text-lg text-neutral-700">
          The Overcoat Story
        </span>
      </div>
    </header>
  );
}

function ProductCard({ name, price, tone }: { name: string; price: number; tone: string }) {
  return (
    <div className="group cursor-pointer">
      <div className={`relative aspect-[3/4] overflow-hidden rounded-xl bg-gradient-to-b ${tone}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.45),transparent_55%)]" />
        <button className="absolute right-3 top-3 grid size-9 place-items-center rounded-full bg-white/80 opacity-0 transition-opacity group-hover:opacity-100">
          <Heart className="size-4" />
        </button>
        <button className="absolute inset-x-3 bottom-3 rounded-full bg-neutral-900 py-2.5 text-sm text-white opacity-0 transition-opacity group-hover:opacity-100">
          Add to bag
        </button>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <span className="text-sm">{name}</span>
        <span className="text-sm text-neutral-500">${price}</span>
      </div>
    </div>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <Hero go={go} />

      {/* category marquee */}
      <section className="border-y border-neutral-200 py-4">
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-10 pr-10 font-serif text-2xl text-neutral-400">
            {[...Array(2)].flatMap((_, k) =>
              ["Outerwear", "Knitwear", "Tailoring", "Accessories", "Footwear", "Denim"].map(
                (w) => (
                  <span key={`${k}-${w}`} className="flex items-center gap-10">
                    {w} <span className="text-neutral-300">·</span>
                  </span>
                ),
              ),
            )}
          </div>
        </div>
      </section>

      {/* new arrivals preview */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex items-end justify-between">
          <h2 className="font-serif text-3xl tracking-tight md:text-4xl">New arrivals</h2>
          <button onClick={() => go("Shop")} className="text-sm underline-offset-4 hover:underline">
            View all
          </button>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
          {products.slice(0, 6).map((p) => (
            <ProductCard key={p.name} {...p} />
          ))}
        </div>
      </section>

      {/* editorial split */}
      <section className="bg-neutral-900 text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2">
          <div className="relative aspect-[5/4] overflow-hidden rounded-2xl bg-gradient-to-br from-stone-600 to-neutral-800">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.25),transparent_50%)]" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-white/50">The Editorial</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              Made slowly, worn forever.
            </h2>
            <p className="mt-5 max-w-md text-white/70">
              Every piece begins with the fabric. We work with mills in Italy and
              Japan to source materials that age beautifully — so your wardrobe
              gets better with time, not worse.
            </p>
            <button
              onClick={() => go("About")}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 text-sm text-neutral-900"
            >
              Read the story
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </section>

      {/* collections */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-center font-serif text-3xl tracking-tight md:text-4xl">
          Shop by collection
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {collections.map((c) => (
            <button
              key={c.name}
              onClick={() => go("Shop")}
              className={`group relative flex aspect-[4/5] cursor-pointer items-end overflow-hidden rounded-2xl bg-gradient-to-b ${c.tone} p-6 text-left`}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              <div className="relative flex w-full items-center justify-between text-white">
                <span className="font-serif text-2xl">{c.name}</span>
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  );
}

function ShopPage() {
  const filters = ["All", "Outerwear", "Knitwear", "Tailoring", "Accessories", "Footwear"];
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">Shop</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight md:text-6xl">All pieces</h1>
      <p className="mt-4 max-w-md text-neutral-600">
        The full collection — outerwear, knitwear, tailoring and accessories,
        made in small runs.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {filters.map((f, i) => (
          <button
            key={f}
            className={
              i === 0
                ? "rounded-full bg-neutral-900 px-4 py-1.5 text-sm text-white"
                : "rounded-full border border-neutral-300 px-4 py-1.5 text-sm text-neutral-600 transition-colors hover:border-neutral-900 hover:text-neutral-900"
            }
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3">
        {products.map((p) => (
          <ProductCard key={p.name} {...p} />
        ))}
      </div>
    </section>
  );
}

function LookbookPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">Lookbook</p>
        <h1 className="mt-3 font-serif text-4xl tracking-tight md:text-6xl">
          Autumn / Winter 2026
        </h1>
        <p className="mt-4 max-w-md text-neutral-600">
          A study in restraint — natural tones, soft tailoring, and fabrics that
          carry the season.
        </p>

        <div className="mt-10 grid auto-rows-[220px] grid-cols-2 gap-4 md:grid-cols-3">
          {lookbook.map((l) => (
            <div
              key={l.caption}
              className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${l.tone} ${l.span}`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_20%,rgba(255,255,255,0.4),transparent_55%)]" />
              <span className="absolute bottom-4 left-4 font-serif text-lg text-neutral-800/80">
                {l.caption}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-neutral-900 text-white">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h2 className="font-serif text-3xl leading-tight md:text-4xl">
            Clothing that gets better with time, not worse.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-white/70">
            Each look is built from the same small library of pieces — proof that
            a considered wardrobe goes further than a full one.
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
        <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">Our story</p>
        <h1 className="mt-4 font-serif text-4xl leading-tight tracking-tight md:text-6xl">
          Made slowly, worn forever.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-neutral-600">
          Vogue began with a simple frustration: clothes that looked good for a
          season and fell apart by the next. We make the opposite — a small,
          considered range built to live in your wardrobe for years.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-8">
        <div className="relative aspect-[16/7] overflow-hidden rounded-2xl bg-gradient-to-br from-stone-300 via-stone-200 to-amber-200">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(255,255,255,0.5),transparent_55%)]" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="border-t border-neutral-300 pt-6">
              <h3 className="font-serif text-2xl">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-neutral-200">
        <div className="mx-auto max-w-2xl px-6 py-20 text-center">
          <h2 className="font-serif text-3xl tracking-tight md:text-4xl">
            Come see it in person.
          </h2>
          <p className="mt-3 text-neutral-600">
            Our pieces are best understood by hand. Visit a store or say hello.
          </p>
          <button
            onClick={() => go("Contact")}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-neutral-900 px-7 py-3 text-sm text-white"
          >
            Find a store
            <ArrowRight className="size-4" />
          </button>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm uppercase tracking-[0.2em] text-neutral-500">Contact</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight md:text-6xl">Say hello</h1>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-2 sm:grid-cols-2">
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
            placeholder="How can we help?"
            className="rounded-lg border border-neutral-300 bg-white p-4 text-sm outline-none focus:border-neutral-900"
          />
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-neutral-900 px-7 text-sm text-white">
            <Mail className="size-4" />
            Send message
          </button>
        </form>

        <div>
          <h2 className="font-serif text-2xl">Stores</h2>
          <div className="mt-6 grid gap-6">
            {stores.map((s) => (
              <div key={s.city} className="border-t border-neutral-300 pt-4">
                <div className="font-medium">{s.city}</div>
                <div className="mt-1 text-sm text-neutral-600">{s.line}</div>
                <div className="mt-0.5 text-sm text-neutral-400">{s.hours}</div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-neutral-600">
            Press &amp; wholesale: <span className="text-neutral-900">studio@vogue.example</span>
          </p>
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="border-t border-neutral-200">
      <div className="mx-auto max-w-2xl px-6 py-20 text-center">
        <h2 className="font-serif text-3xl tracking-tight md:text-4xl">Join the list</h2>
        <p className="mt-3 text-neutral-600">
          Be first to see new collections and editorials. No noise.
        </p>
        <form className="mx-auto mt-7 flex max-w-md gap-2" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="Email address"
            className="h-12 flex-1 rounded-full border border-neutral-300 bg-white px-5 text-sm outline-none focus:border-neutral-900"
          />
          <button className="h-12 rounded-full bg-neutral-900 px-7 text-sm text-white">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-neutral-200 bg-[#f1ede6] py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-400">
        {name}
      </span>
    </div>
  );
}

export function VogueDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Shop: <ShopPage />,
    Lookbook: <LookbookPage />,
    About: <AboutPage go={go} />,
    Contact: <ContactPage />,
  };

  return (
    <div className="min-h-screen bg-[#faf8f4] font-sans text-neutral-900 antialiased">
      {/* announcement */}
      <div className="bg-neutral-900 py-2 text-center text-xs tracking-widest text-white">
        FREE SHIPPING ON ORDERS OVER $150 · 30-DAY RETURNS
      </div>

      {/* nav (visual only) */}
      <nav className="border-b border-neutral-200">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span className="font-serif text-2xl tracking-tight">VOGUE</span>
          <div className="hidden gap-7 text-sm text-neutral-500 md:flex">
            {pages.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
          <div className="flex items-center gap-5">
            <Search className="size-5" />
            <Heart className="size-5" />
            <div className="relative">
              <ShoppingBag className="size-5" />
              <span className="absolute -right-2 -top-2 grid size-4 place-items-center rounded-full bg-neutral-900 text-[10px] text-white">
                2
              </span>
            </div>
          </div>
        </div>
      </nav>

      {/* a single page, or all pages stacked */}
      {page && pageEls[page] ? (
        pageEls[page]
      ) : (
        <>
          {pageEls.Home}
          <PageDivider name="Shop" />
          {pageEls.Shop}
          <PageDivider name="Lookbook" />
          {pageEls.Lookbook}
          <PageDivider name="About" />
          {pageEls.About}
          <PageDivider name="Contact" />
          {pageEls.Contact}
        </>
      )}

      {/* footer */}
      <footer className="border-t border-neutral-200 py-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-4">
          <div>
            <div className="font-serif text-2xl">VOGUE</div>
            <p className="mt-3 text-sm text-neutral-500">
              Considered clothing for a considered life.
            </p>
          </div>
          {[
            ["Shop", ["All pieces", "Outerwear", "Knitwear", "Accessories"]],
            ["Explore", ["Lookbook", "Our story", "Stores", "Contact"]],
            ["Help", ["Shipping", "Returns", "Size guide", "Contact"]],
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
        <p className="mx-auto mt-10 max-w-6xl px-6 text-xs text-neutral-400">
          © 2026 Vogue Studio. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
