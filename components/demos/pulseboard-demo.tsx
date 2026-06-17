"use client";

import type { ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Zap,
  Activity,
  Terminal,
  GitBranch,
  ShieldCheck,
  Cpu,
  Mail,
} from "lucide-react";

// ── Pulseboard · Real-time data platform demo ────────────────────────────
// Dark, developer-focused product. All of its pages (Home / Product / Docs /
// Contact) are stacked vertically as a static design showcase — the nav and CTAs
// are visual only (no interactivity), so the focus stays on the design. Emerald/
// teal accents, a code snippet and a dashboard mockup carry its own identity.

type Page = "Home" | "Product" | "Docs" | "Contact";
const pages: Page[] = ["Home", "Product", "Docs", "Contact"];

const features = [
  {
    icon: Zap,
    title: "Realtime Sync",
    blurb: "Sub-100ms data propagation across every connected client, powered by an event-driven change-data-capture pipeline.",
  },
  {
    icon: GitBranch,
    title: "Version Control for Data",
    blurb: "Branch, diff, and merge your dataset schemas just like code. Roll back any change with a single command.",
  },
  {
    icon: Activity,
    title: "Smart Alerts",
    blurb: "Define threshold rules and anomaly triggers. Get paged only when it matters — no alert fatigue.",
  },
  {
    icon: Terminal,
    title: "SQL-First Interface",
    blurb: "Write plain SQL. Pulseboard compiles, optimises, and distributes queries across your fleet automatically.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    blurb: "SOC 2 Type II, row-level access controls, end-to-end encryption at rest and in transit.",
  },
  {
    icon: Cpu,
    title: "200+ Integrations",
    blurb: "Connect Postgres, Kafka, Snowflake, BigQuery, and more in under two minutes with guided connectors.",
  },
];

const bars = [65, 82, 54, 91, 73, 88, 60];

const codeLines = [
  { tokens: [{ t: "import", c: "text-emerald-400" }, { t: " { pulse }", c: "text-zinc-300" }, { t: " from", c: "text-emerald-400" }, { t: " 'pulseboard'", c: "text-teal-300" }] },
  { tokens: [{ t: "", c: "" }] },
  { tokens: [{ t: "const", c: "text-emerald-400" }, { t: " stream", c: "text-zinc-200" }, { t: " =", c: "text-teal-400" }, { t: " pulse.connect({", c: "text-zinc-300" }] },
  { tokens: [{ t: "  source:", c: "text-zinc-400" }, { t: " 'postgres://prod'", c: "text-teal-300" }, { t: ",", c: "text-zinc-300" }] },
  { tokens: [{ t: "  sync:", c: "text-zinc-400" }, { t: " 'realtime'", c: "text-teal-300" }, { t: ",", c: "text-zinc-300" }] },
  { tokens: [{ t: "  branch:", c: "text-zinc-400" }, { t: " 'main'", c: "text-teal-300" }] },
  { tokens: [{ t: "})", c: "text-zinc-300" }] },
  { tokens: [{ t: "", c: "" }] },
  { tokens: [{ t: "stream", c: "text-zinc-200" }, { t: ".on(", c: "text-zinc-300" }, { t: "'change'", c: "text-teal-300" }, { t: ", (", c: "text-zinc-300" }, { t: "row", c: "text-emerald-300" }, { t: ") => {", c: "text-zinc-300" }] },
  { tokens: [{ t: "  console", c: "text-zinc-400" }, { t: ".log(", c: "text-zinc-300" }, { t: "row", c: "text-emerald-300" }, { t: ")", c: "text-zinc-300" }] },
  { tokens: [{ t: "})", c: "text-zinc-300" }] },
];

const docSections = [
  {
    group: "Getting started",
    items: ["Introduction", "Quickstart", "Installation", "Your first stream"],
  },
  {
    group: "Core concepts",
    items: ["Connections", "Realtime sync", "Branching data", "Querying with SQL"],
  },
  {
    group: "Guides",
    items: ["Postgres CDC", "Kafka ingestion", "Schema migrations", "Alerting rules"],
  },
  {
    group: "Reference",
    items: ["CLI commands", "Client SDKs", "REST API", "Webhooks"],
  },
];

function CodePanel() {
  return (
    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      <div className="mb-4 flex items-center gap-2">
        <span className="h-3 w-3 rounded-full bg-red-500/70" />
        <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
        <span className="h-3 w-3 rounded-full bg-emerald-500/70" />
        <span className="ml-3 font-mono text-xs text-zinc-500">index.ts</span>
      </div>
      <pre className="overflow-x-auto font-mono text-sm leading-6">
        {codeLines.map((line, i) => (
          <div key={i}>
            {line.tokens.map((tok, j) => (
              <span key={j} className={tok.c}>{tok.t}</span>
            ))}
          </div>
        ))}
      </pre>
    </div>
  );
}

