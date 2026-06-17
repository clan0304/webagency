"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import {
  Search,
  ShoppingCart,
  Heart,
  Star,
  ArrowRight,
  Truck,
  Tag,
  Percent,
  ChevronRight,
  ShoppingBag,
  Mail,
} from "lucide-react";

// ── Market · Multi-category online store demo ────────────────────────────
// A bright orange/amber storefront. All of its pages (Home / Shop / Categories /
// About / Contact) are stacked vertically as a static design showcase — the nav
// and CTAs are visual only (no page switching), so the focus stays on the design.
// The cart and wishlist widgets stay interactive. Product cards use CSS gradient
// tone blocks (no image assets). Real store prices, no fabricated stats or logos.

type Page = "Home" | "Shop" | "Categories" | "About" | "Contact";
const pages: Page[] = ["Home", "Shop", "Categories", "About", "Contact"];

const categories = [
  { label: "Electronics", from: "from-blue-400", to: "to-indigo-500" },
  { label: "Home", from: "from-emerald-400", to: "to-teal-500" },
  { label: "Fashion", from: "from-pink-400", to: "to-rose-500" },
  { label: "Beauty", from: "from-purple-400", to: "to-fuchsia-500" },
  { label: "Sports", from: "from-orange-400", to: "to-amber-500" },
  { label: "Toys", from: "from-yellow-400", to: "to-lime-400" },
];

const products = [
  { name: "Wireless Earbuds Pro", price: "$79", rating: 4.8, count: 312, from: "from-slate-700", to: "to-slate-500" },
  { name: "Minimalist Tote Bag", price: "$45", rating: 4.6, count: 187, from: "from-amber-600", to: "to-yellow-400" },
  { name: "Smart Water Bottle", price: "$34", rating: 4.7, count: 241, from: "from-cyan-500", to: "to-blue-400" },
  { name: "Foam Yoga Mat", price: "$29", rating: 4.5, count: 98, from: "from-green-500", to: "to-emerald-400" },
  { name: "LED Desk Lamp", price: "$59", rating: 4.9, count: 423, from: "from-orange-500", to: "to-amber-400" },
  { name: "Ceramic Mug Set", price: "$22", rating: 4.4, count: 156, from: "from-rose-500", to: "to-pink-300" },
  { name: "Resistance Bands", price: "$18", rating: 4.6, count: 209, from: "from-violet-500", to: "to-purple-400" },
  { name: "Lip Care Collection", price: "$27", rating: 4.7, count: 334, from: "from-fuchsia-500", to: "to-pink-400" },
  { name: "Bluetooth Speaker", price: "$49", rating: 4.5, count: 178, from: "from-sky-600", to: "to-cyan-400" },
  { name: "Cotton Throw Blanket", price: "$38", rating: 4.8, count: 142, from: "from-teal-500", to: "to-emerald-300" },
  { name: "Running Shoes", price: "$92", rating: 4.6, count: 267, from: "from-red-500", to: "to-orange-400" },
  { name: "Stainless Cookware Set", price: "$129", rating: 4.7, count: 89, from: "from-zinc-600", to: "to-zinc-400" },
];

const filters = ["All", "Electronics", "Home", "Fashion", "Beauty", "Sports", "Toys"];

const perks = [
  { title: "Fast, free shipping", body: "Orders over $50 ship free, and most arrive within two business days." },
  { title: "30-day returns", body: "Changed your mind? Send it back within 30 days, no questions asked." },
  { title: "Secure checkout", body: "Every payment is encrypted, so your details stay yours alone." },
];

const stores = [
  { city: "Customer support", line: "help@market.example", hours: "Mon–Fri · 8am–8pm ET" },
  { city: "Order tracking", line: "track.market.example", hours: "Available 24/7" },
  { city: "Wholesale & press", line: "partners@market.example", hours: "Mon–Fri · 9am–5pm ET" },
];

const footerLinks: [string, string[], Page][] = [
  ["Shop", ["New arrivals", "Best sellers", "Deals", "All products"], "Shop"],
  ["Explore", ["Categories", "About us", "Contact", "Track order"], "Categories"],
  ["Help", ["FAQ", "Shipping info", "Returns", "Contact"], "Contact"],
];

