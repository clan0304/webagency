"use client";

import type { ReactNode } from "react";
import {
  ArrowRight,
  CircleDollarSign,
  Globe,
  Layers,
  Lock,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Wallet,
  Zap,
} from "lucide-react";

// ── Ledger · Web3 protocol demo ─────────────────────────────────────────────
// Dark neon site shown as a static design showcase: all of its pages (Home /
// Product / Docs / Community) are stacked vertically — the nav, CTAs, and footer
// are visual only (no interactivity), so the focus stays on the design. Black
// base, fuchsia/purple accents, glassmorphism cards. No fabricated metrics,
// holder counts, or partner logos.

type Page = "Home" | "Product" | "Docs" | "Community";
const pages: Page[] = ["Home", "Product", "Docs", "Community"];

const tickers = [
  "Lending",
  "Staking",
  "Governance",
  "Bridge",
  "Vaults",
  "Self-custody",
  "On-chain",
  "Open-source",
];

const features = [
  { icon: Wallet, title: "Self-Custody", body: "Your keys, your coins. Non-custodial by design — no one touches your assets but you." },
  { icon: Zap, title: "Low Fees", body: "Sub-cent transactions across supported L2s. Gas abstraction built in." },
  { icon: Globe, title: "Multi-Chain", body: "Bridge seamlessly across EVM chains without ever leaving the protocol." },
  { icon: ShieldCheck, title: "Audited Security", body: "Independently audited contracts with a live bug bounty for whitehats." },
  { icon: TrendingUp, title: "Staking Rewards", body: "Earn protocol yield by staking LDG in single-asset, on-chain vaults." },
  { icon: Layers, title: "On-Chain Governance", body: "Every LDG holder votes on proposals. No multisig, no admin keys." },
];

const steps = [
  { n: "01", title: "Connect Wallet", body: "Link any EVM-compatible wallet. No account or KYC needed — ever." },
  { n: "02", title: "Deposit Assets", body: "Supply USDC, ETH, or LDG into yield-bearing on-chain vaults." },
  { n: "03", title: "Earn & Govern", body: "Receive real-time yield and cast votes on the protocol’s future." },
];

const roadmap = [
  { phase: "Phase 1", label: "Q1 2026", title: "Core Protocol", done: true, body: "Launch lending pools, governance module, and LDG token distribution." },
  { phase: "Phase 2", label: "Q2 2026", title: "Multi-Chain Expansion", done: true, body: "Deploy across L2s. Cross-chain bridge live. zk-proof settlement layer." },
  { phase: "Phase 3", label: "Q3 2026", title: "Permissionless Vaults", done: false, body: "Any project can list a vault. The DAO controls the whitelist by on-chain vote." },
  { phase: "Phase 4", label: "Q4 2026", title: "Ledger v2", done: false, body: "Intent-based execution, account abstraction, and mobile SDK release." },
];

const modules = [
  { icon: Wallet, title: "Lending Pools", body: "Supply and borrow against on-chain collateral with transparent, algorithmic rates." },
  { icon: TrendingUp, title: "Yield Vaults", body: "Single-asset vaults route deposits into the protocol’s strategies for passive yield." },
  { icon: Globe, title: "Cross-Chain Bridge", body: "Move assets between supported chains with zk-verified settlement." },
  { icon: Layers, title: "Governance Module", body: "Propose, vote, and execute changes entirely on-chain — no privileged keys." },
];

const tokenUtility = [
  { title: "Govern", body: "Stake LDG to vote on every protocol proposal — fees, vaults, upgrades and treasury." },
  { title: "Earn", body: "Single-asset staking distributes protocol revenue back to LDG stakers." },
  { title: "Secure", body: "Staked LDG backs the protocol and aligns long-term participants with its health." },
];

const docSections = [
  {
    group: "Getting Started",
    links: ["Introduction", "Connect a wallet", "Your first deposit", "Supported chains"],
  },
  {
    group: "Protocol",
    links: ["Lending pools", "Yield vaults", "Cross-chain bridge", "Risk parameters"],
  },
  {
    group: "Governance",
    links: ["Proposal lifecycle", "Voting & delegation", "Treasury", "LDG tokenomics"],
  },
  {
    group: "Build",
    links: ["SDK quickstart", "Smart contract reference", "Subgraph & data", "Audits & security"],
  },
];