function MetricsPanel() {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "Events today", value: "1.4 B" },
          { label: "Avg latency", value: "61 ms" },
          { label: "Active streams", value: "2,847" },
          { label: "Error rate", value: "0.002%" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-zinc-700/50 bg-zinc-800/60 p-3">
            <p className="text-xs text-zinc-500">{s.label}</p>
            <p className="mt-1 font-mono text-xl font-bold text-emerald-400">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="flex-1 rounded-xl border border-zinc-700/50 bg-zinc-800/60 p-4">
        <p className="mb-3 text-xs text-zinc-500">Throughput — last 7 days</p>
        <div className="flex h-20 items-end gap-2">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-emerald-500 to-teal-400 opacity-90 transition-all" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </div>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-20 pt-24 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(16,185,129,0.12),transparent_60%)]" />
        <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-800/60 bg-emerald-950/40 px-3 py-1 text-xs text-emerald-400">
          <Zap className="h-3 w-3" /> Now in general availability &mdash; v2.0
        </span>
        <h1 className="mx-auto max-w-3xl font-serif text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl">
          Ship data products{" "}
          <span className="bg-gradient-to-r from-emerald-500 to-teal-400 bg-clip-text text-transparent">
            10&times; faster
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-zinc-400">
          Pulseboard is the developer platform for real-time data &mdash; version-controlled pipelines, SQL-native querying, and sub-100ms sync out of the box.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button onClick={() => go("Product")} className="flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 font-medium text-zinc-950 transition hover:bg-emerald-400">
            Start building <ArrowRight className="h-4 w-4" />
          </button>
          <button onClick={() => go("Docs")} className="flex items-center gap-2 rounded-lg border border-zinc-700 px-6 py-3 text-sm transition hover:border-zinc-500 hover:text-zinc-100">
            Read the docs <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-5 text-xs text-zinc-500">SQL-native &middot; Sub-100ms sync &middot; SOC 2 compliant</p>
      </section>

      {/* Product mockup */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          <CodePanel />
          <MetricsPanel />
        </div>
      </section>

      {/* Feature grid */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="mb-3 text-center font-serif text-3xl font-bold md:text-4xl">Everything your data stack needs</h2>
        <p className="mx-auto mb-12 max-w-xl text-center text-zinc-400">Built for the way modern teams ship &mdash; fast iterations, zero data downtime, full observability.</p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="group rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-emerald-900 hover:bg-zinc-900">
              <div className="mb-4 inline-flex rounded-xl bg-emerald-950/60 p-3 text-emerald-400 ring-1 ring-emerald-900/50">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 font-semibold text-zinc-100">{f.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">{f.blurb}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-emerald-950/40 via-teal-950/30 to-zinc-950 py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-3xl font-bold md:text-4xl">Ready to wire up your first stream?</h2>
          <p className="mx-auto mt-4 max-w-md text-zinc-400">
            Install the CLI, point it at a source, and watch changes propagate in real time.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button onClick={() => go("Product")} className="flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 font-medium text-zinc-950 transition hover:bg-emerald-400">
              Start building <ArrowRight className="h-4 w-4" />
            </button>
            <button onClick={() => go("Docs")} className="flex items-center gap-2 rounded-lg border border-zinc-700 px-6 py-3 text-sm transition hover:border-zinc-500 hover:text-zinc-100">
              Read the docs <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function ProductPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="relative overflow-hidden px-6 pb-16 pt-20 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(16,185,129,0.1),transparent_60%)]" />
        <p className="text-xs uppercase tracking-widest text-emerald-400">Product</p>
        <h1 className="mx-auto mt-4 max-w-3xl font-serif text-4xl font-bold leading-tight tracking-tight md:text-5xl">
          One platform, the whole data lifecycle
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg text-zinc-400">
          From ingestion to alerting, Pulseboard gives engineering teams a single, version-controlled surface for real-time data.
        </p>
      </section>

      {/* Live console mockup */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-4 md:grid-cols-2">
          <CodePanel />
          <MetricsPanel />
        </div>
      </section>

      {/* Capabilities */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <h2 className="mb-3 text-center font-serif text-3xl font-bold md:text-4xl">Built for every stage</h2>
        <p className="mx-auto mb-12 max-w-xl text-center text-zinc-400">
          Each capability is a first-class primitive — composable, observable, and SQL-native.
        </p>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div key={f.title} className="group rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 transition hover:border-emerald-900 hover:bg-zinc-900">
              <div className="mb-4 inline-flex rounded-xl bg-emerald-950/60 p-3 text-emerald-400 ring-1 ring-emerald-900/50">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 font-semibold text-zinc-100">{f.title}</h3>
              <p className="text-sm leading-relaxed text-zinc-400">{f.blurb}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-zinc-800/50 bg-zinc-900/30 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="mb-12 text-center font-serif text-3xl font-bold md:text-4xl">How it works</h2>
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { step: "01", title: "Connect a source", body: "Point Pulseboard at Postgres, Kafka, or any supported source with a guided connector." },
              { step: "02", title: "Branch & query", body: "Spin up a branch, write plain SQL, and validate changes in isolation before merging." },
              { step: "03", title: "Sync everywhere", body: "Ship to production and stream changes to every connected client in under 100ms." },
            ].map((s) => (
              <div key={s.step} className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
                <span className="font-mono text-sm font-bold text-emerald-400">{s.step}</span>
                <h3 className="mt-3 font-semibold text-zinc-100">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-3xl font-bold md:text-4xl">See it on your own data</h2>
          <p className="mx-auto mt-4 max-w-md text-zinc-400">
            Read the quickstart or reach out and we&apos;ll help you wire up a proof of concept.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button onClick={() => go("Docs")} className="flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 font-medium text-zinc-950 transition hover:bg-emerald-400">
              Read the docs <ArrowRight className="h-4 w-4" />
            </button>
            <button onClick={() => go("Contact")} className="flex items-center gap-2 rounded-lg border border-zinc-700 px-6 py-3 text-sm transition hover:border-zinc-500 hover:text-zinc-100">
              Talk to us <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function DocsPage({ go }: { go: (p: Page) => void }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-xs uppercase tracking-widest text-emerald-400">Docs</p>
      <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight md:text-5xl">Documentation</h1>
      <p className="mt-4 max-w-xl text-zinc-400">
        Everything you need to go from zero to a production data stream — guides, references, and copy-paste snippets.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-[260px_1fr]">
        {/* Sidebar */}
        <aside className="space-y-8">
          {docSections.map((sec) => (
            <div key={sec.group}>
              <p className="mb-3 font-mono text-xs uppercase tracking-widest text-zinc-500">{sec.group}</p>
              <ul className="space-y-2 text-sm">
                {sec.items.map((item, i) => (
                  <li key={item}>
                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className={
                        sec.group === "Getting started" && i === 0
                          ? "text-emerald-400"
                          : "text-zinc-400 transition hover:text-zinc-100"
                      }
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>

        {/* Content */}
        <div className="min-w-0">
          <h2 className="font-serif text-2xl font-bold">Quickstart</h2>
          <p className="mt-3 text-zinc-400">
            Install the CLI, authenticate, and connect your first source. The snippet below opens a realtime stream from a Postgres database and logs every change.
          </p>

          <div className="mt-6 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
            <p className="mb-3 font-mono text-xs text-zinc-500">terminal</p>
            <pre className="overflow-x-auto font-mono text-sm leading-6">
              <div><span className="text-zinc-500">$ </span><span className="text-zinc-200">npm install pulseboard</span></div>
              <div><span className="text-zinc-500">$ </span><span className="text-zinc-200">pulse login</span></div>
              <div><span className="text-zinc-500">$ </span><span className="text-zinc-200">pulse connect </span><span className="text-teal-300">postgres://prod</span></div>
            </pre>
          </div>

          <div className="mt-6">
            <CodePanel />
          </div>

          <h2 className="mt-12 font-serif text-2xl font-bold">Core concepts</h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {[
              { title: "Connections", body: "A connection binds Pulseboard to a source. Sources are read through change-data-capture, never polled." },
              { title: "Branches", body: "Branches isolate schema and query changes so you can iterate without touching production." },
              { title: "Streams", body: "A stream is a live subscription. Attach handlers to react to inserts, updates, and deletes." },
              { title: "Alerts", body: "Alerts evaluate threshold and anomaly rules over a stream and notify the channels you choose." },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
                <h3 className="font-semibold text-zinc-100">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{c.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
            <button onClick={() => go("Product")} className="flex items-center gap-2 rounded-lg bg-emerald-500 px-6 py-3 font-medium text-zinc-950 transition hover:bg-emerald-400">
              Start building <ArrowRight className="h-4 w-4" />
            </button>
            <button onClick={() => go("Contact")} className="flex items-center gap-2 rounded-lg border border-zinc-700 px-6 py-3 text-sm transition hover:border-zinc-500 hover:text-zinc-100">
              Get help <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-xs uppercase tracking-widest text-emerald-400">Contact</p>
      <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight md:text-5xl">Talk to the team</h1>
      <p className="mt-4 max-w-xl text-zinc-400">
        Questions about a migration, scaling, or security review? Send us a note and an engineer will get back to you.
      </p>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              placeholder="Name"
              className="h-12 rounded-lg border border-zinc-800 bg-zinc-900/60 px-4 text-sm outline-none transition focus:border-emerald-500"
            />
            <input
              type="email"
              placeholder="Work email"
              className="h-12 rounded-lg border border-zinc-800 bg-zinc-900/60 px-4 text-sm outline-none transition focus:border-emerald-500"
            />
          </div>
          <input
            placeholder="Company"
            className="h-12 rounded-lg border border-zinc-800 bg-zinc-900/60 px-4 text-sm outline-none transition focus:border-emerald-500"
          />
          <textarea
            rows={5}
            placeholder="What are you building?"
            className="rounded-lg border border-zinc-800 bg-zinc-900/60 p-4 text-sm outline-none transition focus:border-emerald-500"
          />
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-emerald-500 px-7 text-sm font-medium text-zinc-950 transition hover:bg-emerald-400">
            <Mail className="h-4 w-4" />
            Send message
          </button>
        </form>

        <div className="space-y-8">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="font-semibold text-zinc-100">Talk to sales</h2>
            <p className="mt-2 text-sm text-zinc-400">
              For pilots, security reviews, and team rollouts.
            </p>
            <p className="mt-4 font-mono text-sm text-emerald-400">sales@pulseboard.example</p>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="font-semibold text-zinc-100">Developer support</h2>
            <p className="mt-2 text-sm text-zinc-400">
              Hit a wall in the docs? Our engineers answer in the community channel.
            </p>
            <p className="mt-4 font-mono text-sm text-emerald-400">support@pulseboard.example</p>
          </div>
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h2 className="font-semibold text-zinc-100">Status &amp; security</h2>
            <p className="mt-2 text-sm text-zinc-400">
              SOC 2 Type II. Live platform status and incident history available on request.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-zinc-800 bg-zinc-900/40 py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-zinc-500">
        {name}
      </span>
    </div>
  );
}

export function PulseboardDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  const go = () => {};

  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Product: <ProductPage go={go} />,
    Docs: <DocsPage go={go} />,
    Contact: <ContactPage />,
  };

  return (
    <div className="min-h-screen bg-zinc-950 font-sans text-zinc-100 antialiased">
      {/* Nav (visual only) */}
      <nav className="sticky top-0 z-40 border-b border-zinc-800/60 bg-zinc-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="font-mono text-lg font-bold tracking-tight text-emerald-400">
            Pulseboard
          </span>
          <div className="hidden gap-8 text-sm text-zinc-400 md:flex">
            {pages.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
          <span className="flex items-center gap-1.5 rounded-lg bg-emerald-500 px-4 py-2 text-sm font-medium text-zinc-950">
            Get started <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </nav>

      {/* single page when requested, otherwise all pages stacked */}
      {page && pageEls[page] ? (
        pageEls[page]
      ) : (
        <>
          {pageEls.Home}
          <PageDivider name="Product" />
          {pageEls.Product}
          <PageDivider name="Docs" />
          {pageEls.Docs}
          <PageDivider name="Contact" />
          {pageEls.Contact}
        </>
      )}

      {/* Footer */}
      <footer className="border-t border-zinc-800/60 py-14">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-4">
          <div>
            <div className="font-mono text-lg font-bold text-emerald-400">Pulseboard</div>
            <p className="mt-3 text-sm text-zinc-500">
              The developer platform for real-time data.
            </p>
          </div>
          {[
            ["Product", ["Overview", "Realtime sync", "Integrations", "Security"]],
            ["Developers", ["Documentation", "Quickstart", "CLI reference", "Webhooks"]],
            ["Company", ["Contact", "Status", "Support", "Privacy"]],
          ].map(([title, links]) => (
            <div key={title as string}>
              <div className="text-sm font-medium text-zinc-200">{title}</div>
              <ul className="mt-4 space-y-2 text-sm text-zinc-500">
                {(links as string[]).map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-6xl px-6 text-xs text-zinc-600">
          &copy; 2026 Pulseboard, Inc. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
