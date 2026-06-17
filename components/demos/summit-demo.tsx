"use client";

import type { ReactNode } from "react";
import { useState } from "react";
import {
  ArrowRight,
  Calendar,
  Clock,
  MapPin,
  Mic,
  Play,
  Star,
  Ticket,
} from "lucide-react";

// ── Summit · Tech Conference demo ────────────────────────────────────────────
// Dark indigo/blue event site. All of its pages (Home / Schedule / Speakers /
// Tickets) are stacked vertically as a static design showcase — the nav and CTAs
// are visual only (no page switching), so the focus stays on the design. The
// Schedule page keeps its working Day 1/2/3 tab switcher. No fabricated attendee
// counts, sponsor logo clouds, or pricing — the Tickets page is registration info
// plus a register CTA (checkout was intentionally removed).

type Page = "Home" | "Schedule" | "Speakers" | "Tickets";
const pages: Page[] = ["Home", "Schedule", "Speakers", "Tickets"];

const speakers = [
  { name: "Aria Chen", role: "CTO", company: "Vercel", tone: "from-indigo-600 to-blue-500" },
  { name: "Marcus Webb", role: "Founder", company: "Linear", tone: "from-violet-600 to-indigo-500" },
  { name: "Priya Nair", role: "VP Eng", company: "Stripe", tone: "from-blue-600 to-cyan-500" },
  { name: "Jordan Lee", role: "Director", company: "Anthropic", tone: "from-indigo-500 to-violet-600" },
  { name: "Sofia Reyes", role: "Principal", company: "Figma", tone: "from-cyan-600 to-blue-500" },
  { name: "Theo Bauer", role: "Staff Eng", company: "Planetscale", tone: "from-violet-500 to-blue-600" },
  { name: "Yuki Tanaka", role: "CEO", company: "Liveblocks", tone: "from-blue-500 to-indigo-600" },
  { name: "Camille Ford", role: "DevRel", company: "Cloudflare", tone: "from-indigo-600 to-cyan-500" },
];

const schedule: Record<string, { time: string; title: string; speaker: string }[]> = {
  "Day 1": [
    { time: "09:00", title: "Opening Keynote: The Next Decade of the Web", speaker: "Aria Chen" },
    { time: "10:30", title: "Designing Systems That Scale", speaker: "Marcus Webb" },
    { time: "13:00", title: "Payments Infrastructure at Internet Scale", speaker: "Priya Nair" },
    { time: "15:00", title: "Workshop: Edge-First Architecture", speaker: "Camille Ford" },
    { time: "17:30", title: "Day 1 Networking Happy Hour", speaker: "All Speakers" },
  ],
  "Day 2": [
    { time: "09:30", title: "AI in Production: Lessons Learned", speaker: "Jordan Lee" },
    { time: "11:00", title: "The Future of Collaborative Design", speaker: "Sofia Reyes" },
    { time: "13:30", title: "Distributed Databases: Zero-Downtime Migrations", speaker: "Theo Bauer" },
    { time: "15:30", title: "Real-Time Everything", speaker: "Yuki Tanaka" },
    { time: "18:00", title: "Rooftop Speaker Dinner", speaker: "Invite Only" },
  ],
  "Day 3": [
    { time: "10:00", title: "Closing Keynote: Building for What's Next", speaker: "Aria Chen" },
    { time: "11:30", title: "Panel: Hiring & Culture in 2026", speaker: "All Speakers" },
    { time: "14:00", title: "Lightning Talks: 10 Ideas in 50 Minutes", speaker: "Community" },
    { time: "16:00", title: "Summit Closing Ceremony & Awards", speaker: "All Speakers" },
  ],
};

const tracks = [
  {
    title: "Talks",
    body: "Single-track mainstage keynotes and deep dives from the people building the modern web.",
    icon: Mic,
  },
  {
    title: "Workshops",
    body: "Hands-on, instructor-led sessions to go from idea to working code in an afternoon.",
    icon: Play,
  },
  {
    title: "Networking",
    body: "Curated meetups, happy hours, and a rooftop dinner to connect with peers and hiring teams.",
    icon: Star,
  },
];

