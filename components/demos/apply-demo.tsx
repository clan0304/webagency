"use client";

import type { ReactNode } from "react";
import {
  ArrowRight,
  Bell,
  Check,
  Download,
  Mail,
  MessageCircle,
  Shield,
  Smartphone,
  Zap,
} from "lucide-react";

// ── Apply · Mobile App Showcase Demo ─────────────────────────────────────────
// Light, fresh emerald/cyan app-landing. All of its pages (Home / Features /
// Download / Support) are stacked vertically as a static design showcase — the nav
// and CTAs are visual only (no interactivity), so the focus stays on the design.
// Div-built phone mockups, no images, no fake metrics or reviews. Tailwind v4 only.
// Store links render as plain text (brand icons are removed from lucide here).

type Page = "Home" | "Features" | "Download" | "Support";
const pages: Page[] = ["Home", "Features", "Download", "Support"];

const features = [
  {
    icon: Zap,
    title: "Instant Apply",
    body: "One tap submits your profile to any listing. No forms to re-fill, ever.",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    body: "Get notified the moment a match opens — before the crowd even sees it.",
  },
  {
    icon: Shield,
    title: "Privacy First",
    body: "Your data never leaves your device unless you explicitly choose to share it.",
  },
  {
    icon: Check,
    title: "Track Progress",
    body: "A live pipeline view shows every application, status, and next step.",
  },
  {
    icon: Smartphone,
    title: "Works Offline",
    body: "Browse and prep applications on the go — syncs when you reconnect.",
  },
  {
    icon: ArrowRight,
    title: "Smart Ranking",
    body: "On-device scoring surfaces the listings most likely to fit, first.",
  },
];

const steps = [
  {
    step: "01",
    title: "Build your profile",
    body: "Import your resume or fill it once — Apply remembers everything for next time.",
  },
  {
    step: "02",
    title: "Get matched",
    body: "Tell us what you want and we surface roles ranked by fit, updated daily.",
  },
  {
    step: "03",
    title: "Apply in one tap",
    body: "Submit to any listing instantly and track every status from one pipeline.",
  },
];

const faqs = [
  {
    q: "Is Apply free to use?",
    a: "Yes — you can build a profile, browse matches, and apply without paying anything to get started.",
  },
  {
    q: "Which platforms is the app on?",
    a: "Apply runs on both iOS and Android, with the same features and a shared account across devices.",
  },
  {
    q: "Where is my data stored?",
    a: "Your profile stays on your device by default and is only shared with a listing when you choose to apply.",
  },
  {
    q: "Do I need an account to browse?",
    a: "You can explore listings right away. An account is only needed when you want to save matches or apply.",
  },
  {
    q: "How do alerts work?",
    a: "Apply watches for new roles that fit your profile and notifies you the moment one opens.",
  },
];

function PhoneMockup({
  gradientFrom,
  gradientTo,
  screenContent,
}: {
  gradientFrom: string;
  gradientTo: string;
  screenContent: React.ReactNode;
}) {
  return (
    <div className="relative mx-auto w-[160px]">
      {/* phone frame */}
      <div className="relative rounded-[2.5rem] border-[3px] border-neutral-200 bg-white shadow-xl shadow-neutral-200/80">
        {/* notch */}
        <div className="absolute left-1/2 top-3 h-5 w-16 -translate-x-1/2 rounded-full bg-neutral-200" />
        {/* screen */}
        <div
          className={`mx-1 mt-1 mb-1 overflow-hidden rounded-[2rem] bg-gradient-to-b ${gradientFrom} ${gradientTo} min-h-[290px]`}
        >
          {screenContent}
        </div>
      </div>
    </div>
  );
}