function ProductCard({
  product,
  index,
  wishlist,
  toggleWishlist,
  addToCart,
}: {
  product: (typeof products)[number];
  index: number;
  wishlist: number[];
  toggleWishlist: (i: number) => void;
  addToCart: () => void;
}) {
  return (
    <div className="group bg-white rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-xl transition-shadow">
      <div className={`relative h-40 bg-gradient-to-br ${product.from} ${product.to}`}>
        <div
          className="absolute inset-0"
          style={{ background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.2) 0%, transparent 55%)" }}
        />
        <button
          onClick={() => toggleWishlist(index)}
          className="absolute top-2 right-2 p-1.5 rounded-full bg-white/80 hover:bg-white transition-colors"
        >
          <Heart className={`w-4 h-4 ${wishlist.includes(index) ? "fill-rose-500 text-rose-500" : "text-neutral-400"}`} />
        </button>
      </div>
      <div className="p-3">
        <p className="font-bold text-sm leading-tight mb-1">{product.name}</p>
        <div className="flex items-center gap-1 mb-2">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span className="text-xs text-neutral-500">
            {product.rating} ({product.count})
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-lg font-black text-orange-500">{product.price}</span>
          <button
            onClick={addToCart}
            className="opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity bg-orange-500 text-white text-xs font-bold px-3 py-1.5 rounded-full hover:bg-orange-600"
          >
            + Cart
          </button>
        </div>
      </div>
    </div>
  );
}

