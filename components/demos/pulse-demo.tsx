"use client";

import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Dumbbell,
  Flame,
  Heart,
  Timer,
  Zap,
} from "lucide-react";

// ── Pulse · Gym & Fitness Studio demo ────────────────────────────────────────
// Dark neon-lime theme. All of its pages (Home / Classes / Trainers / Membership)
// are stacked vertically as a static design showcase — the nav and CTAs are visual
// only (no interactivity), so the focus stays on the design. Oversized aggressive
// type, radial glow hero, marquee class strip.

type Page = "Home" | "Classes" | "Trainers" | "Membership";
const pages: Page[] = ["Home", "Classes", "Trainers", "Membership"];

const classes = [
  { name: "HIIT Burn", icon: Flame, time: "45 min", level: "Advanced", from: "from-lime-400/20", glow: "from-lime-400/30" },
  { name: "Heavy Lift", icon: Dumbbell, time: "60 min", level: "All levels", from: "from-emerald-400/20", glow: "from-emerald-400/30" },
  { name: "Spin Attack", icon: Zap, time: "45 min", level: "Intermediate", from: "from-lime-300/20", glow: "from-lime-300/30" },
  { name: "Power Yoga", icon: Heart, time: "60 min", level: "Beginner", from: "from-teal-400/20", glow: "from-teal-400/30" },
  { name: "Boxing Fit", icon: Timer, time: "50 min", level: "Advanced", from: "from-lime-500/20", glow: "from-lime-500/30" },
  { name: "Core Crush", icon: Flame, time: "30 min", level: "All levels", from: "from-emerald-300/20", glow: "from-emerald-300/30" },
];

const trainers = [
  { name: "Mara Chen", specialty: "HIIT & Boxing", from: "from-lime-400 to-emerald-600" },
  { name: "DeShawn Park", specialty: "Strength & Power", from: "from-emerald-400 to-teal-600" },
  { name: "Sofia Reyes", specialty: "Yoga & Mobility", from: "from-lime-300 to-emerald-500" },
  { name: "Kyle Adama", specialty: "Spin & Cardio", from: "from-teal-400 to-lime-600" },
];

const schedule = [
  { day: "Mon", name: "HIIT Burn", time: "06:30", coach: "Mara Chen" },
  { day: "Mon", name: "Heavy Lift", time: "18:00", coach: "DeShawn Park" },
  { day: "Tue", name: "Spin Attack", time: "07:00", coach: "Kyle Adama" },
  { day: "Wed", name: "Power Yoga", time: "08:00", coach: "Sofia Reyes" },
  { day: "Thu", name: "Boxing Fit", time: "19:00", coach: "Mara Chen" },
  { day: "Fri", name: "Core Crush", time: "12:00", coach: "DeShawn Park" },
  { day: "Sat", name: "Spin Attack", time: "09:30", coach: "Kyle Adama" },
];

const benefits = [
  { title: "Unlimited classes", body: "Drop into any session on the timetable — HIIT, lifting, spin, yoga and more.", icon: Flame },
  { title: "Full-floor access", body: "Free weights, rigs, machines and a dedicated recovery zone, open early to late.", icon: Dumbbell },
  { title: "Coach-led programming", body: "Train with elite coaches and follow structured blocks built to keep you moving forward.", icon: Zap },
];

const marqueeItems = [
  "HIIT", "STRENGTH", "SPIN", "YOGA", "BOXING", "CORE", "CROSSFIT", "CYCLING",
  "PILATES", "CARDIO", "KETTLEBELL", "BARRE",
];

