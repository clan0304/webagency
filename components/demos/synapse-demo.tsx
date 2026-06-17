"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Bot,
  ChevronDown,
  Plug,
  ShieldCheck,
  Sparkles,
  Workflow,
  Zap,
} from "lucide-react";

// ── Synapse · AI SaaS demo ───────────────────────────────────────────────
// Dark AI workspace shown as a static design showcase: all of its pages (Home /
// Features / Docs / Contact) are stacked vertically — the nav and CTAs are visual
// only (no page switching), so the focus stays on the design. Keeps synapse's
// identity — violet/fuchsia glow, bento feature grid, serif/sans mix.

type Page = "Home" | "Features" | "Docs" | "Contact";
const pages: Page[] = ["Home", "Features", "Docs", "Contact"];

const features = [
  { icon: Plug, title: "40+ connectors", body: "Slack, Notion, HubSpot, Postgres and more — live in minutes." },
  { icon: Zap, title: "Realtime", body: "Streamed responses with sub-second latency at any scale." },
  { icon: ShieldCheck, title: "SOC 2 secure", body: "Encryption, SSO, and audit logs out of the box." },
  { icon: Workflow, title: "Visual builder", body: "Compose multi-step flows without writing code." },
];

const capabilities = [
  {
    icon: Bot,
    title: "Autonomous agents",
    body: "Give an agent a goal and the tools to reach it. It plans, executes, and reports back — looping in a human only when it matters.",
  },
  {
    icon: Workflow,
    title: "Composable workflows",
    body: "Chain prompts, tools, and approvals into reusable flows. Branch on results, retry on failure, and pause for a human.",
  },
  {
    icon: Plug,
    title: "Native connectors",
    body: "Pull live context from the tools your team already uses, and write results back where they belong — no glue code.",
  },
  {
    icon: ShieldCheck,
    title: "Built for trust",
    body: "Your data stays in your workspace, encrypted at rest and in transit, and is never used to train shared models.",
  },
];

const docSections = [
  {
    title: "Getting started",
    items: ["Quickstart", "Core concepts", "Your first agent", "Connecting a workspace"],
  },
  {
    title: "Building agents",
    items: ["Goals & tools", "Memory", "Human-in-the-loop", "Streaming responses"],
  },
  {
    title: "Connectors",
    items: ["Slack", "Notion", "Postgres", "Build your own"],
  },
  {
    title: "Platform",
    items: ["REST API", "Webhooks", "Roles & permissions", "Audit logs"],
  },
];

const faqs = [
  {
    q: "How does Synapse connect to my data?",
    a: "Synapse ships with 40+ native connectors and a REST API. Most teams are pulling live data within an afternoon — no engineering sprint required.",
  },
  {
    q: "Is my data used to train models?",
    a: "Never. Your data stays in your workspace, is encrypted at rest and in transit, and is never used to train shared models.",
  },
  {
    q: "Can I invite my whole team?",
    a: "Yes. Workspaces support unlimited seats with granular role-based permissions and shared agent libraries.",
  },
  {
    q: "How do agents stay in their lane?",
    a: "Every agent runs against the tools and scopes you grant it, and can pause for human approval at any step you choose.",
  },
];

function Hero({ go }: { go: (p: Page) => void }) {
  return (
    <header className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[600px] bg-[radial-gradient(ellipse_at_top,rgba(168,85,247,0.35),transparent_60%)]" />
      <div className="mx-auto max-w-3xl px-6 pb-24 pt-16 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-zinc-300">
          <span className="rounded-full bg-violet-500/20 px-2 py-0.5 text-xs text-violet-300">
            New
          </span>
          Agentic workflows are here
        </span>
        <h1 className="mt-7 text-balance font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl">
          The AI workspace that
          <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            {" "}runs your busywork
          </span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-zinc-400">
          Connect your tools, describe the outcome, and let Synapse agents
          handle the rest — research, drafts, and decisions at machine speed.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            onClick={() => go("Features")}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-6 text-sm font-medium"
          >
            Get early access
            <ArrowRight className="size-4" />
          </button>
          <button
            onClick={() => go("Docs")}
            className="inline-flex h-11 items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 text-sm text-zinc-300 transition-colors hover:border-violet-400 hover:text-white"
          >
            Read the docs
          </button>
        </div>
      </div>
    </header>
  );
}

