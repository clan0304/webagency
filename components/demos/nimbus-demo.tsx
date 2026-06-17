"use client";

import type { ReactNode } from "react";
import {
  ArrowRight,
  BarChart3,
  Check,
  Clock,
  Mail,
  Users,
} from "lucide-react";

// ── Nimbus · SaaS demo ───────────────────────────────────────────────────
// Classic conversion-focused SaaS product (Linear/Vercel lineage): dark UI,
// indigo→sky accents, hero product mockup, alternating feature rows. All of its
// pages (Home / Features / Docs / Contact) are stacked vertically as a static
// design showcase — the nav and CTAs are visual only (no interactivity), so the
// focus stays on the design (no fake metrics, customer logos, or testimonials).

type Page = "Home" | "Features" | "Docs" | "Contact";
const pages: Page[] = ["Home", "Features", "Docs", "Contact"];

const features = [
  {
    icon: BarChart3,
    eyebrow: "Analytics",
    title: "See what actually moves revenue",
    body: "Real-time dashboards connect every metric back to dollars, so you stop guessing and start prioritizing what works.",
    points: ["Live revenue attribution", "Custom funnels", "No-code reports"],
  },
  {
    icon: Users,
    eyebrow: "Collaboration",
    title: "Your whole team, one source of truth",
    body: "Shared workspaces, comments, and roles keep everyone aligned — from the intern to the board deck.",
    points: ["Unlimited seats", "Granular permissions", "Audit trail"],
  },
  {
    icon: Clock,
    eyebrow: "Automation",
    title: "Put the busywork on a schedule",
    body: "Triggers and workflows handle the repetitive tasks overnight, so your mornings start with answers, not chores.",
    points: ["Scheduled syncs", "Email alerts", "Webhooks"],
  },
];

const docSections = [
  {
    group: "Getting started",
    items: ["Introduction", "Quickstart", "Core concepts", "Authentication"],
  },
  {
    group: "Guides",
    items: ["Connecting a source", "Building a dashboard", "Scheduling reports", "Inviting your team"],
  },
  {
    group: "API reference",
    items: ["REST overview", "Metrics endpoint", "Webhooks", "Rate limits"],
  },
];

