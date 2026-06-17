"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import {
  MapPin,
  Calendar,
  Users,
  Search,
  ArrowRight,
  Wifi,
  Coffee,
  Waves,
  Sun,
  BadgeCheck,
  HeartHandshake,
  Headphones,
  Gem,
  Mail,
  Phone,
} from "lucide-react";

// ── Voyage · Premium travel & hotel booking demo ──────────────────────────
// Airy sky/indigo palette, serif headings, light background. All of its pages
// (Home / Rooms / Experiences / Contact) are stacked vertically as a static
// design showcase — the nav and CTAs are visual only (no interactivity), so the
// focus stays on the design. Imagery is curated gradient blocks (no assets needed).

type Page = "Home" | "Rooms" | "Experiences" | "Contact";
const pages: Page[] = ["Home", "Rooms", "Experiences", "Contact"];

const destinations = [
  { city: "Santorini", country: "Greece", from: 210, gradient: "from-sky-300 via-indigo-300 to-sky-400" },
  { city: "Kyoto", country: "Japan", from: 185, gradient: "from-rose-200 via-orange-200 to-amber-300" },
  { city: "Maldives", country: "Indian Ocean", from: 395, gradient: "from-teal-300 via-sky-300 to-cyan-400" },
  { city: "Amalfi Coast", country: "Italy", from: 240, gradient: "from-sky-200 via-teal-200 to-emerald-300" },
  { city: "Bali", country: "Indonesia", from: 155, gradient: "from-emerald-200 via-teal-300 to-sky-300" },
  { city: "Côte d'Azur", country: "France", from: 280, gradient: "from-indigo-200 via-sky-200 to-blue-300" },
];

const stays = [
  {
    name: "Villa Serenità",
    location: "Positano, Italy",
    gradient: "from-amber-100 via-orange-100 to-rose-200",
    amenities: [
      { icon: Waves, label: "Infinity Pool" },
      { icon: Wifi, label: "Free Wi-Fi" },
      { icon: Coffee, label: "Breakfast" },
    ],
    price: 320,
    badge: "Sea View",
  },
  {
    name: "Blue Horizon Suite",
    location: "Oia, Santorini",
    gradient: "from-sky-100 via-indigo-100 to-sky-200",
    amenities: [
      { icon: Sun, label: "Sunset View" },
      { icon: Wifi, label: "Free Wi-Fi" },
      { icon: Waves, label: "Private Pool" },
    ],
    price: 410,
    badge: "Suite",
  },
  {
    name: "Coral Overwater Villa",
    location: "North Malé, Maldives",
    gradient: "from-teal-100 via-cyan-100 to-sky-200",
    amenities: [
      { icon: Waves, label: "Overwater Deck" },
      { icon: Coffee, label: "All-Inclusive" },
      { icon: Sun, label: "Snorkelling" },
    ],
    price: 590,
    badge: "Overwater",
  },
  {
    name: "Garden Courtyard Room",
    location: "Kyoto, Japan",
    gradient: "from-rose-100 via-orange-100 to-amber-200",
    amenities: [
      { icon: Coffee, label: "Tea House" },
      { icon: Wifi, label: "Free Wi-Fi" },
      { icon: Sun, label: "Zen Garden" },
    ],
    price: 265,
    badge: "Garden View",
  },
  {
    name: "Cliffside Terrace Suite",
    location: "Amalfi, Italy",
    gradient: "from-sky-100 via-teal-100 to-emerald-200",
    amenities: [
      { icon: Sun, label: "Private Terrace" },
      { icon: Waves, label: "Sea Access" },
      { icon: Coffee, label: "Breakfast" },
    ],
    price: 380,
    badge: "Terrace",
  },
  {
    name: "Palm Lagoon Bungalow",
    location: "Ubud, Bali",
    gradient: "from-emerald-100 via-teal-100 to-sky-200",
    amenities: [
      { icon: Waves, label: "Plunge Pool" },
      { icon: Wifi, label: "Free Wi-Fi" },
      { icon: Coffee, label: "Spa" },
    ],
    price: 230,
    badge: "Bungalow",
  },
];

const perks = [
  { icon: BadgeCheck, title: "Best Price Guarantee", body: "Find it cheaper and we'll match it — guaranteed, every time." },
  { icon: HeartHandshake, title: "Free Cancellation", body: "Plans change. Cancel up to 48 hours before arrival at no charge." },
  { icon: Headphones, title: "24/7 Concierge", body: "Our travel experts are on hand around the clock, wherever you are." },
  { icon: Gem, title: "Curated Properties", body: "Every stay is hand-picked and vetted by our editorial team." },
];