function BentoGrid({ go }: { go: (p: Page) => void }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="text-balance font-serif text-3xl tracking-tight md:text-4xl">
          One workspace, every AI capability
        </h2>
        <p className="mt-4 text-zinc-400">
          Composable building blocks that snap together into the workflow your
          team actually needs.
        </p>
      </div>

      <div className="mt-12 grid auto-rows-[180px] grid-cols-1 gap-4 md:grid-cols-3">
        {/* big tile */}
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/15 to-transparent p-6 md:col-span-2 md:row-span-2">
          <div className="absolute -right-8 -top-8 size-40 rounded-full bg-violet-500/20 blur-3xl" />
          <Bot className="size-6 text-violet-300" />
          <h3 className="mt-4 font-serif text-xl">Autonomous agents</h3>
          <p className="mt-2 max-w-sm text-sm text-zinc-400">
            Give an agent a goal and the tools to reach it. It plans, executes,
            and reports back — looping in a human only when it matters.
          </p>
          <div className="mt-6 space-y-2">
            {["Researching competitors…", "Drafting summary…", "Awaiting approval"].map(
              (line, i) => (
                <div
                  key={line}
                  className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-300"
                >
                  <span
                    className={`size-1.5 rounded-full ${i < 2 ? "bg-emerald-400" : "bg-amber-400"}`}
                  />
                  {line}
                </div>
              ),
            )}
          </div>
        </div>

        {features.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
          >
            <f.icon className="size-5 text-fuchsia-300" />
            <h3 className="mt-3 font-semibold">{f.title}</h3>
            <p className="mt-1.5 text-sm text-zinc-400">{f.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <button
          onClick={() => go("Features")}
          className="inline-flex items-center gap-1.5 text-sm text-zinc-300 transition-colors hover:text-white"
        >
          Explore all features
          <ArrowRight className="size-4" />
        </button>
      </div>
    </section>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <Hero go={go} />
      <BentoGrid go={go} />

      {/* how it works */}
      <section className="border-y border-white/5 bg-white/[0.02] py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center font-serif text-3xl tracking-tight md:text-4xl">
            From prompt to outcome
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              { step: "01", title: "Connect", body: "Link the tools your team already lives in — securely, in minutes." },
              { step: "02", title: "Describe", body: "Tell an agent the outcome you want in plain language." },
              { step: "03", title: "Ship", body: "Review the work, approve, and let it run on a schedule." },
            ].map((s) => (
              <div key={s.step} className="relative">
                <div className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text font-serif text-4xl text-transparent">
                  {s.step}
                </div>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-zinc-400">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand go={go} />
    </>
  );
}

function FeaturesPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-sm uppercase tracking-[0.2em] text-violet-300/70">Features</p>
        <h1 className="mt-3 text-balance font-serif text-4xl tracking-tight md:text-6xl">
          Everything you need to ship AI workflows
        </h1>
        <p className="mt-4 max-w-xl text-zinc-400">
          The building blocks of an autonomous workspace — agents, connectors,
          and the guardrails to run them with confidence.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {capabilities.map((c) => (
            <div
              key={c.title}
              className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/10 to-transparent p-7"
            >
              <div className="absolute -right-8 -top-8 size-32 rounded-full bg-fuchsia-500/10 blur-3xl" />
              <c.icon className="size-6 text-violet-300" />
              <h3 className="mt-4 font-serif text-xl">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* feature strip */}
      <section className="mx-auto max-w-6xl px-6 pb-8">
        <div className="grid gap-4 md:grid-cols-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
            >
              <f.icon className="size-5 text-fuchsia-300" />
              <h3 className="mt-3 font-semibold">{f.title}</h3>
              <p className="mt-1.5 text-sm text-zinc-400">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* faq */}
      <section className="mx-auto max-w-3xl px-6 py-24">
        <h2 className="text-center font-serif text-3xl tracking-tight md:text-4xl">
          Frequently asked questions
        </h2>
        <Faq />
      </section>

      <CtaBand go={go} />
    </>
  );
}

function Faq() {
  const [openFaq, setOpenFaq] = useState(0);
  return (
    <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
      {faqs.map((faq, i) => (
        <div key={faq.q}>
          <button
            onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
            className="flex w-full items-center justify-between gap-4 py-5 text-left"
          >
            <span className="font-medium">{faq.q}</span>
            <ChevronDown
              className={`size-5 shrink-0 text-zinc-400 transition-transform ${openFaq === i ? "rotate-180" : ""}`}
            />
          </button>
          {openFaq === i && (
            <p className="-mt-1 pb-5 text-sm leading-relaxed text-zinc-400">
              {faq.a}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

function DocsPage({ go }: { go: (p: Page) => void }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm uppercase tracking-[0.2em] text-violet-300/70">Docs</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight md:text-6xl">
        Build your first agent
      </h1>
      <p className="mt-4 max-w-xl text-zinc-400">
        A guided path from a blank workspace to a running, autonomous flow.
        Skim the concepts, then ship.
      </p>

      <div className="mt-12 grid gap-10 md:grid-cols-[220px_1fr]">
        {/* sidebar */}
        <aside className="space-y-7">
          {docSections.map((sec) => (
            <div key={sec.title}>
              <div className="text-sm font-semibold text-zinc-200">{sec.title}</div>
              <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                {sec.items.map((item) => (
                  <li key={item}>
                    <button className="text-left transition-colors hover:text-violet-300">
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>

        {/* content */}
        <div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-7">
            <span className="rounded-full bg-violet-500/20 px-2.5 py-0.5 text-xs text-violet-300">
              Quickstart
            </span>
            <h2 className="mt-4 font-serif text-2xl">Connect a workspace</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Install the connector for the tool you want to automate, grant the
              scopes you&apos;re comfortable with, and Synapse pulls live context
              into your agents.
            </p>
            <pre className="mt-5 overflow-x-auto rounded-xl border border-white/10 bg-black/40 p-4 font-mono text-sm text-zinc-300">
{`import { Synapse } from "@synapse/sdk";

const synapse = new Synapse({ apiKey: process.env.SYNAPSE_KEY });

const agent = await synapse.agents.create({
  goal: "Summarize new support tickets each morning",
  tools: ["slack", "postgres"],
});`}
            </pre>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {[
              { title: "Goals & tools", body: "Define what an agent should achieve and what it can touch." },
              { title: "Human-in-the-loop", body: "Insert approval steps so a person signs off before anything ships." },
              { title: "Streaming", body: "Stream tokens and tool calls to your UI as the agent works." },
              { title: "Webhooks", body: "Trigger flows from anything and post results back automatically." },
            ].map((d) => (
              <div
                key={d.title}
                className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
              >
                <Sparkles className="size-5 text-fuchsia-300" />
                <h3 className="mt-3 font-semibold">{d.title}</h3>
                <p className="mt-1.5 text-sm text-zinc-400">{d.body}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/10 to-transparent p-6">
            <p className="text-sm text-zinc-300">
              Prefer to talk it through with our team first?
            </p>
            <button
              onClick={() => go("Contact")}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-zinc-200 transition-colors hover:border-violet-400 hover:text-white"
            >
              Contact us
              <ArrowRight className="size-4" />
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
      <p className="text-sm uppercase tracking-[0.2em] text-violet-300/70">Contact</p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight md:text-6xl">
        Get early access
      </h1>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-3 sm:grid-cols-2">
            <input
              placeholder="Name"
              className="h-12 rounded-lg border border-white/15 bg-white/5 px-4 text-sm outline-none placeholder:text-zinc-500 focus:border-violet-400"
            />
            <input
              type="email"
              placeholder="Work email"
              className="h-12 rounded-lg border border-white/15 bg-white/5 px-4 text-sm outline-none placeholder:text-zinc-500 focus:border-violet-400"
            />
          </div>
          <input
            placeholder="Company"
            className="h-12 rounded-lg border border-white/15 bg-white/5 px-4 text-sm outline-none placeholder:text-zinc-500 focus:border-violet-400"
          />
          <textarea
            rows={5}
            placeholder="What would you automate first?"
            className="rounded-lg border border-white/15 bg-white/5 p-4 text-sm outline-none placeholder:text-zinc-500 focus:border-violet-400"
          />
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 px-7 text-sm font-medium">
            Get early access
            <ArrowRight className="size-4" />
          </button>
        </form>

        <div>
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/15 to-transparent p-7">
            <div className="absolute -right-10 -top-10 size-40 rounded-full bg-violet-500/20 blur-3xl" />
            <Sparkles className="size-6 text-violet-300" />
            <h2 className="mt-4 font-serif text-2xl">Talk to the team</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              Tell us about the workflows eating your team&apos;s time and
              we&apos;ll show you how Synapse agents would handle them.
            </p>
          </div>

          <div className="mt-6 grid gap-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <div className="text-sm font-medium">General</div>
              <div className="mt-1 text-sm text-zinc-400">hello@synapse.example</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <div className="text-sm font-medium">Developers</div>
              <div className="mt-1 text-sm text-zinc-400">developers@synapse.example</div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
              <div className="text-sm font-medium">Security</div>
              <div className="mt-1 text-sm text-zinc-400">security@synapse.example</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CtaBand({ go }: { go: (p: Page) => void }) {
  return (
    <section className="px-6 pb-24 pt-4">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-violet-600/20 to-fuchsia-600/10 px-6 py-16 text-center">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(168,85,247,0.4),transparent_60%)]" />
        <div className="relative">
          <h2 className="text-balance font-serif text-3xl tracking-tight md:text-4xl">
            Put your busywork on autopilot
          </h2>
          <p className="mx-auto mt-4 max-w-md text-zinc-300">
            Describe the outcome you want — Synapse agents handle the rest.
          </p>
          <button
            onClick={() => go("Contact")}
            className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 font-medium text-black"
          >
            Get started
            <ArrowRight className="size-4" />
          </button>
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

export function SynapseDemo({ page }: { page?: string } = {}) {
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
            <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500">
              <Sparkles className="size-4" />
            </span>
            Synapse
          </span>
          <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
            {pages.map((p) => (
              <span key={p}>{p}</span>
            ))}
          </div>
          <span className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-black">
            Get started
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
              <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-violet-500 to-fuchsia-500">
                <Sparkles className="size-4" />
              </span>
              Synapse
            </div>
            <p className="mt-3 text-sm text-zinc-500">
              The AI workspace that runs your busywork.
            </p>
          </div>
          {[
            ["Product", ["Features", "Agents", "Connectors", "Docs"]],
            ["Developers", ["Quickstart", "REST API", "Webhooks", "Docs"]],
            ["Company", ["Early access", "Contact", "Security", "Status"]],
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
          © 2026 Synapse, Inc. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