function HeroMockup() {
  return (
    <div className="relative mx-auto mt-14 max-w-4xl">
      <div className="pointer-events-none absolute -inset-x-10 -top-10 bottom-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.3),transparent_60%)]" />
      <div className="overflow-hidden rounded-xl border border-white/10 bg-zinc-900 shadow-2xl shadow-indigo-500/10">
        {/* chrome */}
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <div className="ml-3 h-5 w-56 rounded bg-white/[0.06]" />
        </div>
        <div className="flex">
          {/* sidebar */}
          <div className="hidden w-44 flex-col gap-2 border-r border-white/10 p-4 sm:flex">
            <div className="h-6 w-24 rounded bg-gradient-to-r from-indigo-500 to-sky-400" />
            {Array.from({ length: 5 }).map((_, i) => (
              <div
                key={i}
                className={`h-4 rounded ${i === 1 ? "bg-white/15" : "bg-white/[0.06]"}`}
                style={{ width: `${80 - i * 8}%` }}
              />
            ))}
          </div>
          {/* main */}
          <div className="flex-1 p-5">
            <div className="grid grid-cols-3 gap-3">
              {["from-indigo-500/30", "from-emerald-500/30", "from-sky-500/30"].map((g, i) => (
                <div
                  key={i}
                  className={`rounded-lg border border-white/10 bg-gradient-to-b ${g} to-transparent p-3`}
                >
                  <div className="h-2 w-10 rounded bg-white/20" />
                  <div className="mt-2 h-4 w-16 rounded bg-white/15" />
                </div>
              ))}
            </div>
            {/* chart */}
            <div className="mt-4 flex h-40 items-end gap-2 rounded-lg border border-white/10 bg-white/[0.02] p-4">
              {[40, 65, 50, 80, 60, 95, 72, 88, 55, 78, 90, 68].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t bg-gradient-to-t from-indigo-500 to-sky-400"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeatureMockup({ flip }: { flip: boolean }) {
  return (
    <div
      className={`relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent ${flip ? "md:order-1" : ""}`}
    >
      <div className="absolute -left-6 -top-6 size-32 rounded-full bg-indigo-500/20 blur-3xl" />
      <div className="absolute inset-5 rounded-xl border border-white/10 bg-zinc-900/60 p-4">
        <div className="h-3 w-20 rounded bg-white/15" />
        <div className="mt-4 flex h-24 items-end gap-1.5">
          {[50, 70, 45, 85, 60, 90, 75].map((h, k) => (
            <div
              key={k}
              className="flex-1 rounded-t bg-gradient-to-t from-indigo-500 to-sky-400"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        <div className="mt-4 space-y-2">
          <div className="h-2 w-full rounded bg-white/10" />
          <div className="h-2 w-2/3 rounded bg-white/10" />
        </div>
      </div>
    </div>
  );
}

function FeatureRow({ f, i }: { f: (typeof features)[number]; i: number }) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <div className={i % 2 === 1 ? "md:order-2" : ""}>
        <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-indigo-300">
          <f.icon className="size-3.5" />
          {f.eyebrow}
        </div>
        <h3 className="mt-4 text-balance text-3xl font-semibold tracking-tight">
          {f.title}
        </h3>
        <p className="mt-3 text-zinc-400">{f.body}</p>
        <ul className="mt-5 space-y-2 text-sm">
          {f.points.map((p) => (
            <li key={p} className="flex items-center gap-2 text-zinc-300">
              <Check className="size-4 text-sky-400" />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <FeatureMockup flip={i % 2 === 1} />
    </div>
  );
}

function Integrations() {
  return (
    <section className="border-y border-white/5 bg-white/[0.02] py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <h2 className="text-balance text-3xl font-semibold tracking-tight">
          Connects to the tools you already run on
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-zinc-400">
          Pull data in from across your stack and push results back out — no
          spreadsheets in between.
        </p>
        <div className="mt-10 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {["Slack", "Stripe", "HubSpot", "Postgres", "Notion", "GitHub", "Segment", "Linear", "Sheets", "Shopify", "Zapier", "AWS"].map(
            (t) => (
              <div
                key={t}
                className="rounded-xl border border-white/10 bg-zinc-900/50 px-3 py-4 text-sm text-zinc-300"
              >
                {t}
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      {/* hero */}
      <header className="mx-auto max-w-3xl px-6 pt-16 text-center">
        <h1 className="text-balance text-5xl font-semibold leading-[1.05] tracking-tight md:text-6xl">
          The analytics platform your{" "}
          <span className="bg-gradient-to-r from-indigo-400 to-sky-400 bg-clip-text text-transparent">
            whole team
          </span>{" "}
          will actually use
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-zinc-400">
          Nimbus turns scattered data into clear decisions — beautiful
          dashboards, automated reports, and zero spreadsheet wrangling.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => go("Features")}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-sky-400 px-7 font-medium"
          >
            Get started
            <ArrowRight className="size-4" />
          </button>
          <button
            onClick={() => go("Docs")}
            className="inline-flex h-12 items-center justify-center rounded-lg border border-white/15 px-7 font-medium text-zinc-200 transition-colors hover:bg-white/5"
          >
            Read the docs
          </button>
        </div>
      </header>

      <HeroMockup />

      {/* feature preview */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex items-end justify-between">
          <h2 className="text-balance text-3xl font-semibold tracking-tight">
            Built for the way teams actually work
          </h2>
          <button
            onClick={() => go("Features")}
            className="hidden text-sm text-zinc-400 underline-offset-4 hover:text-white hover:underline sm:block"
          >
            All features
          </button>
        </div>
        <div className="mt-14 space-y-20">
          <FeatureRow f={features[0]} i={0} />
        </div>
      </section>

      <Integrations />

      {/* closing cta */}
      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-4xl">
          Bring your data into focus
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-zinc-400">
          Set up your first dashboard in an afternoon, then let automated reports
          do the heavy lifting.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            onClick={() => go("Contact")}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-sky-400 px-7 font-medium"
          >
            Get started
            <ArrowRight className="size-4" />
          </button>
          <button
            onClick={() => go("Docs")}
            className="inline-flex h-12 items-center justify-center rounded-lg border border-white/15 px-7 font-medium text-zinc-200 transition-colors hover:bg-white/5"
          >
            Read the docs
          </button>
        </div>
      </section>
    </>
  );
}

function FeaturesPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="mx-auto max-w-3xl px-6 pt-16 text-center">
        <p className="text-xs uppercase tracking-widest text-indigo-300">Features</p>
        <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
          Everything you need to turn data into decisions
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-zinc-400">
          Analytics, collaboration, and automation in one workspace — so the
          answer is never more than a couple of clicks away.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="space-y-20">
          {features.map((f, i) => (
            <FeatureRow key={f.title} f={f} i={i} />
          ))}
        </div>
      </section>

      <Integrations />

      <section className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h2 className="text-balance text-3xl font-semibold tracking-tight">
          Want to see how it fits your stack?
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-zinc-400">
          Tell us what you&apos;re trying to measure and we&apos;ll point you at the
          right setup.
        </p>
        <button
          onClick={() => go("Contact")}
          className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-sky-400 px-7 font-medium"
        >
          Contact us
          <ArrowRight className="size-4" />
        </button>
      </section>
    </>
  );
}

function DocsPage({ go }: { go: (p: Page) => void }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-xs uppercase tracking-widest text-indigo-300">Docs</p>
      <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
        Documentation
      </h1>
      <p className="mt-4 max-w-xl text-zinc-400">
        Guides, concepts, and an API reference to get you from first connection
        to automated reporting.
      </p>

      <div className="mt-12 grid gap-10 md:grid-cols-[16rem_1fr]">
        {/* sidebar */}
        <aside className="space-y-8">
          {docSections.map((s) => (
            <div key={s.group}>
              <div className="text-xs font-medium uppercase tracking-widest text-zinc-500">
                {s.group}
              </div>
              <ul className="mt-3 space-y-2 text-sm">
                {s.items.map((it, i) => (
                  <li key={it}>
                    <span
                      className={
                        s.group === "Getting started" && i === 0
                          ? "rounded-md bg-white/5 px-2 py-1 text-white"
                          : "cursor-pointer rounded-md px-2 py-1 text-zinc-400 transition-colors hover:text-white"
                      }
                    >
                      {it}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>

        {/* content */}
        <article className="min-w-0">
          <h2 className="text-2xl font-semibold tracking-tight">Quickstart</h2>
          <p className="mt-4 text-zinc-400">
            Get a live dashboard running in three steps. You&apos;ll connect a
            source, define a metric, and share the result with your team.
          </p>

          <ol className="mt-8 space-y-6">
            {[
              ["Connect a source", "Authenticate one of your tools — a database, a payment processor, or a product analytics stream."],
              ["Define a metric", "Pick the numbers that matter and let Nimbus map them back to revenue automatically."],
              ["Share & schedule", "Invite your team, then put the report on a schedule so updates land before standup."],
            ].map(([title, body], i) => (
              <li key={title} className="flex gap-4">
                <span className="grid size-7 flex-none place-items-center rounded-full bg-gradient-to-br from-indigo-500 to-sky-400 text-sm font-semibold">
                  {i + 1}
                </span>
                <div>
                  <div className="font-medium">{title}</div>
                  <p className="mt-1 text-sm text-zinc-400">{body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-10 overflow-hidden rounded-xl border border-white/10 bg-zinc-900">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs text-zinc-500">
              <span>install the CLI</span>
              <span className="text-zinc-600">bash</span>
            </div>
            <pre className="overflow-x-auto px-4 py-4 font-mono text-sm text-zinc-200">
              <code>
                <span className="text-zinc-500">$ </span>npm install -g @nimbus/cli{"\n"}
                <span className="text-zinc-500">$ </span>nimbus login{"\n"}
                <span className="text-zinc-500">$ </span>nimbus connect postgres
              </code>
            </pre>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              onClick={() => go("Features")}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-white/15 px-6 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/5"
            >
              Explore features
            </button>
            <button
              onClick={() => go("Contact")}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-sky-400 px-6 text-sm font-medium"
            >
              Contact us
              <ArrowRight className="size-4" />
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-xs uppercase tracking-widest text-indigo-300">Contact</p>
      <h1 className="mt-4 text-balance text-4xl font-semibold tracking-tight md:text-5xl">
        Talk to the team
      </h1>
      <p className="mt-4 max-w-xl text-zinc-400">
        Questions about setup, integrations, or whether Nimbus fits your data?
        Send a note and we&apos;ll get back to you.
      </p>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              placeholder="Name"
              className="h-12 rounded-lg border border-white/10 bg-zinc-900 px-4 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-indigo-400"
            />
            <input
              type="email"
              placeholder="Work email"
              className="h-12 rounded-lg border border-white/10 bg-zinc-900 px-4 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-indigo-400"
            />
          </div>
          <input
            placeholder="Company"
            className="h-12 rounded-lg border border-white/10 bg-zinc-900 px-4 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-indigo-400"
          />
          <textarea
            rows={5}
            placeholder="What are you trying to measure?"
            className="rounded-lg border border-white/10 bg-zinc-900 p-4 text-sm text-zinc-100 outline-none placeholder:text-zinc-500 focus:border-indigo-400"
          />
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-indigo-500 to-sky-400 px-7 text-sm font-medium">
            <Mail className="size-4" />
            Send message
          </button>
        </form>

        <div>
          <h2 className="text-xl font-semibold tracking-tight">Other ways to reach us</h2>
          <div className="mt-6 grid gap-6">
            <div className="border-t border-white/10 pt-4">
              <div className="font-medium">Sales</div>
              <div className="mt-1 text-sm text-zinc-400">For setup, integrations, and onboarding.</div>
              <div className="mt-0.5 text-sm text-indigo-300">sales@nimbus.example</div>
            </div>
            <div className="border-t border-white/10 pt-4">
              <div className="font-medium">Support</div>
              <div className="mt-1 text-sm text-zinc-400">Already using Nimbus and need a hand.</div>
              <div className="mt-0.5 text-sm text-indigo-300">support@nimbus.example</div>
            </div>
            <div className="border-t border-white/10 pt-4">
              <div className="font-medium">Docs</div>
              <div className="mt-1 text-sm text-zinc-400">Self-serve guides and the API reference.</div>
              <div className="mt-0.5 text-sm text-indigo-300">docs.nimbus.example</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-white/10 bg-white/[0.02] py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-500">
        {name}
      </span>
    </div>
  );
}

export function NimbusDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Features: <FeaturesPage go={go} />,
    Docs: <DocsPage go={go} />,
    Contact: <ContactPage />,
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 antialiased">
      {/* nav (visual only) */}
      <nav className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <span className="flex items-center gap-2 font-semibold">
            <span className="size-7 rounded-lg bg-gradient-to-br from-indigo-500 to-sky-400" />
            Nimbus
          </span>
          <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
            {pages.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
          <div className="flex items-center gap-3 text-sm">
            <span className="hidden text-zinc-400 sm:block">Contact us</span>
            <span className="rounded-lg bg-white px-4 py-1.5 font-medium text-black">
              Get started
            </span>
          </div>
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
          <PageDivider name="Docs" />
          {pageEls.Docs}
          <PageDivider name="Contact" />
          {pageEls.Contact}
        </>
      )}

      {/* footer */}
      <footer className="border-t border-white/10 py-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-semibold">
              <span className="size-6 rounded-lg bg-gradient-to-br from-indigo-500 to-sky-400" />
              Nimbus
            </div>
            <p className="mt-3 text-sm text-zinc-500">
              Scattered data into clear decisions.
            </p>
          </div>
          {[
            ["Product", ["Features", "Integrations", "Automation", "Get started"]],
            ["Developers", ["Documentation", "Quickstart", "API reference", "Webhooks"]],
            ["Company", ["Contact", "Support", "Privacy", "Terms"]],
          ].map(([title, links]) => (
            <div key={title as string}>
              <div className="text-sm font-medium">{title}</div>
              <ul className="mt-4 space-y-2 text-sm text-zinc-500">
                {(links as string[]).map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-6xl px-6 text-xs text-zinc-500">
          © 2026 Nimbus Analytics, Inc. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