const experiences = [
  {
    title: "Sunset Catamaran Sail",
    place: "Santorini, Greece",
    gradient: "from-sky-200 via-indigo-200 to-rose-200",
    body: "Glide along the caldera as the sun melts into the Aegean, with mezze and local wine aboard.",
    from: 95,
  },
  {
    title: "Private Tea Ceremony",
    place: "Kyoto, Japan",
    gradient: "from-rose-200 via-amber-100 to-orange-200",
    body: "A quiet hour with a tea master in a hidden machiya, the way it has been done for centuries.",
    from: 70,
  },
  {
    title: "Coral Reef Snorkel Trip",
    place: "North Malé, Maldives",
    gradient: "from-teal-200 via-cyan-200 to-sky-300",
    body: "Drift over living reefs with a marine guide, just minutes from your overwater villa.",
    from: 120,
  },
  {
    title: "Amalfi Coast Drive",
    place: "Amalfi, Italy",
    gradient: "from-sky-200 via-teal-200 to-emerald-200",
    body: "A vintage convertible, a local driver, and the most beautiful coastline in Italy.",
    from: 160,
  },
  {
    title: "Rice Terrace Hike & Spa",
    place: "Ubud, Bali",
    gradient: "from-emerald-200 via-teal-200 to-sky-200",
    body: "Walk the emerald terraces at dawn, then unwind with a traditional Balinese massage.",
    from: 85,
  },
  {
    title: "Riviera Market & Lunch",
    place: "Côte d'Azur, France",
    gradient: "from-indigo-200 via-sky-200 to-blue-200",
    body: "Shop a Provençal market with a chef, then a long lunch overlooking the Mediterranean.",
    from: 110,
  },
];

const offices = [
  { city: "London", line: "18 Garden Walk, Shoreditch", hours: "Mon–Fri · 9–6" },
  { city: "Singapore", line: "8 Marina Boulevard, #14-02", hours: "Mon–Sat · 9–7" },
  { city: "New York", line: "240 Lafayette St, SoHo", hours: "Mon–Fri · 9–6" },
];