function Marquee() {
  return (
    <div className="overflow-hidden border-y border-lime-400/20 bg-neutral-900/60 py-5">
      <div className="flex w-max animate-marquee gap-0">
        {[...marqueeItems, ...marqueeItems].map((item, i) => (
          <span
            key={i}
            className="mx-6 text-2xl font-black uppercase tracking-widest text-neutral-500 last:mr-0"
          >
            {item}
            <span className="ml-6 text-lime-400">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function ClassCard({
  c,
}: {
  c: (typeof classes)[number];
}) {
  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br ${c.from} to-transparent p-6 transition hover:border-lime-400/40`}
    >
      <div className={`absolute -right-4 -top-4 size-28 rounded-full bg-gradient-to-br ${c.glow} to-transparent blur-2xl`} />
      <c.icon className="size-7 text-lime-400" />
      <h3 className="mt-4 text-2xl font-black tracking-tight">{c.name}</h3>
      <div className="mt-3 flex gap-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
          <Clock className="size-3" />
          {c.time}
        </span>
        <span className="inline-flex items-center rounded-full bg-lime-400/15 px-3 py-1 text-xs font-semibold text-lime-400">
          {c.level}
        </span>
      </div>
    </div>
  );
}

function TrainerCard({ t }: { t: (typeof trainers)[number] }) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-white/10 bg-neutral-900/50">
      <div className={`relative aspect-[3/4] overflow-hidden bg-gradient-to-br ${t.from}`}>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_30%,rgba(255,255,255,0.12),transparent_60%)]" />
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-neutral-950/80 to-transparent" />
      </div>
      <div className="p-4">
        <div className="font-black text-lg tracking-tight">{t.name}</div>
        <div className="mt-1 text-sm font-medium text-lime-400">{t.specialty}</div>
      </div>
    </div>
  );
}

function Hero({ go }: { go: (p: Page) => void }) {
  return (
    <header className="relative mx-auto max-w-7xl overflow-hidden px-6 pb-20 pt-16 text-center">
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[800px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_top,rgba(163,230,53,0.18),transparent_65%)]" />
      <span className="inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-4 py-1.5 text-sm font-semibold uppercase tracking-widest text-lime-400">
        <Zap className="size-3.5" />
        No excuses. Only results.
      </span>
      <h1 className="mx-auto mt-7 max-w-4xl text-balance text-5xl font-black leading-[0.95] tracking-tight md:text-8xl">
        Train{" "}
        <span className="bg-gradient-to-r from-lime-400 to-emerald-400 bg-clip-text text-transparent">
          Harder.
        </span>
        <br />
        Burn{" "}
        <span className="bg-gradient-to-r from-lime-400 to-emerald-400 bg-clip-text text-transparent">
          Brighter.
        </span>
      </h1>
      <p className="mx-auto mt-7 max-w-xl text-pretty text-lg text-neutral-400">
        World-class coaches, elite programming, and a community that won&apos;t let you quit.
        Show up. Put in the work. The rest follows.
      </p>
      <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <button
          onClick={() => go("Membership")}
          className="inline-flex h-14 items-center gap-2 rounded-full bg-gradient-to-r from-lime-400 to-emerald-400 px-9 text-base font-black tracking-tight text-black"
        >
          Join us
          <ArrowRight className="size-5" />
        </button>
        <button
          onClick={() => go("Classes")}
          className="inline-flex h-14 items-center gap-2 rounded-full border border-white/15 px-9 text-base font-semibold hover:bg-white/5"
        >
          See Classes
          <ArrowUpRight className="size-4" />
        </button>
      </div>
    </header>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <Hero go={go} />

      <Marquee />

      {/* ── classes preview ── */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-5xl font-black tracking-tight md:text-6xl">
              Pick your{" "}
              <span className="bg-gradient-to-r from-lime-400 to-emerald-400 bg-clip-text text-transparent">
                weapon.
              </span>
            </h2>
            <p className="mt-4 text-neutral-400">Every session engineered to push you past your limits.</p>
          </div>
          <button
            onClick={() => go("Classes")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-lime-400 hover:text-lime-300"
          >
            View all classes
            <ArrowRight className="size-4" />
          </button>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {classes.slice(0, 3).map((c) => (
            <ClassCard key={c.name} c={c} />
          ))}
        </div>
      </section>

      {/* ── coaches preview ── */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-5xl font-black tracking-tight md:text-6xl">
              Meet the{" "}
              <span className="bg-gradient-to-r from-lime-400 to-emerald-400 bg-clip-text text-transparent">
                coaches.
              </span>
            </h2>
            <p className="mt-4 text-neutral-400">Elite athletes. Expert coaches. Zero compromise.</p>
          </div>
          <button
            onClick={() => go("Trainers")}
            className="inline-flex items-center gap-2 text-sm font-semibold text-lime-400 hover:text-lime-300"
          >
            Meet the team
            <ArrowRight className="size-4" />
          </button>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((t) => (
            <TrainerCard key={t.name} t={t} />
          ))}
        </div>
      </section>

      <BigCta go={go} />
    </>
  );
}

function ClassesPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <span className="text-sm font-semibold uppercase tracking-widest text-lime-400">
          Classes
        </span>
        <h1 className="mt-3 text-5xl font-black tracking-tight md:text-7xl">
          Pick your{" "}
          <span className="bg-gradient-to-r from-lime-400 to-emerald-400 bg-clip-text text-transparent">
            weapon.
          </span>
        </h1>
        <p className="mt-4 max-w-xl text-lg text-neutral-400">
          Every session is engineered to push you past your limits — coach-led,
          high-energy, and open to every level.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {classes.map((c) => (
            <ClassCard key={c.name} c={c} />
          ))}
        </div>
      </section>

      {/* ── weekly schedule ── */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <h2 className="text-4xl font-black tracking-tight md:text-5xl">
          This week&apos;s{" "}
          <span className="bg-gradient-to-r from-lime-400 to-emerald-400 bg-clip-text text-transparent">
            timetable.
          </span>
        </h2>
        <p className="mt-4 text-neutral-400">A taste of the schedule. Full timetable in the app.</p>
        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10">
          {schedule.map((s, i) => (
            <div
              key={`${s.day}-${s.time}`}
              className={`flex items-center gap-4 px-5 py-4 sm:gap-8 ${
                i % 2 === 0 ? "bg-white/[0.02]" : ""
              }`}
            >
              <span className="w-12 text-sm font-black uppercase tracking-widest text-lime-400">
                {s.day}
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-neutral-300">
                <Clock className="size-3.5" />
                {s.time}
              </span>
              <span className="flex-1 text-base font-black tracking-tight">{s.name}</span>
              <span className="hidden text-sm text-neutral-500 sm:block">{s.coach}</span>
              <button
                onClick={() => go("Membership")}
                className="rounded-full bg-lime-400/15 px-4 py-1.5 text-xs font-bold text-lime-400 hover:bg-lime-400/25"
              >
                Book
              </button>
            </div>
          ))}
        </div>
      </section>

      <BigCta go={go} />
    </>
  );
}

function TrainersPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <span className="text-sm font-semibold uppercase tracking-widest text-lime-400">
          Trainers
        </span>
        <h1 className="mt-3 text-5xl font-black tracking-tight md:text-7xl">
          Meet the{" "}
          <span className="bg-gradient-to-r from-lime-400 to-emerald-400 bg-clip-text text-transparent">
            coaches.
          </span>
        </h1>
        <p className="mt-4 max-w-xl text-lg text-neutral-400">
          Elite athletes and expert coaches who train alongside you, push your
          standards, and never let you coast.
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((t) => (
            <TrainerCard key={t.name} t={t} />
          ))}
        </div>
      </section>

      {/* ── coaching approach ── */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { title: "Form first", body: "Every rep coached for technique, so you train hard without breaking down." },
            { title: "Progress tracked", body: "Structured blocks and check-ins keep your numbers moving every month." },
            { title: "In your corner", body: "Coaches who learn your goals and hold you to them, session after session." },
          ].map((v) => (
            <div key={v.title} className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <h3 className="text-xl font-black tracking-tight">{v.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      <BigCta go={go} />
    </>
  );
}

function MembershipPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-16">
        <span className="text-sm font-semibold uppercase tracking-widest text-lime-400">
          Membership
        </span>
        <h1 className="mt-3 max-w-3xl text-5xl font-black tracking-tight md:text-7xl">
          One pass.{" "}
          <span className="bg-gradient-to-r from-lime-400 to-emerald-400 bg-clip-text text-transparent">
            Everything in.
          </span>
        </h1>
        <p className="mt-4 max-w-xl text-lg text-neutral-400">
          Full access to the floor, every class on the timetable, and the coaches
          who keep you accountable. No tiers to decode — just train.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {benefits.map((b) => (
            <div
              key={b.title}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-lime-400/10 to-transparent p-6"
            >
              <div className="absolute -right-4 -top-4 size-28 rounded-full bg-gradient-to-br from-lime-400/20 to-transparent blur-2xl" />
              <b.icon className="size-7 text-lime-400" />
              <h3 className="mt-4 text-xl font-black tracking-tight">{b.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── what's included strip ── */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="rounded-3xl border border-white/10 bg-neutral-900/50 p-8 md:p-12">
          <h2 className="text-3xl font-black tracking-tight md:text-4xl">What&apos;s included</h2>
          <div className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {[
              "Unlimited group classes",
              "24/7 gym floor access",
              "Free weights & rigs",
              "Recovery & mobility zone",
              "Coach-led programming",
              "Member-only events",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 border-b border-white/5 pb-3">
                <Zap className="size-4 shrink-0 text-lime-400" />
                <span className="text-sm font-medium text-neutral-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BigCta go={go} />
    </>
  );
}

function BigCta({ go }: { go: (p: Page) => void }) {
  return (
    <section className="relative mx-6 mb-24 overflow-hidden rounded-3xl bg-gradient-to-br from-lime-400 to-emerald-500 px-8 py-20 text-center text-black">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(255,255,255,0.25),transparent_60%)]" />
      <Zap className="mx-auto size-10" />
      <h2 className="mt-5 text-4xl font-black tracking-tight md:text-6xl">
        Ready to start training?
      </h2>
      <p className="mx-auto mt-4 max-w-md text-lg font-medium text-black/70">
        Walk in, meet a coach, and find your first class. Your strongest year
        starts the day you show up.
      </p>
      <button
        onClick={() => go("Classes")}
        className="mt-9 inline-flex h-14 items-center gap-2 rounded-full bg-black px-10 text-base font-black text-white"
      >
        Book a class
        <ArrowRight className="size-5" />
      </button>
    </section>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-white/10 bg-neutral-900/60 py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-lime-400/70">
        {name}
      </span>
    </div>
  );
}

export function PulseDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Classes: <ClassesPage go={go} />,
    Trainers: <TrainersPage go={go} />,
    Membership: <MembershipPage go={go} />,
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans antialiased">
      {/* ── nav (visual only) ── */}
      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="flex items-center gap-2">
            <span className="size-8 rounded-lg bg-gradient-to-br from-lime-400 to-emerald-400" />
            <span className="text-2xl font-black tracking-tight">Pulse</span>
          </div>
          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            {pages.map((p) => (
              <span key={p} className="text-neutral-400">
                {p}
              </span>
            ))}
          </div>
          <span className="rounded-full bg-gradient-to-r from-lime-400 to-emerald-400 px-6 py-2.5 text-sm font-bold text-black">
            Join Now
          </span>
        </div>
      </nav>

      {/* a single page, or all pages stacked */}
      {page && pageEls[page] ? (
        pageEls[page]
      ) : (
        <>
          {pageEls.Home}
          <PageDivider name="Classes" />
          {pageEls.Classes}
          <PageDivider name="Trainers" />
          {pageEls.Trainers}
          <PageDivider name="Membership" />
          {pageEls.Membership}
        </>
      )}

      {/* ── footer ── */}
      <footer className="border-t border-white/10 py-14">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="size-6 rounded bg-gradient-to-br from-lime-400 to-emerald-400" />
              <span className="text-xl font-black text-white">Pulse</span>
            </div>
            <p className="mt-3 text-sm text-neutral-500">
              No excuses. Only results. Train harder, burn brighter.
            </p>
          </div>
          {[
            ["Train", ["Classes", "Timetable", "Trainers"]],
            ["Studio", ["Trainers", "Coaching", "Community"]],
            ["Join", ["Membership", "What's included", "Book a class"]],
          ].map(([title, links]) => (
            <div key={title as string}>
              <div className="text-sm font-bold text-white">{title}</div>
              <ul className="mt-4 space-y-2 text-sm text-neutral-500">
                {(links as string[]).map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-7xl px-6 text-xs text-neutral-600">
          © 2026 Pulse Fitness, Inc. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