function HeroPhoneContent() {
  return (
    <div className="flex flex-col gap-2 p-3 pt-8">
      {/* top bar */}
      <div className="flex items-center justify-between">
        <div className="h-3 w-14 rounded-full bg-white/40" />
        <div className="size-6 rounded-full bg-white/30" />
      </div>
      {/* heading skeleton */}
      <div className="mt-2 h-3 w-24 rounded-full bg-white/50" />
      <div className="h-2.5 w-20 rounded-full bg-white/30" />
      {/* cards */}
      {[["Senior Designer", "Acme Co", "95%"], ["iOS Engineer", "Nova Inc", "87%"], ["Growth Lead", "Pulse", "82%"]].map(
        ([title, , match]) => (
          <div key={title} className="mt-1 flex items-center justify-between rounded-xl bg-white/20 px-3 py-2 backdrop-blur-sm">
            <div>
              <div className="h-2 w-20 rounded bg-white/60" />
              <div className="mt-1 h-1.5 w-12 rounded bg-white/40" />
            </div>
            <div className="rounded-full bg-white/30 px-2 py-0.5 text-[9px] font-semibold text-white">{match}</div>
          </div>
        ),
      )}
      {/* bottom nav */}
      <div className="mt-3 flex justify-around border-t border-white/20 pt-2">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className={`h-5 w-5 rounded-md ${i === 0 ? "bg-white/70" : "bg-white/25"}`}
          />
        ))}
      </div>
    </div>
  );
}

function ScreenVariantA() {
  return (
    <div className="flex flex-col gap-2 p-3 pt-8">
      <div className="h-3 w-16 rounded-full bg-white/50" />
      <div className="mt-1 h-2 w-28 rounded-full bg-white/30" />
      <div className="mt-2 space-y-2">
        {[70, 85, 60].map((w, i) => (
          <div key={i} className="flex items-center gap-2 rounded-lg bg-white/20 p-2">
            <div className="size-7 rounded-full bg-white/40" />
            <div className="flex-1 space-y-1">
              <div className="h-2 rounded bg-white/50" style={{ width: `${w}%` }} />
              <div className="h-1.5 w-10 rounded bg-white/30" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-2 rounded-xl bg-white/25 p-2 text-center text-[9px] font-semibold text-white">
        3 New Matches Today
      </div>
    </div>
  );
}

function ScreenVariantB() {
  return (
    <div className="flex flex-col gap-2 p-3 pt-8">
      <div className="h-3 w-20 rounded-full bg-white/50" />
      <div className="mt-1 flex gap-2">
        {["Applied", "Interview", "Offer"].map((s, i) => (
          <div
            key={s}
            className={`flex-1 rounded-full py-1 text-center text-[8px] font-medium text-white ${i === 0 ? "bg-white/40" : "bg-white/15"}`}
          >
            {s}
          </div>
        ))}
      </div>
      <div className="mt-2 space-y-2">
        {[["Stripe", "Done"], ["Figma", "Review"], ["Linear", "New"]].map(([co]) => (
          <div key={co} className="flex items-center justify-between rounded-lg bg-white/20 px-2 py-1.5">
            <div className="h-2 w-12 rounded bg-white/60" />
            <div className="h-1.5 w-8 rounded bg-white/40" />
          </div>
        ))}
      </div>
      <div className="mt-auto pt-2 flex justify-around border-t border-white/20">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`h-4 w-4 rounded ${i === 2 ? "bg-white/70" : "bg-white/25"}`} />
        ))}
      </div>
    </div>
  );
}

function ScreenVariantC() {
  return (
    <div className="flex flex-col gap-2 p-3 pt-8">
      <div className="flex items-center gap-2">
        <div className="size-8 rounded-full bg-white/40" />
        <div>
          <div className="h-2 w-16 rounded bg-white/60" />
          <div className="mt-1 h-1.5 w-10 rounded bg-white/30" />
        </div>
      </div>
      <div className="mt-1 rounded-xl bg-white/20 p-2 space-y-1.5">
        {[90, 70, 80, 60].map((w, i) => (
          <div key={i} className="flex items-center gap-1.5">
            <div className="h-1.5 w-1.5 rounded-full bg-white/60" />
            <div className="h-1.5 rounded bg-white/40" style={{ width: `${w}%` }} />
          </div>
        ))}
      </div>
      <div className="mt-2 rounded-xl bg-white/30 p-2 text-center">
        <div className="text-[10px] font-bold text-white">Match Score</div>
        <div className="text-[20px] font-black text-white">94%</div>
      </div>
    </div>
  );
}