function BookingCard() {
  const [destination, setDestination] = useState("");
  const [checkin, setCheckin] = useState("");
  const [guests, setGuests] = useState("2 guests");

  return (
    <div className="rounded-2xl bg-white p-5 shadow-2xl shadow-indigo-200/60 ring-1 ring-neutral-100">
      <div className="grid gap-3 sm:grid-cols-3">
        <label className="flex flex-col gap-1">
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-neutral-400">
            <MapPin className="size-3.5" /> Destination
          </span>
          <input
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Where do you want to go?"
            className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm placeholder:text-neutral-400 focus:border-indigo-400 focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-neutral-400">
            <Calendar className="size-3.5" /> Check-in
          </span>
          <input
            type="date"
            value={checkin}
            onChange={(e) => setCheckin(e.target.value)}
            className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm text-neutral-700 focus:border-indigo-400 focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-1">
          <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-neutral-400">
            <Users className="size-3.5" /> Guests
          </span>
          <select
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
            className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2.5 text-sm text-neutral-700 focus:border-indigo-400 focus:outline-none"
          >
            {["1 guest", "2 guests", "3 guests", "4+ guests"].map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
      </div>
      <button className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-400 py-3.5 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:opacity-90 sm:w-auto sm:px-10">
        <Search className="size-4" /> Check availability
      </button>
    </div>
  );
}

function StayCard({ stay }: { stay: (typeof stays)[number] }) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-100 transition hover:shadow-md">
      <div className={`relative h-52 bg-gradient-to-br ${stay.gradient}`}>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_25%,rgba(255,255,255,0.4),transparent_60%)]" />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-indigo-600">
          {stay.badge}
        </span>
      </div>
      <div className="p-5">
        <h3 className="font-serif text-xl font-semibold">{stay.name}</h3>
        <p className="mt-0.5 flex items-center gap-1 text-sm text-neutral-500">
          <MapPin className="size-3.5" /> {stay.location}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {stay.amenities.map(({ icon: Icon, label }) => (
            <span key={label} className="inline-flex items-center gap-1 rounded-full border border-neutral-200 px-2.5 py-1 text-xs text-neutral-600">
              <Icon className="size-3 text-indigo-400" /> {label}
            </span>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-neutral-900">${stay.price}</span>
            <span className="text-sm text-neutral-400"> /night</span>
          </div>
          <button className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-400 px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90">
            Book <ArrowRight className="size-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      {/* ── Hero ── */}
      <header className="relative overflow-hidden">
        <div className="relative h-[520px] bg-gradient-to-br from-sky-400 via-indigo-400 to-indigo-500">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(255,255,255,0.25),transparent_60%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_70%,rgba(56,189,248,0.4),transparent_55%)]" />
          <div className="relative z-10 flex flex-col items-center pt-16 px-6 text-center text-white sm:pt-24">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/20 px-4 py-1.5 text-sm font-medium backdrop-blur-sm">
              Handpicked stays in 40+ countries
            </span>
            <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-balance sm:text-5xl md:text-6xl lg:text-7xl">
              The world is yours.<br className="hidden md:block" /> Where to next?
            </h1>
            <p className="mt-5 max-w-xl text-pretty text-lg text-sky-100">
              Handpicked hotels, villas, and overwater suites — curated for the
              discerning traveller who values beauty and ease.
            </p>
          </div>
        </div>

        {/* Booking search card overlapping hero */}
        <div className="relative z-20 mx-auto -mt-14 max-w-4xl px-4">
          <BookingCard />
        </div>
      </header>

      {/* ── Destinations ── */}
      <section className="mx-auto max-w-6xl px-6 pt-24 pb-16">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">Popular Right Now</p>
            <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight md:text-4xl">Dream destinations</h2>
          </div>
          <button
            onClick={() => go("Rooms")}
            className="hidden items-center gap-1 text-sm font-medium text-indigo-500 hover:text-indigo-700 sm:flex"
          >
            View all <ArrowRight className="size-4" />
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
          {destinations.map((d) => (
            <button
              key={d.city}
              onClick={() => go("Rooms")}
              className="group cursor-pointer overflow-hidden rounded-2xl text-left"
            >
              <div className={`relative h-48 bg-gradient-to-br ${d.gradient}`}>
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(255,255,255,0.35),transparent_55%)]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-0 left-0 p-4 text-white">
                  <p className="font-serif text-lg font-semibold leading-tight">{d.city}</p>
                  <p className="text-xs text-white/80">{d.country}</p>
                </div>
                <div className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-neutral-700">
                  from ${d.from}/night
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ── Featured Stays ── */}
      <section className="bg-neutral-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">Featured Stays</p>
              <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight md:text-4xl">Exceptional places to rest</h2>
            </div>
            <button
              onClick={() => go("Rooms")}
              className="hidden items-center gap-1 text-sm font-medium text-indigo-500 hover:text-indigo-700 sm:flex"
            >
              All rooms <ArrowRight className="size-4" />
            </button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {stays.slice(0, 3).map((s) => (
              <StayCard key={s.name} stay={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Voyage ── */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">Why Voyage</p>
          <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight md:text-4xl">Travel with confidence</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-4">
          {perks.map(({ icon: Icon, title, body }) => (
            <div key={title} className="rounded-2xl border border-neutral-100 bg-neutral-50 p-6">
              <div className="inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-400">
                <Icon className="size-5 text-white" />
              </div>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-500">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Experiences preview ── */}
      <section className="bg-gradient-to-br from-sky-50 via-indigo-50 to-white py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">Beyond the Room</p>
              <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight md:text-4xl">Unforgettable experiences</h2>
            </div>
            <button
              onClick={() => go("Experiences")}
              className="hidden items-center gap-1 text-sm font-medium text-indigo-500 hover:text-indigo-700 sm:flex"
            >
              Explore all <ArrowRight className="size-4" />
            </button>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {experiences.slice(0, 3).map((x) => (
              <button
                key={x.title}
                onClick={() => go("Experiences")}
                className="group overflow-hidden rounded-2xl bg-white text-left shadow-sm ring-1 ring-neutral-100 transition hover:shadow-md"
              >
                <div className={`relative h-44 bg-gradient-to-br ${x.gradient}`}>
                  <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_25%,rgba(255,255,255,0.4),transparent_60%)]" />
                </div>
                <div className="p-5">
                  <h3 className="font-serif text-lg font-semibold">{x.title}</h3>
                  <p className="mt-0.5 flex items-center gap-1 text-sm text-neutral-500">
                    <MapPin className="size-3.5" /> {x.place}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-neutral-500">{x.body}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <CtaBand go={go} />
    </>
  );
}

function RoomsPage({ go }: { go: (p: Page) => void }) {
  const filters = ["All", "Suites", "Villas", "Overwater", "Garden View", "Sea View"];
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">Rooms &amp; Stays</p>
        <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight md:text-6xl">Find your room</h1>
        <p className="mt-4 max-w-xl text-neutral-600">
          From cliffside suites to overwater villas — every stay is hand-picked
          and vetted by our editorial team. Browse the full collection below.
        </p>

        <div className="mt-8">
          <BookingCard />
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {filters.map((f, i) => (
            <button
              key={f}
              className={
                i === 0
                  ? "rounded-full bg-neutral-900 px-4 py-1.5 text-sm text-white"
                  : "rounded-full border border-neutral-200 px-4 py-1.5 text-sm text-neutral-600 transition-colors hover:border-indigo-300 hover:text-indigo-600"
              }
            >
              {f}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {stays.map((s) => (
            <StayCard key={s.name} stay={s} />
          ))}
        </div>
      </section>

      <CtaBand go={go} />
    </>
  );
}

function ExperiencesPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="relative h-72 bg-gradient-to-br from-sky-400 via-indigo-400 to-indigo-500">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(255,255,255,0.25),transparent_60%)]" />
          <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-center px-6 text-white">
            <p className="text-xs font-semibold uppercase tracking-widest text-sky-100">Beyond the Room</p>
            <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight md:text-6xl">Curated experiences</h1>
            <p className="mt-4 max-w-xl text-sky-100">
              The journeys between the journeys — sunset sails, hidden tea
              houses, and reefs you&apos;ll remember for a lifetime.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {experiences.map((x) => (
            <div
              key={x.title}
              className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-neutral-100 transition hover:shadow-md"
            >
              <div className={`relative h-48 bg-gradient-to-br ${x.gradient}`}>
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_60%_25%,rgba(255,255,255,0.4),transparent_60%)]" />
              </div>
              <div className="p-5">
                <h3 className="font-serif text-xl font-semibold">{x.title}</h3>
                <p className="mt-0.5 flex items-center gap-1 text-sm text-neutral-500">
                  <MapPin className="size-3.5" /> {x.place}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-500">{x.body}</p>
                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <span className="text-sm text-neutral-400">from </span>
                    <span className="text-xl font-bold text-neutral-900">${x.from}</span>
                  </div>
                  <button className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-400 px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90">
                    Reserve <ArrowRight className="size-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-neutral-50">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h2 className="font-serif text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            Every stay can be more than a room.
          </h2>
          <p className="mx-auto mt-5 max-w-md text-neutral-600">
            Tell our concierge what you love, and we&apos;ll weave the right
            experiences into your trip — no two itineraries are the same.
          </p>
          <button
            onClick={() => go("Contact")}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-400 px-7 py-3 text-sm font-semibold text-white"
          >
            Talk to a concierge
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
      <p className="text-xs font-semibold uppercase tracking-widest text-indigo-400">Contact</p>
      <h1 className="mt-2 font-serif text-4xl font-semibold tracking-tight md:text-6xl">Plan your stay</h1>
      <p className="mt-4 max-w-xl text-neutral-600">
        Share a few details and our concierge team will help you find the right
        room, dates, and experiences. We usually reply within a day.
      </p>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              placeholder="Name"
              className="h-12 rounded-lg border border-neutral-200 bg-neutral-50 px-4 text-sm outline-none focus:border-indigo-400"
            />
            <input
              type="email"
              placeholder="Email"
              className="h-12 rounded-lg border border-neutral-200 bg-neutral-50 px-4 text-sm outline-none focus:border-indigo-400"
            />
          </div>
          <div className="grid gap-2 sm:grid-cols-2">
            <input
              placeholder="Destination"
              className="h-12 rounded-lg border border-neutral-200 bg-neutral-50 px-4 text-sm outline-none focus:border-indigo-400"
            />
            <input
              type="date"
              className="h-12 rounded-lg border border-neutral-200 bg-neutral-50 px-4 text-sm text-neutral-700 outline-none focus:border-indigo-400"
            />
          </div>
          <textarea
            rows={5}
            placeholder="Tell us about your trip"
            className="rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm outline-none focus:border-indigo-400"
          />
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-400 px-7 text-sm font-semibold text-white">
            <Mail className="size-4" />
            Send enquiry
          </button>
        </form>

        <div>
          <h2 className="font-serif text-2xl font-semibold">Our offices</h2>
          <div className="mt-6 grid gap-6">
            {offices.map((o) => (
              <div key={o.city} className="border-t border-neutral-200 pt-4">
                <div className="font-medium">{o.city}</div>
                <div className="mt-1 text-sm text-neutral-600">{o.line}</div>
                <div className="mt-0.5 text-sm text-neutral-400">{o.hours}</div>
              </div>
            ))}
          </div>
          <div className="mt-8 space-y-2 text-sm text-neutral-600">
            <p className="flex items-center gap-2">
              <Phone className="size-4 text-indigo-400" /> +44 20 7946 0000
            </p>
            <p className="flex items-center gap-2">
              <Mail className="size-4 text-indigo-400" /> concierge@voyage.example
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function CtaBand({ go }: { go: (p: Page) => void }) {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-sky-500 to-indigo-500" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(255,255,255,0.2),transparent_50%)]" />
      <div className="relative mx-auto max-w-xl px-6 text-center text-white">
        <h2 className="font-serif text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
          Ready to wander?
        </h2>
        <p className="mt-4 text-sky-100">
          Tell us where you&apos;re dreaming of and our concierge will craft the
          perfect stay — rooms, dates, and experiences, all in one place.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            onClick={() => go("Rooms")}
            className="rounded-xl bg-white px-6 py-3 text-sm font-semibold text-indigo-600 transition hover:bg-sky-50"
          >
            Browse rooms
          </button>
          <button
            onClick={() => go("Contact")}
            className="rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            Talk to a concierge
          </button>
        </div>
      </div>
    </section>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-neutral-100 bg-gradient-to-r from-sky-50 to-indigo-50 py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-indigo-400">
        {name}
      </span>
    </div>
  );
}

export function VoyageDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Rooms: <RoomsPage go={go} />,
    Experiences: <ExperiencesPage go={go} />,
    Contact: <ContactPage />,
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans antialiased">
      {/* ── Nav (visual only) ── */}
      <nav className="sticky top-0 z-30 border-b border-neutral-100 bg-white/90 backdrop-blur-md">
        <div className="flex items-center justify-between px-6 py-4 md:px-12">
          <span className="font-serif text-2xl font-semibold tracking-tight text-indigo-600">
            Voyage
          </span>
          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            {pages.map((p) => (
              <span key={p} className="text-neutral-500">
                {p}
              </span>
            ))}
          </div>
          <span className="rounded-full border border-neutral-200 px-5 py-2 text-sm font-medium">
            Book your stay
          </span>
        </div>
      </nav>

      {/* a single page, or all pages stacked */}
      {page && pageEls[page] ? (
        pageEls[page]
      ) : (
        <>
          {pageEls.Home}
          <PageDivider name="Rooms" />
          {pageEls.Rooms}
          <PageDivider name="Experiences" />
          {pageEls.Experiences}
          <PageDivider name="Contact" />
          {pageEls.Contact}
        </>
      )}

      {/* ── Footer ── */}
      <footer className="border-t border-neutral-100 bg-white py-14">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <p className="font-serif text-xl font-semibold text-indigo-600">Voyage</p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-500">
                Curated travel for those who seek beauty in every journey.
              </p>
            </div>
            {([
              ["Explore", ["Rooms", "Experiences", "Destinations", "Contact"]],
              ["Company", ["About", "Our story", "Careers", "Contact"]],
              ["Support", ["Help centre", "Cancellation", "Concierge", "Contact"]],
            ] as [string, string[]][]).map(([title, links]) => (
              <div key={title}>
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-neutral-400">{title}</p>
                <ul className="space-y-2 text-sm text-neutral-600">
                  {links.map((l) => (
                    <li key={l}>{l}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-neutral-100 pt-8 text-sm text-neutral-400 md:flex-row">
            <p>© 2026 Voyage Travel, Inc. All rights reserved.</p>
            <div className="flex gap-5">
              <span>Privacy</span>
              <span>Terms</span>
              <span>Cookies</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
