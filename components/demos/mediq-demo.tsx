"use client";

import type { ReactNode } from "react";
import {
  Activity,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Heart,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
  Stethoscope,
  Users,
} from "lucide-react";

// ── Mediq · Clinic / Medical Practice demo ──────────────────────────────────
// Calm, trustworthy healthcare site. All of its pages (Home / Services / Doctors /
// Book) are stacked vertically as a static design showcase — the nav and CTAs are
// visual only (no interactivity), so the focus stays on the design. Cyan/blue
// accent, soft rounded cards (no fake metrics, star ratings, or named testimonials).

type Page = "Home" | "Services" | "Doctors" | "Book";
const pages: Page[] = ["Home", "Services", "Doctors", "Book"];

const services = [
  { icon: Stethoscope, label: "General Care", desc: "Comprehensive primary care for the whole family." },
  { icon: Heart, label: "Cardiology", desc: "Expert heart health screening and management." },
  { icon: Users, label: "Pediatrics", desc: "Gentle, attentive care for infants and children." },
  { icon: Plus, label: "Dental", desc: "Preventive and restorative dental services." },
  { icon: Activity, label: "Lab Tests", desc: "On-site diagnostics with same-day results." },
  { icon: Phone, label: "Telehealth", desc: "Consult a doctor from anywhere, any time." },
];

const steps = [
  { icon: Calendar, step: "01", title: "Book online", desc: "Choose your doctor, pick a slot — done in under 2 minutes." },
  { icon: Stethoscope, step: "02", title: "Your visit", desc: "Arrive, be seen on time, and leave with a clear care plan." },
  { icon: Activity, step: "03", title: "Follow-up", desc: "Secure messages, results, and prescriptions in your portal." },
];

const doctors = [
  { tone: "from-cyan-200 to-blue-300", name: "Dr. Sarah Okafor", specialty: "General Practice", bio: "Family medicine with a focus on preventive, whole-person care." },
  { tone: "from-sky-200 to-cyan-300", name: "Dr. James Lim", specialty: "Cardiology", bio: "Heart health screening, management, and long-term follow-up." },
  { tone: "from-blue-200 to-indigo-300", name: "Dr. Priya Mehta", specialty: "Pediatrics", bio: "Gentle, attentive care for infants, children, and teens." },
  { tone: "from-teal-200 to-cyan-300", name: "Dr. Marco Rivas", specialty: "Internal Medicine", bio: "Chronic condition management and adult primary care." },
];

const careValues = [
  { icon: Clock, title: "Seen on time", body: "We protect your schedule, so appointments start at the time they are booked." },
  { icon: ShieldCheck, title: "Board-certified", body: "Every physician is board-certified and committed to evidence-based care." },
  { icon: Heart, title: "Genuinely personal", body: "Doctors who listen first — care plans built around your life, not a template." },
];

