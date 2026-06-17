"use client";

import type { ReactNode } from "react";
import {
  TrendingUp,
  ShieldCheck,
  BarChart3,
  LineChart,
  Users,
  ArrowRight,
  Check,
  Target,
  Building2,
  Mail,
  Phone,
  ChevronRight,
} from "lucide-react";

// ── Meridian · Corporate advisory demo ───────────────────────────────────
// Polished consulting / financial advisory site. All of its pages (Home /
// Services / About / Contact) are stacked vertically as a static design
// showcase — the nav and CTAs are visual only (no interactivity), so the focus
// stays on the design. No fake customer logos, fabricated stat bands, or named
// testimonials — trust is built through clear positioning, process, and credentials.

type Page = "Home" | "Services" | "About" | "Contact";
const pages: Page[] = ["Home", "Services", "About", "Contact"];

const services = [
  {
    icon: Target,
    title: "Corporate Strategy",
    desc: "Market entry, competitive positioning, and long-range planning frameworks tailored to your goals.",
  },
  {
    icon: LineChart,
    title: "Financial Advisory",
    desc: "Capital structure optimization, M&A support, and valuation for informed decision-making.",
  },
  {
    icon: ShieldCheck,
    title: "Risk & Compliance",
    desc: "Enterprise risk frameworks and regulatory alignment to protect and future-proof your business.",
  },
  {
    icon: BarChart3,
    title: "Performance Analytics",
    desc: "Data-driven insight layers to track KPIs, model scenarios, and measure strategic outcomes.",
  },
];

const approach = [
  {
    step: "01",
    title: "Diagnose",
    desc: "We conduct a rigorous assessment of your organization's financial health, market position, and strategic opportunities.",
  },
  {
    step: "02",
    title: "Design",
    desc: "Our teams co-develop a bespoke roadmap with clear milestones, capital allocation strategies, and risk mitigants.",
  },
  {
    step: "03",
    title: "Deploy",
    desc: "Hands-on execution support ensures strategies translate into measurable performance improvements, on time.",
  },
];

const engagements = [
  {
    icon: Building2,
    title: "Capital structure review",
    desc: "A board-ready analysis of financing options, refinancing windows, and balance-sheet resilience.",
  },
  {
    icon: TrendingUp,
    title: "Growth strategy",
    desc: "Where to play and how to win — prioritized markets, segments, and the economics behind each.",
  },
  {
    icon: ShieldCheck,
    title: "Transaction support",
    desc: "Diligence, valuation, and integration planning that keeps deals grounded in fundamentals.",
  },
];

const principles = [
  {
    title: "Independent by design",
    body: "We hold no products to sell and no hidden incentives. Our only stake is the quality of your decision.",
  },
  {
    title: "Senior attention",
    body: "The advisors who win the work are the advisors who do it. No hand-offs to a junior bench.",
  },
  {
    title: "Evidence over opinion",
    body: "Every recommendation traces back to the numbers, the market, and a clear line of reasoning.",
  },
];

const offices = [
  { city: "New York", line: "200 Park Avenue, Midtown", hours: "Mon–Fri · 9–6 ET" },
  { city: "London", line: "1 Finsbury Avenue, EC2", hours: "Mon–Fri · 9–6 GMT" },
  { city: "Singapore", line: "8 Marina Boulevard", hours: "Mon–Fri · 9–6 SGT" },
];