function Hero({ go }: { go: (p: Page) => void }) {
  return (
    <header className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[700px] bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(99,102,241,0.45),transparent_70%)]" />
      <div className="pointer-events-none absolute left-1/2 top-32 -z-10 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="mx-auto max-w-4xl px-6 pb-24 pt-16 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-4 py-1.5 text-sm text-indigo-300">
          <Star className="size-3.5 fill-indigo-400 text-indigo-400" />
          The web&apos;s biggest engineering conference returns
        </span>
        <h1 className="mt-7 text-balance text-4xl font-black leading-[1.02] tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl">
          Build What&apos;s{" "}
          <span className="bg-gradient-to-r from-indigo-400 via-blue-300 to-violet-400 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(99,102,241,0.6)]">
            Next
          </span>
        </h1>
        <p className="mx-auto mt-3 text-lg font-light tracking-wide text-zinc-400 sm:text-2xl">
          <span className="font-mono text-indigo-300">SEP 18–20, 2026</span>
          <span className="mx-3 text-zinc-600">·</span>
          San Francisco, CA
        </p>
        <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-zinc-400">
          Three days of talks, workshops, and connections with the engineers,
          designers, and founders shaping the future of the internet.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => go("Tickets")}
            className="inline-flex h-13 items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-blue-400 px-8 py-3 text-base font-bold shadow-xl shadow-indigo-500/40 transition-transform hover:scale-[1.02]"
          >
            Register
            <ArrowRight className="size-5" />
          </button>
          <button
            onClick={() => go("Schedule")}
            className="inline-flex h-13 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-8 py-3 text-base font-medium transition-colors hover:bg-white/10"
          >
            See the schedule
          </button>
        </div>
      </div>
    </header>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <Hero go={go} />

      {/* tracks */}
      <section className="mx-auto max-w-6xl px-6 pb-8">
        <div className="grid gap-5 md:grid-cols-3">
          {tracks.map(({ title, body, icon: Icon }) => (
            <div
              key={title}
              className="rounded-2xl border border-white/8 bg-white/[0.02] p-7"
            >
              <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-400 shadow-lg shadow-indigo-500/30">
                <Icon className="size-5 text-white" />
              </span>
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* speakers preview */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex items-end justify-between">
          <div>
            <p className="mb-3 text-xs uppercase tracking-widest text-indigo-400">Lineup</p>
            <h2 className="text-balance text-3xl font-black tracking-tighter md:text-4xl">
              World-class speakers
            </h2>
          </div>
          <button
            onClick={() => go("Speakers")}
            className="text-sm text-zinc-400 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            View all
          </button>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {speakers.slice(0, 4).map((s) => (
            <div
              key={s.name}
              className="group rounded-2xl border border-white/8 bg-white/[0.02] p-5 transition-colors hover:border-indigo-500/30 hover:bg-indigo-500/5"
            >
              <div className={`h-20 w-full rounded-xl bg-gradient-to-br ${s.tone} opacity-80 shadow-lg`} />
              <p className="mt-3 font-semibold leading-tight">{s.name}</p>
              <p className="text-sm text-zinc-400">{s.role}</p>
              <p className="text-xs text-indigo-400">{s.company}</p>
            </div>
          ))}
        </div>
      </section>

      {/* venue */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="overflow-hidden rounded-3xl border border-white/8">
          <div className="grid md:grid-cols-2">
            <div className="relative min-h-[260px] bg-gradient-to-br from-indigo-900/60 via-blue-900/40 to-violet-900/50">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_70%,rgba(99,102,241,0.3),transparent_60%)]" />
              <div className="absolute bottom-6 left-6 flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/20 px-4 py-2 text-sm font-medium text-indigo-200">
                <MapPin className="size-4" />
                Moscone Center West, SF
              </div>
            </div>
            <div className="bg-white/[0.02] p-10">
              <p className="mb-2 text-xs uppercase tracking-widest text-indigo-400">Venue</p>
              <h2 className="text-3xl font-black tracking-tighter md:text-4xl">
                Moscone Center West
              </h2>
              <p className="mt-3 text-zinc-400">
                747 Howard St, San Francisco, CA 94103. Steps from BART and the
                city&apos;s best restaurants. Reserved hotel blocks available for attendees.
              </p>
              <div className="mt-6 flex items-center gap-3 text-sm text-zinc-400">
                <Calendar className="size-4 text-indigo-400" />
                <span>September 18–20, 2026 · Doors open 8:30 AM each day</span>
              </div>
              <button
                onClick={() => go("Tickets")}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-blue-400 px-7 py-3 font-bold shadow-lg shadow-indigo-500/30 transition-opacity hover:opacity-90"
              >
                <Ticket className="size-4" />
                Register
                <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function SchedulePage() {
  const [activeDay, setActiveDay] = useState<"Day 1" | "Day 2" | "Day 3">("Day 1");
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <div className="mb-10 text-center">
        <p className="mb-3 text-xs uppercase tracking-widest text-indigo-400">Agenda</p>
        <h1 className="text-balance text-4xl font-black tracking-tighter md:text-6xl">
          3 days of sessions
        </h1>
        <p className="mt-3 text-zinc-400">
          Talks, workshops, and networking across three full days. Times are local
          to San Francisco (PT).
        </p>
      </div>
      <div className="mb-8 flex justify-center gap-2">
        {(["Day 1", "Day 2", "Day 3"] as const).map((day) => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
              activeDay === day
                ? "bg-gradient-to-r from-indigo-500 to-blue-400 text-white shadow-lg shadow-indigo-500/30"
                : "border border-white/10 text-zinc-400 hover:bg-white/5 hover:text-white"
            }`}
          >
            {day}
          </button>
        ))}
      </div>
      <div className="space-y-3">
        {schedule[activeDay].map((session, i) => (
          <div
            key={i}
            className="flex items-start gap-4 rounded-2xl border border-white/8 bg-white/[0.02] px-5 py-4"
          >
            <span className="mt-0.5 shrink-0 font-mono text-sm text-indigo-300">
              {session.time}
            </span>
            <div className="flex-1">
              <p className="font-semibold leading-snug">{session.title}</p>
              <p className="mt-0.5 text-sm text-zinc-400">{session.speaker}</p>
            </div>
            <Clock className="mt-1 size-4 shrink-0 text-zinc-600" />
          </div>
        ))}
      </div>
    </section>
  );
}

function SpeakersPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <div className="mb-12 text-center">
        <p className="mb-3 text-xs uppercase tracking-widest text-indigo-400">Lineup</p>
        <h1 className="text-balance text-4xl font-black tracking-tighter md:text-6xl">
          World-class speakers
        </h1>
        <p className="mt-3 text-zinc-400">
          Voices defining the next era of software — engineers, designers, and
          founders from the teams building the web.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
        {speakers.map((s) => (
          <div
            key={s.name}
            className="group rounded-2xl border border-white/8 bg-white/[0.02] p-5 transition-colors hover:border-indigo-500/30 hover:bg-indigo-500/5"
          >
            <div className={`h-20 w-full rounded-xl bg-gradient-to-br ${s.tone} opacity-80 shadow-lg`} />
            <p className="mt-3 font-semibold leading-tight">{s.name}</p>
            <p className="text-sm text-zinc-400">{s.role}</p>
            <p className="text-xs text-indigo-400">{s.company}</p>
          </div>
        ))}
      </div>
      <p className="mt-10 text-center text-sm text-zinc-500">
        More speakers announced in the weeks leading up to the event.
      </p>
    </section>
  );
}

function TicketsPage() {
  const included = [
    "Full 3-day access to all talks and keynotes",
    "Hands-on workshop sessions",
    "Networking happy hours and the rooftop dinner",
    "Session recordings after the event",
    "Access to the attendee networking app",
  ];
  return (
    <section className="mx-auto max-w-4xl px-6 py-16">
      <div className="mb-12 text-center">
        <p className="mb-3 text-xs uppercase tracking-widest text-indigo-400">Tickets</p>
        <h1 className="text-balance text-4xl font-black tracking-tighter md:text-6xl">
          Register for Summit 2026
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-zinc-400">
          One pass, everything included. Reserve your spot and we&apos;ll send your
          confirmation, schedule, and venue details by email.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-indigo-400/40 bg-gradient-to-b from-indigo-500/15 to-blue-500/5 shadow-2xl shadow-indigo-500/20">
        <div className="grid md:grid-cols-2">
          <div className="p-8 md:p-10">
            <h2 className="text-lg font-bold">What&apos;s included</h2>
            <ul className="mt-6 space-y-3 text-sm">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-2 text-zinc-200">
                  <Star className="mt-0.5 size-3.5 shrink-0 fill-indigo-400 text-indigo-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col justify-center gap-5 border-t border-white/8 bg-white/[0.02] p-8 md:border-l md:border-t-0 md:p-10">
            <div className="flex items-center gap-3 text-sm text-zinc-300">
              <Calendar className="size-4 text-indigo-400" />
              September 18–20, 2026
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-300">
              <MapPin className="size-4 text-indigo-400" />
              Moscone Center West, San Francisco
            </div>
            <div className="flex items-center gap-3 text-sm text-zinc-300">
              <Clock className="size-4 text-indigo-400" />
              Doors open 8:30 AM each day
            </div>
            <button className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-blue-400 px-7 text-sm font-bold shadow-lg shadow-indigo-500/30 transition-opacity hover:opacity-90">
              <Ticket className="size-4" />
              Register
              <ArrowRight className="size-4" />
            </button>
            <p className="text-xs text-zinc-500">
              Group and student rates available — ask the team when you register.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-10 rounded-2xl border border-white/8 bg-white/[0.02] p-8 text-center">
        <h2 className="text-xl font-bold">Not ready yet?</h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-zinc-400">
          Leave your email and we&apos;ll let you know when new speakers and sessions
          are announced.
        </p>
        <form
          className="mx-auto mt-6 flex max-w-md gap-2"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="you@email.com"
            className="h-12 flex-1 rounded-full border border-white/15 bg-white/5 px-5 text-sm outline-none placeholder:text-zinc-500 focus:border-indigo-400"
          />
          <button className="h-12 rounded-full border border-white/15 px-7 text-sm font-semibold transition-colors hover:bg-white/8">
            Get notified
          </button>
        </form>
      </div>
    </section>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-white/5 bg-white/[0.02] py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-indigo-400/70">
        {name}
      </span>
    </div>
  );
}

export function SummitDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Schedule: <SchedulePage />,
    Speakers: <SpeakersPage />,
    Tickets: <TicketsPage />,
  };

  return (
    <div className="min-h-screen bg-[#0a0a12] font-sans text-zinc-100 antialiased">
      {/* ── nav (visual only) ── */}
      <nav className="border-b border-white/5">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <span className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-400 shadow-lg shadow-indigo-500/40">
              <Play className="size-4 fill-white text-white" />
            </span>
            <span className="text-lg font-bold tracking-tight">Summit</span>
          </div>
          <div className="hidden gap-8 text-sm text-zinc-400 md:flex">
            {pages.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-blue-400 px-5 py-2 text-sm font-semibold shadow-lg shadow-indigo-500/30">
            <Ticket className="size-4" />
            Register
          </span>
        </div>
      </nav>

      {/* a single page, or all pages stacked */}
      {page && pageEls[page] ? (
        pageEls[page]
      ) : (
        <>
          {pageEls.Home}
          <PageDivider name="Schedule" />
          {pageEls.Schedule}
          <PageDivider name="Speakers" />
          {pageEls.Speakers}
          <PageDivider name="Tickets" />
          {pageEls.Tickets}
        </>
      )}

      {/* ── footer ── */}
      <footer className="border-t border-white/5 py-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-bold text-zinc-200">
              <span className="grid size-6 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-blue-400">
                <Play className="size-3 fill-white text-white" />
              </span>
              Summit 2026
            </div>
            <p className="mt-3 text-sm text-zinc-500">
              Build what&apos;s next, together — Sep 18–20, 2026 · San Francisco.
            </p>
          </div>
          {([
            ["Event", ["Home", "Venue", "Speakers", "Schedule"]],
            ["Attend", ["Schedule", "Speakers", "Workshops", "Networking"]],
            ["Tickets", ["Register", "What's included", "Group rates", "Get notified"]],
          ] as [string, string[]][]).map(([title, links]) => (
            <div key={title}>
              <div className="text-sm font-medium">{title}</div>
              <ul className="mt-4 space-y-2 text-sm text-zinc-500">
                {links.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-6xl px-6 text-xs text-zinc-600">
          © 2026 Summit Conference, Inc. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