function Hero({ go }: { go: (p: Page) => void }) {
  return (
    <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
      {/* left */}
      <div>
        <div className="inline-flex items-center gap-2 rounded-full bg-cyan-50 px-4 py-1.5 text-xs font-medium text-cyan-700">
          <ShieldCheck className="size-3.5" />
          Board-certified physicians
        </div>
        <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.1] tracking-tight text-slate-900 md:text-5xl lg:text-6xl">
          Healthcare that{" "}
          <span className="bg-gradient-to-r from-cyan-500 to-blue-400 bg-clip-text text-transparent">
            puts you first
          </span>
        </h1>
        <p className="mt-5 max-w-md text-slate-500 leading-relaxed">
          Mediq brings together compassionate doctors and modern care — so every visit
          feels personal, clear, and genuinely helpful.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            onClick={() => go("Book")}
            className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-400 px-7 py-3 font-medium text-white shadow-md hover:opacity-90 transition-opacity"
          >
            Book an appointment <ArrowRight className="size-4" />
          </button>
          <button
            onClick={() => go("Services")}
            className="flex items-center justify-center gap-2 rounded-full border border-slate-200 px-7 py-3 text-slate-600 hover:bg-slate-50 transition-colors"
          >
            View services
          </button>
        </div>
        {/* trust points */}
        <div className="mt-8 flex flex-wrap gap-4">
          {["Same-day slots available", "Insurance accepted"].map((pt) => (
            <div key={pt} className="flex items-center gap-2 text-sm text-slate-600">
              <Check className="size-4 text-cyan-500" />
              {pt}
            </div>
          ))}
        </div>
      </div>

      {/* right — illustration block */}
      <div className="relative flex items-center justify-center">
        <div className="relative h-80 w-full max-w-sm rounded-3xl bg-gradient-to-br from-cyan-100 to-blue-200 shadow-lg">
          <div className="absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.6),transparent_60%)]" />
          {/* floating appointment card */}
          <div className="absolute bottom-6 left-1/2 w-64 -translate-x-1/2 rounded-2xl bg-white p-4 shadow-xl">
            <p className="text-xs font-medium text-slate-400">Upcoming appointment</p>
            <p className="mt-1 font-semibold text-slate-800">Dr. Sarah Okafor</p>
            <p className="text-sm text-slate-500">General Practice</p>
            <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1"><Calendar className="size-3.5 text-cyan-500" /> Mon 9 Jun</span>
              <span className="flex items-center gap-1"><Clock className="size-3.5 text-cyan-500" /> 10:30 AM</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ icon: Icon, label, desc }: (typeof services)[number]) {
  return (
    <div className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-50 to-blue-100">
        <Icon className="size-5 text-cyan-600" />
      </div>
      <h3 className="mt-4 font-semibold text-slate-800">{label}</h3>
      <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">{desc}</p>
    </div>
  );
}