function StoreButtons({ size = "default" }: { size?: "default" | "large" }) {
  const pad = size === "large" ? "px-6 py-3.5" : "px-5 py-3";
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
      <div
        className={`flex items-center gap-3 rounded-2xl border-2 border-neutral-900 bg-neutral-900 ${pad} text-white cursor-pointer hover:bg-neutral-800 transition-colors`}
      >
        <Download className="size-5 text-emerald-400" />
        <div className="text-left">
          <div className="text-[10px] text-neutral-400 leading-none">Download on the</div>
          <div className="font-semibold text-sm leading-tight">App Store</div>
        </div>
      </div>
      <div
        className={`flex items-center gap-3 rounded-2xl border-2 border-neutral-200 bg-white ${pad} text-neutral-900 cursor-pointer hover:bg-neutral-50 transition-colors`}
      >
        <Smartphone className="size-5 text-emerald-500" />
        <div className="text-left">
          <div className="text-[10px] text-neutral-400 leading-none">Get it on</div>
          <div className="font-semibold text-sm leading-tight">Google Play</div>
        </div>
      </div>
    </div>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      {/* ── Hero ── */}
      <header className="mx-auto grid max-w-6xl items-center gap-12 px-6 pt-12 pb-20 md:grid-cols-2">
        {/* left */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 border border-emerald-100 px-4 py-1.5 text-sm font-medium text-emerald-700">
            <Zap className="size-3.5 fill-emerald-500 text-emerald-500" />
            The mobile job platform
          </span>
          <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
            Apply smarter,{" "}
            <span className="bg-gradient-to-r from-emerald-500 to-cyan-400 bg-clip-text text-transparent">
              land faster
            </span>
          </h1>
          <p className="mt-5 max-w-md text-pretty text-lg text-neutral-500 leading-relaxed">
            Apply is the mobile job platform that matches you to roles you&apos;ll actually get — and submits in one tap.
          </p>
          <div className="mt-8">
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => go("Download")}
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-200 hover:opacity-90 transition-opacity"
              >
                <Download className="size-4" />
                Get the app
              </button>
              <button
                onClick={() => go("Features")}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-neutral-200 bg-white px-6 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-50 transition-colors"
              >
                See features
                <ArrowRight className="size-4 text-emerald-500" />
              </button>
            </div>
          </div>
        </div>
        {/* right: phone mockup */}
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-emerald-100 to-cyan-100 blur-3xl opacity-70" />
            <PhoneMockup
              gradientFrom="from-emerald-500"
              gradientTo="to-cyan-400"
              screenContent={<HeroPhoneContent />}
            />
          </div>
        </div>
      </header>

      {/* ── Feature preview ── */}
      <section className="bg-neutral-50 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-emerald-500">Features</p>
              <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
                Everything you need to get hired
              </h2>
            </div>
            <button
              onClick={() => go("Features")}
              className="hidden text-sm font-medium text-emerald-600 hover:text-emerald-700 sm:inline"
            >
              View all features →
            </button>
          </div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.slice(0, 3).map((f) => (
              <div
                key={f.title}
                className="group rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm hover:shadow-md hover:border-emerald-100 transition-all"
              >
                <div className="inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-50 to-cyan-50 border border-emerald-100">
                  <f.icon className="size-5 text-emerald-500" />
                </div>
                <h3 className="mt-4 font-semibold text-lg">{f.title}</h3>
                <p className="mt-2 text-sm text-neutral-500 leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Screenshots Row ── */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-500">App Screenshots</p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
              See Apply in action
            </h2>
          </div>
          <div className="mt-14 flex flex-col items-center justify-center gap-6 sm:flex-row sm:items-end">
            <div className="opacity-80 hover:opacity-100 transition-opacity translate-y-4">
              <PhoneMockup
                gradientFrom="from-emerald-400"
                gradientTo="to-teal-500"
                screenContent={<ScreenVariantA />}
              />
              <p className="mt-3 text-center text-xs text-neutral-400 font-medium">Discover</p>
            </div>
            <div className="hover:opacity-100 transition-opacity z-10 scale-105">
              <PhoneMockup
                gradientFrom="from-emerald-500"
                gradientTo="to-cyan-400"
                screenContent={<ScreenVariantC />}
              />
              <p className="mt-3 text-center text-xs text-neutral-400 font-medium">Match Score</p>
            </div>
            <div className="opacity-80 hover:opacity-100 transition-opacity translate-y-4">
              <PhoneMockup
                gradientFrom="from-cyan-400"
                gradientTo="to-sky-500"
                screenContent={<ScreenVariantB />}
              />
              <p className="mt-3 text-center text-xs text-neutral-400 font-medium">Pipeline</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Download CTA ── */}
      <section className="bg-gradient-to-r from-emerald-500 to-cyan-400 py-20">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-white md:text-4xl">
            Your next role is one tap away
          </h2>
          <p className="mx-auto mt-4 max-w-sm text-emerald-50/90">
            Download Apply and see your personalized matches in under 60 seconds.
          </p>
          <button
            onClick={() => go("Download")}
            className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-3 text-sm font-semibold text-neutral-900 hover:bg-neutral-100 transition-colors"
          >
            <Download className="size-4 text-emerald-500" />
            Get the app
          </button>
        </div>
      </section>
    </>
  );
}

function FeaturesPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-500">Features</p>
        <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight md:text-6xl">
          Built for speed, designed for results
        </h1>
        <p className="mt-4 max-w-md text-lg text-neutral-500">
          Every feature earns its place — no clutter, just the tools that get you hired.
        </p>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-neutral-100 bg-white p-6 shadow-sm hover:shadow-md hover:border-emerald-100 transition-all"
            >
              <div className="inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-50 to-cyan-50 border border-emerald-100">
                <f.icon className="size-5 text-emerald-500" />
              </div>
              <h3 className="mt-4 font-semibold text-lg">{f.title}</h3>
              <p className="mt-2 text-sm text-neutral-500 leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section className="bg-neutral-50 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-500">How it works</p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
              From profile to offer in three steps
            </h2>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.step} className="relative rounded-2xl border border-neutral-100 bg-white p-7 shadow-sm">
                <div className="text-2xl font-black bg-gradient-to-r from-emerald-500 to-cyan-400 bg-clip-text text-transparent">
                  {s.step}
                </div>
                <h3 className="mt-3 font-semibold text-lg">{s.title}</h3>
                <p className="mt-2 text-sm text-neutral-500 leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Feature spotlight with phone ── */}
      <section className="py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-emerald-100 to-cyan-100 blur-3xl opacity-70" />
              <PhoneMockup
                gradientFrom="from-emerald-500"
                gradientTo="to-cyan-400"
                screenContent={<ScreenVariantC />}
              />
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-500">Match scoring</p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
              Know your odds before you apply
            </h2>
            <p className="mt-4 max-w-md text-neutral-500 leading-relaxed">
              Apply scores every role against your profile right on your device, so you
              spend your energy on the listings most likely to say yes.
            </p>
            <button
              onClick={() => go("Download")}
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-400 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-emerald-200 hover:opacity-90 transition-opacity"
            >
              <Download className="size-4" />
              Get the app
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function DownloadPage() {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-emerald-500">Download</p>
          <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight md:text-6xl">
            Get Apply on your phone
          </h1>
          <p className="mt-4 max-w-md text-lg text-neutral-500 leading-relaxed">
            Available on iOS and Android. Build your profile once, get matched, and apply
            in one tap from anywhere.
          </p>
          <div className="mt-8">
            <StoreButtons size="large" />
          </div>
          <ul className="mt-8 space-y-3 text-sm text-neutral-600">
            {[
              "Free to start — no card required",
              "One account, synced across devices",
              "Your data stays on your device by default",
            ].map((line) => (
              <li key={line} className="flex items-center gap-2.5">
                <span className="inline-flex size-5 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                  <Check className="size-3.5" />
                </span>
                {line}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex justify-center">
          <div className="relative">
            <div className="absolute -inset-8 rounded-full bg-gradient-to-br from-emerald-100 to-cyan-100 blur-3xl opacity-70" />
            <PhoneMockup
              gradientFrom="from-emerald-500"
              gradientTo="to-cyan-400"
              screenContent={<HeroPhoneContent />}
            />
          </div>
        </div>
      </section>

      {/* ── Requirements ── */}
      <section className="bg-neutral-50 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-500">Compatibility</p>
            <h2 className="mt-3 text-balance text-3xl font-bold tracking-tight md:text-4xl">
              Works on the device you already carry
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-neutral-100 bg-white p-7 shadow-sm">
              <div className="inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-50 to-cyan-50 border border-emerald-100">
                <Smartphone className="size-5 text-emerald-500" />
              </div>
              <h3 className="mt-4 font-semibold text-lg">iOS</h3>
              <p className="mt-2 text-sm text-neutral-500 leading-relaxed">
                Runs on recent iPhone models. Download from the App Store and sign in to
                pick up where you left off.
              </p>
            </div>
            <div className="rounded-2xl border border-neutral-100 bg-white p-7 shadow-sm">
              <div className="inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-50 to-cyan-50 border border-emerald-100">
                <Download className="size-5 text-emerald-500" />
              </div>
              <h3 className="mt-4 font-semibold text-lg">Android</h3>
              <p className="mt-2 text-sm text-neutral-500 leading-relaxed">
                Available on Google Play for current Android phones, with the same
                features and synced account.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function SupportPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-emerald-500">Support</p>
      <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight md:text-6xl">
        We&apos;re here to help
      </h1>
      <p className="mt-4 max-w-md text-lg text-neutral-500">
        Answers to common questions, plus a direct line to the team.
      </p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        {/* FAQ */}
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Frequently asked</h2>
          <div className="mt-6 space-y-3">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm">
                <h3 className="font-semibold">{f.q}</h3>
                <p className="mt-2 text-sm text-neutral-500 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* contact */}
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Get in touch</h2>
          <div className="mt-6 space-y-4">
            <div className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-50 to-cyan-50 border border-emerald-100">
                  <Mail className="size-5 text-emerald-500" />
                </span>
                <div>
                  <div className="font-semibold">Email us</div>
                  <div className="text-sm text-neutral-500">support@apply.example</div>
                </div>
              </div>
            </div>
            <div className="rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="inline-flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-50 to-cyan-50 border border-emerald-100">
                  <MessageCircle className="size-5 text-emerald-500" />
                </span>
                <div>
                  <div className="font-semibold">In-app chat</div>
                  <div className="text-sm text-neutral-500">Open Apply → Settings → Help</div>
                </div>
              </div>
            </div>
          </div>

          <form className="mt-6 grid gap-3" onSubmit={(e) => e.preventDefault()}>
            <input
              placeholder="Your email"
              type="email"
              className="h-12 rounded-xl border border-neutral-200 bg-white px-4 text-sm outline-none focus:border-emerald-400"
            />
            <textarea
              rows={4}
              placeholder="How can we help?"
              className="rounded-xl border border-neutral-200 bg-white p-4 text-sm outline-none focus:border-emerald-400"
            />
            <button className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-cyan-400 px-6 text-sm font-semibold text-white shadow-sm shadow-emerald-200 hover:opacity-90 transition-opacity">
              <Mail className="size-4" />
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-neutral-100 bg-emerald-50/40 py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-emerald-500/70">
        {name}
      </span>
    </div>
  );
}

export function ApplyDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Features: <FeaturesPage go={go} />,
    Download: <DownloadPage />,
    Support: <SupportPage />,
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans antialiased">
      {/* ── Nav (visual only) ── */}
      <nav className="border-b border-neutral-100">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span className="flex items-center gap-2 font-bold text-lg tracking-tight">
            <span className="size-7 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-400" />
            Apply
          </span>
          <div className="hidden items-center gap-8 text-sm text-neutral-500 md:flex">
            {pages.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
          <span className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-400 px-5 py-2 text-sm font-semibold text-white shadow-sm shadow-emerald-200">
            <Download className="size-4" />
            Download
          </span>
        </div>
      </nav>

      {/* a single page, or all pages stacked */}
      {page && pageEls[page] ? (
        pageEls[page]
      ) : (
        <>
          {pageEls.Home}
          <PageDivider name="Features" />
          {pageEls.Features}
          <PageDivider name="Download" />
          {pageEls.Download}
          <PageDivider name="Support" />
          {pageEls.Support}
        </>
      )}

      {/* ── Footer (visual only) ── */}
      <footer className="border-t border-neutral-100 py-12">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-4">
          <div>
            <span className="flex items-center gap-2 font-semibold text-neutral-800">
              <span className="size-6 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-400" />
              Apply
            </span>
            <p className="mt-3 max-w-xs text-sm text-neutral-500">
              The mobile job platform that matches you to roles you&apos;ll actually get.
            </p>
          </div>
          {([
            ["Product", ["Features", "Download", "Screenshots"]],
            ["Get the app", ["App Store", "Google Play", "Download"]],
            ["Help", ["Support", "FAQ", "Contact"]],
          ] as [string, string[]][]).map(([title, links]) => (
            <div key={title}>
              <div className="text-sm font-semibold text-neutral-700">{title}</div>
              <ul className="mt-4 space-y-2 text-sm text-neutral-500">
                {links.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-6xl px-6 text-xs text-neutral-400">
          © 2026 Apply, Inc. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