function Hero({ go }: { go: (p: Page) => void }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
      <div>
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full mb-6">
          <TrendingUp size={13} /> Strategic Financial Advisory
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight text-neutral-900 mb-5">
          Clarity That Drives{" "}
          <span className="bg-gradient-to-r from-blue-600 to-cyan-400 bg-clip-text text-transparent">
            Exceptional Growth
          </span>
        </h1>
        <p className="text-neutral-500 text-lg leading-relaxed mb-8">
          Meridian partners with leading organizations to unlock strategic
          advantage — combining rigorous financial analysis with decades of
          advisory expertise.
        </p>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => go("Contact")}
            className="bg-gradient-to-r from-blue-600 to-cyan-400 text-white font-semibold px-6 py-3 rounded-full flex items-center gap-2 hover:opacity-90 transition-opacity"
          >
            Book a Consultation <ArrowRight size={16} />
          </button>
          <button
            onClick={() => go("Services")}
            className="border border-neutral-200 text-neutral-700 font-semibold px-6 py-3 rounded-full hover:bg-neutral-50 transition-colors"
          >
            Explore Services
          </button>
        </div>
      </div>

      {/* PERFORMANCE CARD MOCKUP */}
      <div className="relative flex justify-center">
        <div className="bg-neutral-900 rounded-2xl p-6 w-full max-w-xs sm:max-w-sm shadow-2xl">
          <div className="flex items-center justify-between mb-4">
            <span className="text-neutral-400 text-xs font-medium uppercase tracking-widest">
              Scenario Model
            </span>
            <span className="text-cyan-300 text-xs font-bold bg-cyan-400/10 px-2 py-0.5 rounded-full">
              Illustrative
            </span>
          </div>
          <div className="text-white text-3xl font-bold font-mono mb-1">3 phases</div>
          <div className="text-neutral-500 text-xs mb-5">Diagnose · Design · Deploy</div>
          {/* Stylized trend line */}
          <div className="relative h-24 mb-5 overflow-hidden rounded-lg bg-blue-950/40">
            <svg viewBox="0 0 280 80" className="w-full h-full" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#2563eb" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.05" />
                </linearGradient>
              </defs>
              <path
                d="M0,65 C20,60 40,55 60,48 C80,40 100,42 120,35 C140,28 160,25 180,18 C200,12 220,14 240,8 C255,4 265,5 280,2 L280,80 L0,80 Z"
                fill="url(#chartGrad)"
              />
              <path
                d="M0,65 C20,60 40,55 60,48 C80,40 100,42 120,35 C140,28 160,25 180,18 C200,12 220,14 240,8 C255,4 265,5 280,2"
                fill="none"
                stroke="#38bdf8"
                strokeWidth="2"
              />
            </svg>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              ["Engagement", "Bespoke"],
              ["Team", "Senior-led"],
            ].map(([label, val]) => (
              <div key={label} className="bg-white/5 rounded-lg px-3 py-2">
                <div className="text-neutral-500 text-xs">{label}</div>
                <div className="text-white font-bold text-sm font-mono">{val}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute -top-6 -right-6 w-40 h-40 bg-cyan-400/10 rounded-full blur-3xl pointer-events-none" />
      </div>
    </section>
  );
}

function ServiceGrid({ go }: { go: (p: Page) => void }) {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {services.map(({ icon: Icon, title, desc }) => (
        <button
          key={title}
          onClick={() => go("Services")}
          className="group text-left border border-neutral-100 rounded-2xl p-6 hover:shadow-md hover:border-blue-100 transition-all"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center mb-4">
            <Icon size={18} className="text-white" />
          </div>
          <h3 className="font-semibold text-neutral-900 mb-2">{title}</h3>
          <p className="text-neutral-500 text-sm leading-relaxed">{desc}</p>
          <div className="mt-4 flex items-center gap-1 text-blue-600 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
            Learn more <ChevronRight size={13} />
          </div>
        </button>
      ))}
    </div>
  );
}