const snippet = `import { Ledger } from "@ledger/sdk";

const ledger = new Ledger({ chain: "base" });

// Supply assets into a yield vault
const tx = await ledger.vault("USDC").deposit({
  amount: "1000",
  account: signer.address,
});

await tx.wait();`;

const channels = [
  { title: "Discord", body: "Chat with builders, get support, and follow protocol updates in real time." },
  { title: "Governance Forum", body: "Draft proposals, debate parameters, and shape the protocol roadmap." },
  { title: "GitHub", body: "Read the contracts, open issues, and contribute to the open-source codebase." },
  { title: "X / Twitter", body: "Release notes, governance results, and ecosystem announcements." },
];

const contribute = [
  { title: "Build on Ledger", body: "Integrate the SDK, list a vault, or compose with the protocol’s open contracts." },
  { title: "Govern the protocol", body: "Stake LDG, delegate your vote, and help steer treasury and upgrades." },
  { title: "Secure the network", body: "Audit the code, report vulnerabilities, and earn from the live bug bounty." },
];

function Hero({ go }: { go: (p: Page) => void }) {
  return (
    <header className="relative overflow-hidden">
      {/* neon glow */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[700px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(217,70,239,0.28),transparent_65%)]" />
      <div className="mx-auto max-w-4xl px-6 pb-24 pt-20 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-1.5 text-sm text-fuchsia-300">
          <Sparkles className="size-3.5" />
          The DeFi primitive for on-chain finance
        </span>
        <h1 className="mt-8 text-balance text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl lg:text-7xl">
          Decentralized{" "}
          <span className="bg-gradient-to-r from-fuchsia-500 to-purple-400 bg-clip-text text-transparent">
            finance
          </span>
          ,{" "}
          <br className="hidden md:block" />
          fully on-chain.
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-zinc-400">
          Ledger is an open protocol for permissionless lending, staking, and governance.
          No intermediaries. No custodians. Just code.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-400 px-7 text-sm font-semibold shadow-[0_0_32px_rgba(217,70,239,0.45)] transition-all hover:shadow-[0_0_48px_rgba(217,70,239,0.6)]">
            Launch app
            <ArrowRight className="size-4" />
          </button>
          <button
            onClick={() => go("Docs")}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 text-sm font-medium backdrop-blur transition-colors hover:bg-white/10"
          >
            Read the docs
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

      {/* ── TICKER MARQUEE ── */}
      <section className="border-y border-white/5 bg-white/[0.02] py-4">
        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee gap-14 pr-14">
            {[...tickers, ...tickers].map((t, i) => (
              <span key={i} className="flex items-center gap-14 font-mono text-sm text-fuchsia-400/80">
                {t}
                <span className="text-fuchsia-500/30">·</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES BENTO ── */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
            Built for the{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 to-purple-300 bg-clip-text text-transparent">
              next generation
            </span>{" "}
            of DeFi
          </h2>
          <p className="mt-4 text-zinc-400">
            Every component of Ledger is modular, open-source, and governed by its community.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all hover:border-fuchsia-500/30 hover:bg-fuchsia-500/5 hover:shadow-[0_0_32px_rgba(217,70,239,0.12)]"
            >
              <div className="mb-4 grid size-10 place-items-center rounded-xl border border-fuchsia-500/30 bg-fuchsia-500/10">
                <f.icon className="size-5 text-fuchsia-400" />
              </div>
              <h3 className="font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{f.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <button
            onClick={() => go("Product")}
            className="inline-flex items-center gap-2 text-sm text-fuchsia-300 transition-colors hover:text-fuchsia-200"
          >
            Explore the protocol
            <ArrowRight className="size-4" />
          </button>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="border-y border-white/5 bg-white/[0.015] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
            How it works
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="relative rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur">
                <div className="font-mono text-4xl font-bold text-fuchsia-500/40">{s.n}</div>
                <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOME CTA ── */}
      <section className="px-6 py-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-fuchsia-500/20 bg-white/5 px-6 py-16 text-center backdrop-blur-xl">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(217,70,239,0.35),transparent_60%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(168,85,247,0.2),transparent_60%)]" />
          <div className="relative">
            <Lock className="mx-auto mb-5 size-8 text-fuchsia-400" />
            <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
              Open finance, governed by everyone
            </h2>
            <p className="mx-auto mt-4 max-w-md text-zinc-300">
              Ledger is built in the open. Read the docs, run the contracts, and help
              shape the protocol&apos;s direction.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                onClick={() => go("Docs")}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-400 px-8 text-sm font-semibold shadow-[0_0_32px_rgba(217,70,239,0.5)] transition-all hover:shadow-[0_0_48px_rgba(217,70,239,0.7)]"
              >
                Read the docs
                <ArrowRight className="size-4" />
              </button>
              <button
                onClick={() => go("Community")}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 text-sm font-medium backdrop-blur transition-colors hover:bg-white/10"
              >
                Join the community
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ProductPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-1.5 text-sm text-fuchsia-300">
          <Layers className="size-3.5" />
          The protocol
        </span>
        <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          One protocol,{" "}
          <span className="bg-gradient-to-r from-fuchsia-500 to-purple-400 bg-clip-text text-transparent">
            composable
          </span>{" "}
          modules
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-zinc-400">
          Ledger is a set of open smart contracts for lending, yield, bridging, and
          governance — each usable on its own or composed together.
        </p>
      </section>

      {/* modules */}
      <section className="mx-auto max-w-6xl px-6 pb-8">
        <div className="grid gap-4 sm:grid-cols-2">
          {modules.map((m) => (
            <div
              key={m.title}
              className="group rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all hover:border-fuchsia-500/30 hover:bg-fuchsia-500/5"
            >
              <div className="mb-4 grid size-10 place-items-center rounded-xl border border-fuchsia-500/30 bg-fuchsia-500/10">
                <m.icon className="size-5 text-fuchsia-400" />
              </div>
              <h3 className="text-lg font-semibold">{m.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{m.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LDG token utility */}
      <section className="border-y border-white/5 bg-white/[0.015] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
              The{" "}
              <span className="bg-gradient-to-r from-fuchsia-400 to-purple-300 bg-clip-text text-transparent">
                LDG
              </span>{" "}
              token
            </h2>
            <p className="mt-4 text-zinc-400">
              LDG aligns the people who use, build, and secure the protocol. It is
              purely a governance and utility asset — no central issuer.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {tokenUtility.map((t) => (
              <div key={t.title} className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur">
                <div className="grid size-10 place-items-center rounded-xl border border-fuchsia-500/30 bg-fuchsia-500/10">
                  <CircleDollarSign className="size-5 text-fuchsia-400" />
                </div>
                <h3 className="mt-4 text-lg font-semibold">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{t.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ROADMAP ── */}
      <section className="mx-auto max-w-4xl px-6 py-24">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          Roadmap
        </h2>
        <div className="relative mt-12">
          {/* vertical line */}
          <div className="absolute left-[18px] top-0 h-full w-px bg-gradient-to-b from-fuchsia-500 via-purple-400 to-transparent md:left-1/2" />
          <div className="space-y-10">
            {roadmap.map((r, i) => (
              <div
                key={r.phase}
                className={`relative flex gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* dot */}
                <div className="relative z-10 flex shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2">
                  <span
                    className={`size-9 rounded-full border-2 flex items-center justify-center text-xs font-bold ${
                      r.done
                        ? "border-fuchsia-500 bg-fuchsia-500 shadow-[0_0_12px_rgba(217,70,239,0.6)]"
                        : "border-white/20 bg-black text-zinc-500"
                    }`}
                  >
                    {r.done ? "✓" : "·"}
                  </span>
                </div>
                {/* card */}
                <div className={`ml-4 md:ml-0 md:w-[44%] ${i % 2 === 0 ? "md:pr-10 md:text-right" : "md:pl-10 md:ml-auto"}`}>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                    <div className={`flex items-center gap-2 ${i % 2 === 0 ? "md:justify-end" : "md:justify-start"}`}>
                      <span className="font-mono text-xs text-fuchsia-400">{r.label}</span>
                      <span className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-zinc-400">{r.phase}</span>
                    </div>
                    <h3 className="mt-2 font-semibold">{r.title}</h3>
                    <p className="mt-1 text-sm text-zinc-400">{r.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 text-center">
          <button
            onClick={() => go("Docs")}
            className="inline-flex items-center gap-2 text-sm text-fuchsia-300 transition-colors hover:text-fuchsia-200"
          >
            Dig into the docs
            <ArrowRight className="size-4" />
          </button>
        </div>
      </section>
    </>
  );
}

function DocsPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-1.5 text-sm text-fuchsia-300">
        <Lock className="size-3.5" />
        Developer docs
      </span>
      <h1 className="mt-6 text-balance text-4xl font-bold tracking-tight md:text-6xl">
        Build on Ledger
      </h1>
      <p className="mt-5 max-w-xl text-zinc-400">
        Everything you need to integrate the protocol — guides, contract references,
        and an open-source SDK. No keys, no gatekeepers.
      </p>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.2fr]">
        {/* doc index */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
          {docSections.map((d) => (
            <div key={d.group} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <h3 className="font-semibold text-fuchsia-300">{d.group}</h3>
              <ul className="mt-4 space-y-2 text-sm text-zinc-400">
                {d.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="inline-flex items-center gap-2 transition-colors hover:text-fuchsia-300">
                      <span className="text-fuchsia-500/50">›</span>
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* code sample */}
        <div>
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/60 backdrop-blur">
            <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
              <span className="size-3 rounded-full bg-fuchsia-500/70" />
              <span className="size-3 rounded-full bg-purple-400/70" />
              <span className="size-3 rounded-full bg-white/20" />
              <span className="ml-2 font-mono text-xs text-zinc-500">deposit.ts</span>
            </div>
            <pre className="overflow-x-auto p-5 font-mono text-sm leading-relaxed text-zinc-300">
              <code>{snippet}</code>
            </pre>
          </div>
          <div className="mt-6 rounded-2xl border border-fuchsia-500/20 bg-fuchsia-500/5 p-6 backdrop-blur">
            <h3 className="font-semibold">Quickstart</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Install the SDK, point it at a chain, and call any module directly. The
              same contracts power the live app — there are no hidden endpoints.
            </p>
            <div className="mt-4 font-mono text-sm text-fuchsia-300">
              npm install @ledger/sdk
            </div>
          </div>
        </div>
      </div>

      {/* security note */}
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {[
          { icon: ShieldCheck, title: "Audited contracts", body: "Reports are published in full and linked from the repo." },
          { icon: Lock, title: "Bug bounty", body: "Responsible disclosure is rewarded — see the security docs." },
          { icon: Globe, title: "Open-source", body: "Every contract and the SDK are public on GitHub." },
        ].map((c) => (
          <div key={c.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <c.icon className="size-5 text-fuchsia-400" />
            <h3 className="mt-3 font-semibold">{c.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{c.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CommunityPage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 py-16 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-500/30 bg-fuchsia-500/10 px-4 py-1.5 text-sm text-fuchsia-300">
          <Sparkles className="size-3.5" />
          Community
        </span>
        <h1 className="mt-6 text-balance text-4xl font-bold leading-[1.05] tracking-tight md:text-6xl">
          Governed by{" "}
          <span className="bg-gradient-to-r from-fuchsia-500 to-purple-400 bg-clip-text text-transparent">
            everyone
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-zinc-400">
          Ledger has no company behind it — just builders, stakers, and voters
          coordinating in the open. Here is where it happens.
        </p>
      </section>

      {/* channels */}
      <section className="mx-auto max-w-5xl px-6 pb-8">
        <div className="grid gap-4 sm:grid-cols-2">
          {channels.map((c) => (
            <a
              key={c.title}
              href="#"
              className="group rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all hover:border-fuchsia-500/30 hover:bg-fuchsia-500/5"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <ArrowRight className="size-4 text-fuchsia-400 transition-transform group-hover:translate-x-1" />
              </div>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{c.body}</p>
            </a>
          ))}
        </div>
      </section>

      {/* ways to contribute */}
      <section className="border-y border-white/5 bg-white/[0.015] py-24">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
            Ways to take part
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {contribute.map((c) => (
              <div key={c.title} className="rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur">
                <h3 className="text-lg font-semibold text-fuchsia-300">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMUNITY CTA ── */}
      <section className="px-6 py-24">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-fuchsia-500/20 bg-white/5 px-6 py-16 text-center backdrop-blur-xl">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_100%,rgba(217,70,239,0.35),transparent_60%)]" />
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(168,85,247,0.2),transparent_60%)]" />
          <div className="relative">
            <Lock className="mx-auto mb-5 size-8 text-fuchsia-400" />
            <h2 className="text-balance text-3xl font-bold tracking-tight md:text-4xl">
              Join the Ledger community
            </h2>
            <p className="mx-auto mt-4 max-w-md text-zinc-300">
              Builders, stakers, and governance participants shaping the future of
              on-chain finance together.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-zinc-400">
              <a className="hover:text-fuchsia-300" href="#">Join Discord</a>
              <a className="hover:text-fuchsia-300" href="#">Governance forum</a>
              <a className="hover:text-fuchsia-300" href="#">GitHub</a>
              <a className="hover:text-fuchsia-300" href="#">X / Twitter</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-white/10 bg-white/[0.02] py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-fuchsia-400/70">
        {name}
      </span>
    </div>
  );
}

export function LedgerDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav, CTAs and footer are visual only (no page switching).
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Product: <ProductPage go={go} />,
    Docs: <DocsPage />,
    Community: <CommunityPage />,
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans antialiased">
      {/* ── NAV (visual only) ── */}
      <nav className="sticky top-0 z-50 border-b border-white/5 bg-black/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="flex items-center gap-2 text-lg font-semibold tracking-tight">
            <span className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-400">
              <CircleDollarSign className="size-4 text-white" />
            </span>
            <span className="bg-gradient-to-r from-fuchsia-400 to-purple-300 bg-clip-text text-transparent">
              Ledger
            </span>
          </span>
          <div className="hidden items-center gap-8 text-sm md:flex">
            {pages.map((p) => (
              <span key={p} className="text-zinc-400">
                {p}
              </span>
            ))}
          </div>
          <span className="hidden rounded-full border border-fuchsia-500/50 bg-fuchsia-500/10 px-5 py-2 text-sm font-medium text-fuchsia-300 shadow-[0_0_16px_rgba(217,70,239,0.25)] md:inline-flex">
            Launch app
          </span>
        </div>
      </nav>

      {/* a single page, or all pages stacked */}
      {page && pageEls[page] ? (
        pageEls[page]
      ) : (
        <>
          {pageEls.Home}
          <PageDivider name="Product" />
          {pageEls.Product}
          <PageDivider name="Docs" />
          {pageEls.Docs}
          <PageDivider name="Community" />
          {pageEls.Community}
        </>
      )}

      {/* ── FOOTER (visual only) ── */}
      <footer className="border-t border-white/10 py-12">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-medium text-zinc-300">
              <CircleDollarSign className="size-4 text-fuchsia-400" />
              Ledger Protocol
            </div>
            <p className="mt-3 text-sm text-zinc-500">
              An open protocol for permissionless, on-chain finance.
            </p>
          </div>
          {([
            ["Protocol", ["Overview", "LDG token", "Roadmap", "Modules"]],
            ["Developers", ["Docs", "SDK", "Contracts", "Audits"]],
            ["Community", ["Discord", "Forum", "GitHub", "X / Twitter"]],
          ] as [string, string[]][]).map(([title, links]) => (
            <div key={title}>
              <div className="text-sm font-medium text-zinc-300">{title}</div>
              <ul className="mt-4 space-y-2 text-sm text-zinc-500">
                {links.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-6xl px-6 text-xs text-zinc-500">
          © 2026 Ledger Foundation
        </p>
      </footer>
    </div>
  );
}