function HomePage({
  go,
  wishlist,
  toggleWishlist,
  addToCart,
}: {
  go: (p: Page) => void;
  wishlist: number[];
  toggleWishlist: (i: number) => void;
  addToCart: () => void;
}) {
  return (
    <>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <span className="inline-flex items-center gap-1 bg-orange-100 text-orange-600 text-xs font-bold px-3 py-1 rounded-full mb-4">
            <Tag className="w-3 h-3" /> SUMMER SALE ON NOW
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-4">
            Shop Smarter.
            <br />
            <span className="bg-gradient-to-r from-orange-500 to-amber-400 bg-clip-text text-transparent">
              Live Better.
            </span>
          </h1>
          <p className="text-neutral-500 text-lg mb-6 max-w-md">
            Millions of products, unbeatable prices, and lightning-fast delivery — all in one place.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => go("Shop")}
              className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-400 text-white font-bold px-6 py-3 rounded-full hover:opacity-90 transition-opacity"
            >
              Shop now <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => go("Categories")}
              className="flex items-center gap-2 border border-neutral-300 text-neutral-700 font-semibold px-6 py-3 rounded-full hover:bg-neutral-100 transition-colors"
            >
              Browse categories
            </button>
          </div>
        </div>
        <div className="relative rounded-3xl overflow-hidden h-72 md:h-96 bg-gradient-to-br from-orange-400 via-amber-300 to-yellow-200 flex flex-col items-center justify-center shadow-xl">
          <div
            className="absolute inset-0"
            style={{ background: "radial-gradient(circle at 70% 30%, rgba(255,255,255,0.35) 0%, transparent 60%)" }}
          />
          <ShoppingBag className="w-20 h-20 text-white/70 mb-4" />
          <div className="bg-white/90 rounded-2xl px-6 py-4 text-center shadow-lg">
            <p className="text-xs font-bold text-orange-500 uppercase tracking-widest">Deal of the Week</p>
            <p className="text-xl font-black text-neutral-900 mt-1">Wireless Earbuds Pro</p>
            <p className="text-neutral-500 text-sm">Active noise cancelling</p>
            <div className="flex items-baseline gap-2 justify-center mt-2">
              <span className="text-3xl font-black text-orange-500">$79</span>
              <span className="text-sm line-through text-neutral-400">$119</span>
            </div>
          </div>
        </div>
      </section>

      {/* Category strip */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-black">Shop by Category</h2>
          <button
            onClick={() => go("Categories")}
            className="flex items-center gap-1 text-orange-500 font-semibold text-sm hover:underline"
          >
            View all <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => go("Shop")}
              className="group flex flex-col items-center gap-2 rounded-2xl overflow-hidden border border-neutral-200 bg-white hover:shadow-lg hover:-translate-y-1 transition-all"
            >
              <div className={`w-full h-20 bg-gradient-to-br ${cat.from} ${cat.to} flex items-center justify-center`}>
                <div className="w-8 h-8 rounded-full bg-white/30" />
              </div>
              <span className="pb-2 text-xs font-bold text-neutral-700 group-hover:text-orange-500 transition-colors">
                {cat.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-black">Trending Now</h2>
          <button
            onClick={() => go("Shop")}
            className="flex items-center gap-1 text-orange-500 font-semibold text-sm hover:underline"
          >
            View all <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.slice(0, 8).map((p, i) => (
            <ProductCard
              key={p.name}
              product={p}
              index={i}
              wishlist={wishlist}
              toggleWishlist={toggleWishlist}
              addToCart={addToCart}
            />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-orange-500 to-amber-400 px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div
            className="absolute inset-0"
            style={{ background: "radial-gradient(circle at 80% 50%, rgba(255,255,255,0.15) 0%, transparent 60%)" }}
          />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Percent className="w-8 h-8 text-white" />
              <span className="text-4xl sm:text-6xl font-black text-white">40% OFF</span>
            </div>
            <p className="text-white/90 text-lg font-semibold">Sitewide sale — this weekend only. No code needed.</p>
          </div>
          <button
            onClick={() => go("Shop")}
            className="relative z-10 flex items-center gap-2 bg-white text-orange-600 font-black px-8 py-4 rounded-full hover:bg-neutral-100 transition-colors text-lg shadow-lg"
          >
            Shop the sale <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Perks */}
      <section className="max-w-7xl mx-auto px-6 py-16 border-t border-neutral-200">
        <div className="grid gap-6 md:grid-cols-3">
          {perks.map((perk) => (
            <div key={perk.title} className="rounded-2xl border border-neutral-200 bg-white p-6">
              <h3 className="font-black text-lg">{perk.title}</h3>
              <p className="mt-2 text-sm text-neutral-500 leading-relaxed">{perk.body}</p>
            </div>
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  );
}

function ShopPage({
  wishlist,
  toggleWishlist,
  addToCart,
}: {
  wishlist: number[];
  toggleWishlist: (i: number) => void;
  addToCart: () => void;
}) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <p className="text-xs font-bold text-orange-500 uppercase tracking-widest">Shop</p>
      <h1 className="mt-2 text-4xl sm:text-5xl font-black leading-tight">All products</h1>
      <p className="mt-4 max-w-md text-neutral-500 text-lg">
        Everything in one place — electronics, home, fashion and more, at prices that work.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {filters.map((f, i) => (
          <button
            key={f}
            className={
              i === 0
                ? "rounded-full bg-orange-500 px-4 py-1.5 text-sm font-bold text-white"
                : "rounded-full border border-neutral-300 px-4 py-1.5 text-sm font-semibold text-neutral-600 transition-colors hover:border-orange-500 hover:text-orange-500"
            }
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((p, i) => (
          <ProductCard
            key={p.name}
            product={p}
            index={i}
            wishlist={wishlist}
            toggleWishlist={toggleWishlist}
            addToCart={addToCart}
          />
        ))}
      </div>
    </section>
  );
}

function CategoriesPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-16">
        <p className="text-xs font-bold text-orange-500 uppercase tracking-widest">Categories</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-black leading-tight">Browse the aisles</h1>
        <p className="mt-4 max-w-md text-neutral-500 text-lg">
          From the latest tech to everyday essentials — pick a department and start exploring.
        </p>

        <div className="mt-10 grid grid-cols-2 md:grid-cols-3 gap-5">
          {categories.map((cat) => (
            <button
              key={cat.label}
              onClick={() => go("Shop")}
              className="group relative flex aspect-[4/3] cursor-pointer items-end overflow-hidden rounded-2xl text-left"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${cat.from} ${cat.to}`} />
              <div
                className="absolute inset-0"
                style={{ background: "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.3) 0%, transparent 55%)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="relative z-10 flex w-full items-center justify-between p-5 text-white">
                <span className="text-xl font-black">{cat.label}</span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16 border-t border-neutral-200">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-2xl font-black">Popular picks</h2>
          <button
            onClick={() => go("Shop")}
            className="flex items-center gap-1 text-orange-500 font-semibold text-sm hover:underline"
          >
            View all <ChevronRight className="w-4 h-4" />
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {products.slice(4, 8).map((p) => (
            <div key={p.name} className="bg-white rounded-2xl border border-neutral-200 overflow-hidden">
              <div className={`relative h-40 bg-gradient-to-br ${p.from} ${p.to}`}>
                <div
                  className="absolute inset-0"
                  style={{ background: "radial-gradient(circle at 30% 30%, rgba(255,255,255,0.2) 0%, transparent 55%)" }}
                />
              </div>
              <div className="p-3">
                <p className="font-bold text-sm leading-tight mb-1">{p.name}</p>
                <span className="text-lg font-black text-orange-500">{p.price}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function AboutPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <p className="text-xs font-bold text-orange-500 uppercase tracking-widest">Our story</p>
        <h1 className="mt-3 text-4xl sm:text-6xl font-black leading-tight">Shop smarter, live better.</h1>
        <p className="mx-auto mt-6 max-w-xl text-neutral-500 text-lg">
          Market started with one idea: shopping online should be simple, fair, and fast. We bring
          millions of products from trusted sellers under one roof — so you can find what you need
          without the runaround.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-8">
        <div className="relative h-64 md:h-80 overflow-hidden rounded-3xl bg-gradient-to-br from-orange-400 via-amber-300 to-yellow-200">
          <div
            className="absolute inset-0"
            style={{ background: "radial-gradient(circle at 60% 30%, rgba(255,255,255,0.4) 0%, transparent 55%)" }}
          />
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          {perks.map((perk) => (
            <div key={perk.title} className="border-t-2 border-orange-500 pt-6">
              <h3 className="text-xl font-black">{perk.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-500">{perk.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-neutral-200">
        <div className="max-w-2xl mx-auto px-6 py-20 text-center">
          <h2 className="text-3xl sm:text-4xl font-black">Ready to start shopping?</h2>
          <p className="mt-3 text-neutral-500">Thousands of products, one cart. Find your next favorite.</p>
          <button
            onClick={() => go("Shop")}
            className="mt-7 inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-amber-400 text-white font-bold px-7 py-3 rounded-full hover:opacity-90 transition-opacity"
          >
            Shop now <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <p className="text-xs font-bold text-orange-500 uppercase tracking-widest">Contact</p>
      <h1 className="mt-2 text-4xl sm:text-5xl font-black leading-tight">We&apos;re here to help</h1>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              placeholder="Name"
              className="h-12 rounded-lg border border-neutral-300 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-orange-400"
            />
            <input
              type="email"
              placeholder="Email"
              className="h-12 rounded-lg border border-neutral-300 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>
          <input
            placeholder="Order number (optional)"
            className="h-12 rounded-lg border border-neutral-300 bg-white px-4 text-sm outline-none focus:ring-2 focus:ring-orange-400"
          />
          <textarea
            rows={5}
            placeholder="How can we help?"
            className="rounded-lg border border-neutral-300 bg-white p-4 text-sm outline-none focus:ring-2 focus:ring-orange-400"
          />
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 px-7 text-sm font-bold text-white hover:opacity-90 transition-opacity">
            <Mail className="w-4 h-4" />
            Send message
          </button>
        </form>

        <div>
          <h2 className="text-2xl font-black">Get in touch</h2>
          <div className="mt-6 grid gap-6">
            {stores.map((s) => (
              <div key={s.city} className="border-t border-neutral-200 pt-4">
                <div className="font-bold">{s.city}</div>
                <div className="mt-1 text-sm text-neutral-600">{s.line}</div>
                <div className="mt-0.5 text-sm text-neutral-400">{s.hours}</div>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-neutral-500">
            Prefer to browse first? Check our help center for shipping, returns and order tracking.
          </p>
        </div>
      </div>
    </section>
  );
}

function Newsletter() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="bg-neutral-900 rounded-3xl px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-2xl font-black text-white mb-1">Get exclusive deals in your inbox.</h3>
          <p className="text-neutral-400 text-sm">New arrivals and weekly offers. Unsubscribe anytime.</p>
        </div>
        <form
          className="flex gap-2 w-full md:w-auto"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="you@example.com"
            className="flex-1 md:w-64 px-4 py-3 rounded-full bg-neutral-800 text-white text-sm border border-neutral-700 focus:outline-none focus:ring-2 focus:ring-orange-400 placeholder:text-neutral-500"
          />
          <button className="bg-gradient-to-r from-orange-500 to-amber-400 text-white font-bold px-6 py-3 rounded-full hover:opacity-90 transition-opacity whitespace-nowrap">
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
    <div className="border-y border-neutral-200 bg-orange-50 py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-400">
        {name}
      </span>
    </div>
  );
}

export function MarketDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  // The cart count and wishlist remain interactive.
  const go = () => {};
  const [cartCount, setCartCount] = useState(3);
  const [wishlist, setWishlist] = useState<number[]>([]);

  const addToCart = () => setCartCount((c) => c + 1);
  const toggleWishlist = (i: number) =>
    setWishlist((prev) => (prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]));

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} wishlist={wishlist} toggleWishlist={toggleWishlist} addToCart={addToCart} />,
    Shop: <ShopPage wishlist={wishlist} toggleWishlist={toggleWishlist} addToCart={addToCart} />,
    Categories: <CategoriesPage go={go} />,
    About: <AboutPage go={go} />,
    Contact: <ContactPage />,
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans antialiased">
      {/* Promo bar */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-400 text-white text-sm font-semibold text-center py-2 flex items-center justify-center gap-2">
        <Truck className="w-4 h-4" />
        Free shipping on orders over $50 — Limited time!
        <ChevronRight className="w-4 h-4" />
      </div>

      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-neutral-200 px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <span className="text-2xl font-black tracking-tight mr-2">
            <span className="text-orange-500">M</span>arket
          </span>
          <div className="hidden lg:flex items-center gap-6 text-sm mr-2">
            {pages.map((p) => (
              <span key={p} className="font-medium text-neutral-500">
                {p}
              </span>
            ))}
          </div>
          <div className="flex-1 relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              placeholder="Search millions of products…"
              className="w-full pl-9 pr-4 py-2 rounded-full bg-neutral-100 border border-neutral-200 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400"
            />
          </div>
          <div className="flex items-center gap-3 ml-auto">
            <button className="text-sm font-medium text-neutral-600 hover:text-orange-500 transition-colors hidden md:block">
              Sign In
            </button>
            <button
              onClick={addToCart}
              className="relative p-2 rounded-full bg-orange-500 text-white hover:bg-orange-600 transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-400 text-neutral-900 text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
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
          <PageDivider name="Categories" />
          {pageEls.Categories}
          <PageDivider name="About" />
          {pageEls.About}
          <PageDivider name="Contact" />
          {pageEls.Contact}
        </>
      )}

      {/* Footer */}
      <footer className="bg-neutral-100 border-t border-neutral-200 px-6 py-10">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2 md:col-span-1">
            <span className="text-2xl font-black">
              <span className="text-orange-500">M</span>arket
            </span>
            <p className="text-neutral-500 text-sm mt-2 leading-relaxed">
              Shop smarter. Live better. Millions of products, one destination.
            </p>
          </div>
          {footerLinks.map(([section, links]) => (
            <div key={section}>
              <p className="font-black text-sm mb-3">{section}</p>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link} className="text-neutral-500 text-sm">
                    {link}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-7xl mx-auto border-t border-neutral-200 pt-6 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-neutral-400">
          <p>&copy; 2026 Market Inc. All rights reserved.</p>
          <p>Privacy Policy &middot; Terms of Service &middot; Cookie Settings</p>
        </div>
      </footer>
    </div>
  );
}