function CtaBanner({ go }: { go: (p: Page) => void }) {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24 text-center">
      <div className="relative bg-gradient-to-br from-blue-600 to-cyan-400 rounded-3xl px-8 py-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.15),_transparent_60%)]" />
        <div className="relative z-10">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Chart Your Next Move?
          </h2>
          <p className="text-white/80 max-w-lg mx-auto mb-8">
            Book a complimentary strategy session. Our advisors will assess your
            priorities and outline a path forward — no obligation.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => go("Contact")}
              className="bg-white text-blue-700 font-bold px-7 py-3 rounded-full hover:bg-blue-50 transition-colors flex items-center gap-2"
            >
              Book a Consultation <ArrowRight size={16} />
            </button>
            <button
              onClick={() => go("Services")}
              className="border border-white/40 text-white font-semibold px-7 py-3 rounded-full hover:bg-white/10 transition-colors"
            >
              Explore Services
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <Hero go={go} />

      {/* SERVICES PREVIEW */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-3">Our Services</h2>
          <p className="text-neutral-500 max-w-xl mx-auto">
            End-to-end advisory across the full strategic and financial lifecycle
            of your organization.
          </p>
        </div>
        <ServiceGrid go={go} />
        <div className="mt-10 text-center">
          <button
            onClick={() => go("Services")}
            className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:gap-3 transition-all"
          >
            See all services <ArrowRight size={15} />
          </button>
        </div>
      </section>

      {/* APPROACH STRIP */}
      <section className="bg-neutral-50 border-y border-neutral-100">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-3">Our Approach</h2>
            <p className="text-neutral-500 max-w-xl mx-auto">
              A disciplined, three-phase process built around your outcomes.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {approach.map(({ step, title, desc }) => (
              <div key={step} className="relative pl-6 border-l-2 border-blue-100">
                <span className="absolute -left-px top-0 w-0.5 h-8 bg-gradient-to-b from-blue-600 to-cyan-400" />
                <div className="font-mono text-xs font-bold text-blue-500 mb-2">{step}</div>
                <h3 className="font-semibold text-lg mb-2">{title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY MERIDIAN */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            An advisory partner, not a vendor.
          </h2>
          <p className="text-neutral-500 leading-relaxed mb-6">
            We work with a small number of organizations at a time, so every
            engagement gets senior attention from start to finish. The result is
            advice you can act on — grounded in evidence and free of conflicts.
          </p>
          <ul className="space-y-3">
            {principles.map((p) => (
              <li key={p.title} className="flex items-start gap-3">
                <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-600">
                  <Check size={13} />
                </span>
                <span className="text-sm text-neutral-700">
                  <span className="font-semibold text-neutral-900">{p.title}.</span>{" "}
                  {p.body}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="relative">
          <div className="rounded-3xl border border-neutral-100 bg-neutral-50 p-8">
            <div className="grid grid-cols-2 gap-6">
              {[
                { icon: Users, label: "Senior-led teams" },
                { icon: ShieldCheck, label: "Fully independent" },
                { icon: Target, label: "Outcome-focused" },
                { icon: BarChart3, label: "Evidence-driven" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="rounded-2xl bg-white p-5 shadow-sm">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center mb-3">
                    <Icon size={16} className="text-white" />
                  </div>
                  <div className="text-sm font-semibold text-neutral-900">{label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        </div>
      </section>

      <CtaBanner go={go} />
    </>
  );
}

function ServicesPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full mb-5">
          Services
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
          Advisory across the full lifecycle
        </h1>
        <p className="text-neutral-500 text-lg max-w-2xl">
          From the first strategic question to hands-on execution, our practices
          combine rigorous analysis with practical, board-ready advice.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-8">
        <ServiceGrid go={go} />
      </section>

      {/* ENGAGEMENT TYPES */}
      <section className="max-w-7xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-3">
            How we engage
          </h2>
          <p className="text-neutral-500 max-w-xl mx-auto">
            Most relationships begin with one of these focused mandates, then
            grow as priorities evolve.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {engagements.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-2xl border border-neutral-100 p-7 hover:shadow-md hover:border-blue-100 transition-all"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                <Icon size={20} className="text-blue-600" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-2">{title}</h3>
              <p className="text-neutral-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-neutral-50 border-y border-neutral-100">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="text-center mb-14">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-3">Our Approach</h2>
            <p className="text-neutral-500 max-w-xl mx-auto">
              A disciplined, three-phase process built around your outcomes.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {approach.map(({ step, title, desc }) => (
              <div key={step} className="relative pl-6 border-l-2 border-blue-100">
                <span className="absolute -left-px top-0 w-0.5 h-8 bg-gradient-to-b from-blue-600 to-cyan-400" />
                <div className="font-mono text-xs font-bold text-blue-500 mb-2">{step}</div>
                <h3 className="font-semibold text-lg mb-2">{title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner go={go} />
    </>
  );
}

function AboutPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="max-w-3xl mx-auto px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full mb-5">
          About
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-bold leading-tight mb-6">
          Strategic clarity for institutions that demand excellence.
        </h1>
        <p className="text-neutral-500 text-lg leading-relaxed">
          Meridian is an independent advisory firm. We help boards and executive
          teams make their highest-stakes decisions with confidence — bringing
          discipline, evidence, and senior judgment to every mandate.
        </p>
      </section>

      <section className="max-w-7xl mx-auto px-6 pb-8">
        <div className="relative aspect-[16/7] overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-cyan-400">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.25),_transparent_60%)]" />
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid gap-8 md:grid-cols-3">
          {principles.map((p) => (
            <div key={p.title} className="border-t-2 border-blue-100 pt-6">
              <h3 className="font-serif text-2xl font-bold mb-3">{p.title}</h3>
              <p className="text-sm leading-relaxed text-neutral-500">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRACTICE AREAS RECAP */}
      <section className="bg-neutral-50 border-y border-neutral-100">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
                Decades of advisory experience.
              </h2>
              <p className="text-neutral-500 leading-relaxed mb-6">
                Our partners have advised organizations through expansions,
                transactions, and turnarounds. That perspective shapes how we
                frame every problem — pragmatic, numbers-first, and built to
                hold up in the boardroom.
              </p>
              <button
                onClick={() => go("Services")}
                className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:gap-3 transition-all"
              >
                Explore our services <ArrowRight size={15} />
              </button>
            </div>
            <ul className="grid sm:grid-cols-2 gap-4">
              {services.map(({ icon: Icon, title }) => (
                <li
                  key={title}
                  className="flex items-center gap-3 rounded-xl bg-white border border-neutral-100 px-4 py-3"
                >
                  <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-400 text-white">
                    <Icon size={16} />
                  </span>
                  <span className="text-sm font-semibold text-neutral-900">{title}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBanner go={go} />
    </>
  );
}

function ContactPage() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full mb-5">
        Contact
      </div>
      <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
        Book a consultation
      </h1>
      <p className="text-neutral-500 text-lg max-w-2xl">
        Tell us a little about your priorities and we&apos;ll arrange an
        introductory call with the right advisor — no obligation.
      </p>

      <div className="mt-12 grid gap-12 md:grid-cols-2">
        <form className="grid gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-4 sm:grid-cols-2">
            <input
              placeholder="Full name"
              className="h-12 rounded-lg border border-neutral-200 bg-white px-4 text-sm outline-none focus:border-blue-600"
            />
            <input
              placeholder="Organization"
              className="h-12 rounded-lg border border-neutral-200 bg-white px-4 text-sm outline-none focus:border-blue-600"
            />
          </div>
          <input
            type="email"
            placeholder="Work email"
            className="h-12 rounded-lg border border-neutral-200 bg-white px-4 text-sm outline-none focus:border-blue-600"
          />
          <textarea
            rows={5}
            placeholder="What would you like to discuss?"
            className="rounded-lg border border-neutral-200 bg-white p-4 text-sm outline-none focus:border-blue-600"
          />
          <button className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-400 px-7 text-sm font-semibold text-white hover:opacity-90 transition-opacity">
            <Mail size={16} />
            Request a consultation
          </button>
        </form>

        <div>
          <h2 className="font-serif text-2xl font-bold mb-1">Speak with us</h2>
          <p className="text-neutral-500 text-sm mb-6">
            Our advisory team responds to all inquiries within one business day.
          </p>
          <div className="grid gap-3 mb-8">
            <div className="flex items-center gap-3 text-sm">
              <span className="grid size-9 place-items-center rounded-lg bg-blue-50 text-blue-600">
                <Mail size={16} />
              </span>
              <span className="text-neutral-700">hello@meridian.example</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="grid size-9 place-items-center rounded-lg bg-blue-50 text-blue-600">
                <Phone size={16} />
              </span>
              <span className="text-neutral-700">+1 (212) 555-0190</span>
            </div>
          </div>

          <h3 className="font-serif text-xl font-bold mb-4">Offices</h3>
          <div className="grid gap-5">
            {offices.map((o) => (
              <div key={o.city} className="border-t border-neutral-200 pt-4">
                <div className="font-semibold text-neutral-900">{o.city}</div>
                <div className="mt-1 text-sm text-neutral-500">{o.line}</div>
                <div className="mt-0.5 text-sm text-neutral-400">{o.hours}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-neutral-100 bg-neutral-50 py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-400">
        {name}
      </span>
    </div>
  );
}

export function MeridianDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Services: <ServicesPage go={go} />,
    About: <AboutPage go={go} />,
    Contact: <ContactPage />,
  };

  return (
    <div className="min-h-screen bg-white text-neutral-900 font-sans antialiased">
      {/* NAV (visual only) */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-neutral-100">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-serif text-xl font-bold tracking-tight text-blue-700">
            Meridian
          </span>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {pages.map((p) => (
              <span key={p} className="text-neutral-600">
                {p}
              </span>
            ))}
          </div>
          <span className="bg-gradient-to-r from-blue-600 to-cyan-400 text-white text-sm font-semibold px-5 py-2 rounded-full">
            Book a Consult
          </span>
        </div>
      </nav>

      {/* a single page, or all pages stacked */}
      {page && pageEls[page] ? (
        pageEls[page]
      ) : (
        <>
          {pageEls.Home}
          <PageDivider name="Services" />
          {pageEls.Services}
          <PageDivider name="About" />
          {pageEls.About}
          <PageDivider name="Contact" />
          {pageEls.Contact}
        </>
      )}

      {/* FOOTER */}
      <footer className="border-t border-neutral-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 py-14 grid sm:grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <span className="font-serif text-lg font-bold text-blue-700 block mb-3">
              Meridian
            </span>
            <p className="text-neutral-500 text-sm leading-relaxed">
              Strategic clarity for institutions that demand excellence.
            </p>
          </div>
          {([
            ["Services", ["Corporate Strategy", "Financial Advisory", "Risk & Compliance", "Analytics"]],
            ["Company", ["About us", "Our approach", "Services", "Contact"]],
            ["Contact", ["Book a consultation", "hello@meridian.example", "New York · London · Singapore"]],
          ] as [string, string[]][]).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="font-semibold text-sm text-neutral-900 mb-3">{heading}</h4>
              <ul className="space-y-2">
                {links.map((l) => (
                  <li key={l} className="text-neutral-500 text-sm">
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-neutral-100 py-5 text-center text-neutral-400 text-xs">
          &copy; 2026 Meridian Advisory Group. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