function DoctorCard({
  tone,
  name,
  specialty,
  go,
}: {
  tone: string;
  name: string;
  specialty: string;
  go: (p: Page) => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm">
      <div className={`relative h-36 bg-gradient-to-br ${tone}`}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_30%,rgba(255,255,255,0.45),transparent_55%)]" />
      </div>
      <div className="p-4">
        <p className="font-semibold text-slate-800">{name}</p>
        <p className="mt-0.5 text-sm text-cyan-600">{specialty}</p>
        <button
          onClick={() => go("Book")}
          className="mt-3 w-full rounded-xl bg-cyan-50 py-2 text-xs font-medium text-cyan-700 hover:bg-cyan-100 transition-colors"
        >
          Book with this doctor
        </button>
      </div>
    </div>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <Hero go={go} />

      {/* why mediq */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-sm font-medium text-cyan-600">Why Mediq</p>
          <h2 className="mt-2 text-center text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Care built around you
          </h2>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {careValues.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-50 to-blue-100">
                  <Icon className="size-5 text-cyan-600" />
                </div>
                <h3 className="mt-4 font-semibold text-slate-800">{title}</h3>
                <p className="mt-1.5 text-sm text-slate-500 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* services preview */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="flex flex-col items-center text-center">
          <p className="text-sm font-medium text-cyan-600">What we offer</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Comprehensive care, all in one place
          </h2>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 3).map((s) => (
            <ServiceCard key={s.label} {...s} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <button
            onClick={() => go("Services")}
            className="inline-flex items-center gap-2 text-sm font-medium text-cyan-600 hover:text-cyan-700"
          >
            See all services <ArrowRight className="size-4" />
          </button>
        </div>
      </section>

      {/* how it works */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-sm font-medium text-cyan-600">Simple &amp; clear</p>
          <h2 className="mt-2 text-center text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            How it works
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map(({ icon: Icon, step, title, desc }) => (
              <div key={step} className="flex flex-col items-center text-center">
                <div className="relative flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-400 shadow-md">
                  <Icon className="size-7 text-white" />
                  <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-white text-xs font-bold text-cyan-600 shadow">
                    {step}
                  </span>
                </div>
                <h3 className="mt-5 font-semibold text-slate-800 text-lg">{title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingCTA go={go} />
    </>
  );
}

function ServicesPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-sm font-medium text-cyan-600">What we offer</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
          Our services
        </h1>
        <p className="mt-4 max-w-md text-slate-500 leading-relaxed">
          From everyday primary care to specialist support, our services are designed
          to keep your whole family well — under one roof.
        </p>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <ServiceCard key={s.label} {...s} />
          ))}
        </div>
      </section>

      {/* how it works */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-sm font-medium text-cyan-600">Simple &amp; clear</p>
          <h2 className="mt-2 text-center text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            How it works
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map(({ icon: Icon, step, title, desc }) => (
              <div key={step} className="flex flex-col items-center text-center">
                <div className="relative flex size-16 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-400 shadow-md">
                  <Icon className="size-7 text-white" />
                  <span className="absolute -top-2 -right-2 flex size-6 items-center justify-center rounded-full bg-white text-xs font-bold text-cyan-600 shadow">
                    {step}
                  </span>
                </div>
                <h3 className="mt-5 font-semibold text-slate-800 text-lg">{title}</h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingCTA go={go} />
    </>
  );
}

function DoctorsPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="text-sm font-medium text-cyan-600">Meet the team</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
          Doctors who listen
        </h1>
        <p className="mt-4 max-w-md text-slate-500 leading-relaxed">
          Our physicians are board-certified and take the time to understand you —
          so you leave every visit with clear answers and a plan you trust.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map(({ tone, name, specialty }) => (
            <DoctorCard key={name} tone={tone} name={name} specialty={specialty} go={go} />
          ))}
        </div>
      </section>

      {/* doctor bios */}
      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-4xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            A little about our team
          </h2>
          <div className="mt-12 grid gap-6">
            {doctors.map(({ tone, name, specialty, bio }) => (
              <div
                key={name}
                className="flex items-center gap-5 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
              >
                <div className={`size-16 shrink-0 rounded-2xl bg-gradient-to-br ${tone}`} />
                <div>
                  <p className="font-semibold text-slate-800">{name}</p>
                  <p className="text-sm text-cyan-600">{specialty}</p>
                  <p className="mt-1 text-sm text-slate-500 leading-relaxed">{bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <BookingCTA go={go} />
    </>
  );
}

function BookPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm font-medium text-cyan-600">Appointments</p>
      <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
        Request an appointment
      </h1>
      <p className="mt-4 max-w-md text-slate-500 leading-relaxed">
        Tell us a little about what you need and a preferred time. Our team will
        confirm your appointment by phone or email — usually within one business day.
      </p>

      <div className="mt-12 grid gap-12 md:grid-cols-[1.4fr_1fr]">
        {/* form */}
        <form
          className="grid gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="grid gap-2">
            <label className="text-sm font-medium text-slate-700">Service</label>
            <select className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-cyan-500">
              {services.map((s) => (
                <option key={s.label}>{s.label}</option>
              ))}
            </select>
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-sm font-medium text-slate-700">Preferred date</label>
              <input
                type="date"
                className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-cyan-500"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium text-slate-700">Preferred time</label>
              <select className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-cyan-500">
                <option>Morning</option>
                <option>Afternoon</option>
                <option>Evening</option>
              </select>
            </div>
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium text-slate-700">Full name</label>
            <input
              placeholder="Your name"
              className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-cyan-500"
            />
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            <div className="grid gap-2">
              <label className="text-sm font-medium text-slate-700">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-cyan-500"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-medium text-slate-700">Phone</label>
              <input
                type="tel"
                placeholder="+1 (555) 000-0000"
                className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm outline-none focus:border-cyan-500"
              />
            </div>
          </div>

          <div className="grid gap-2">
            <label className="text-sm font-medium text-slate-700">Reason for visit (optional)</label>
            <textarea
              rows={4}
              placeholder="Briefly describe your symptoms or reason for the visit"
              className="rounded-xl border border-slate-200 bg-white p-4 text-sm outline-none focus:border-cyan-500"
            />
          </div>

          <button className="mt-2 inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-400 px-7 font-medium text-white shadow-md hover:opacity-90 transition-opacity">
            <Calendar className="size-4" />
            Request appointment
          </button>
          <p className="text-xs text-slate-400">
            This is a request, not a confirmation. For medical emergencies, call your
            local emergency number.
          </p>
        </form>

        {/* side info */}
        <div className="grid gap-6">
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-700">Clinic hours</p>
            <div className="mt-3 space-y-1.5 text-sm text-slate-500">
              <p className="flex items-center gap-2"><Clock className="size-3.5 text-cyan-500" /> Mon – Fri · 8:00 AM – 6:00 PM</p>
              <p className="flex items-center gap-2"><Clock className="size-3.5 text-cyan-500" /> Sat · 9:00 AM – 1:00 PM</p>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
            <p className="text-sm font-semibold text-slate-700">Visit us</p>
            <div className="mt-3 space-y-1.5 text-sm text-slate-500">
              <p className="flex items-center gap-2"><MapPin className="size-3.5 text-cyan-500" /> 220 Wellbeing Ave, Suite 3</p>
              <p className="flex items-center gap-2"><Phone className="size-3.5 text-cyan-500" /> +1 (555) 310-4200</p>
            </div>
          </div>
          <div className="flex items-center gap-2 rounded-2xl border border-cyan-100 bg-cyan-50 p-6 text-sm text-cyan-700">
            <Check className="size-4 shrink-0 text-cyan-500" />
            Same-day slots available · Insurance accepted
          </div>
        </div>
      </div>
    </section>
  );
}

function BookingCTA({ go }: { go: (p: Page) => void }) {
  return (
    <section className="bg-gradient-to-r from-cyan-500 to-blue-400 py-16">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <h2 className="text-3xl font-bold text-white md:text-4xl">
          Your health can&apos;t wait
        </h2>
        <p className="mt-4 text-cyan-50/90 leading-relaxed">
          Same-day and next-day appointments available. Request a time online in minutes — no phone calls needed.
        </p>
        <button
          onClick={() => go("Book")}
          className="mt-8 rounded-full bg-white px-8 py-3.5 font-semibold text-cyan-600 shadow-md hover:bg-cyan-50 transition-colors"
        >
          Book an appointment
        </button>
      </div>
    </section>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-slate-100 bg-slate-50 py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-slate-400">
        {name}
      </span>
    </div>
  );
}

export function MediqDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Services: <ServicesPage go={go} />,
    Doctors: <DoctorsPage go={go} />,
    Book: <BookPage />,
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans antialiased">
      {/* ── Nav ── */}
      <nav className="sticky top-0 z-30 border-b border-slate-100 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="text-xl font-bold tracking-tight text-cyan-600">Mediq</span>
          <div className="hidden gap-8 text-sm md:flex">
            {pages.map((p) => (
              <span key={p} className="text-slate-500">
                {p}
              </span>
            ))}
          </div>
          <span className="rounded-full bg-gradient-to-r from-cyan-500 to-blue-400 px-5 py-2 text-sm font-medium text-white shadow-sm">
            Book an appointment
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
          <PageDivider name="Doctors" />
          {pageEls.Doctors}
          <PageDivider name="Book" />
          {pageEls.Book}
        </>
      )}

      {/* ── Footer ── */}
      <footer className="border-t border-slate-100 bg-white py-10">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <span className="text-lg font-bold text-cyan-600">Mediq</span>
              <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                Modern, compassionate primary care for every stage of life.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">Explore</p>
              <ul className="mt-2 space-y-1.5 text-sm text-slate-500">
                {pages.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">Hours</p>
              <div className="mt-2 space-y-1 text-sm text-slate-500">
                <p className="flex items-center gap-2"><Clock className="size-3.5 text-cyan-500" /> Mon – Fri · 8:00 AM – 6:00 PM</p>
                <p className="flex items-center gap-2"><Clock className="size-3.5 text-cyan-500" /> Sat · 9:00 AM – 1:00 PM</p>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-700">Contact</p>
              <div className="mt-2 space-y-1 text-sm text-slate-500">
                <p className="flex items-center gap-2"><MapPin className="size-3.5 text-cyan-500" /> 220 Wellbeing Ave, Suite 3</p>
                <p className="flex items-center gap-2"><Phone className="size-3.5 text-cyan-500" /> +1 (555) 310-4200</p>
              </div>
            </div>
          </div>
          <div className="mt-8 border-t border-slate-100 pt-6 text-center text-xs text-slate-400">
            © 2026 Mediq Health. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
