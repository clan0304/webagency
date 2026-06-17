"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronDown,
  CircleCheck,
  Clock,
  GraduationCap,
  Play,
  Users,
} from "lucide-react";

// ── Scholar · Online-course demo ────────────────────────────────────────────
// Light education site. All of its pages (Home / Curriculum / Instructors /
// Enroll) are stacked vertically as a static design showcase — the nav and CTAs
// are visual only (no page switching), so the focus stays on the design. Purple /
// indigo accent, with the curriculum accordion as the interactive centrepiece.
// No fake metrics, student counts, or named testimonials — the Enroll page is an
// interest form.

type Page = "Home" | "Curriculum" | "Instructors" | "Enroll";
const pages: Page[] = ["Home", "Curriculum", "Instructors", "Enroll"];

const learnPoints = [
  "Build real-world projects from day one",
  "Understand core theory and mental models",
  "Write clean, production-ready code",
  "Deploy and ship with confidence",
  "Collaborate effectively with a team",
  "Prepare for senior-level interviews",
];

const modules = [
  {
    title: "Foundations",
    count: 6,
    lessons: [
      "Course overview & tools setup",
      "Core concepts in depth",
      "Your first hands-on project",
      "Common pitfalls & how to avoid them",
      "Exercises and mini-quiz",
      "Module recap",
    ],
  },
  {
    title: "Core Skills",
    count: 8,
    lessons: [
      "Deep dive: topic A",
      "Deep dive: topic B",
      "Patterns & best practices",
      "Live coding walkthrough",
      "Refactoring exercise",
      "Code review fundamentals",
      "Testing your work",
      "Module project",
    ],
  },
  {
    title: "Advanced Techniques",
    count: 7,
    lessons: [
      "Performance optimisation",
      "Advanced patterns",
      "Real-world case study",
      "Debugging like a pro",
      "Tooling & automation",
      "Security essentials",
      "Module project",
    ],
  },
  {
    title: "Capstone Project",
    count: 5,
    lessons: [
      "Project brief & planning",
      "Iterative build sessions",
      "Code review with instructor",
      "Polish & deployment",
      "Showcase & feedback",
    ],
  },
];

const instructors = [
  {
    name: "Alex Rivera",
    role: "Lead Instructor · Senior Engineer",
    bio: "Alex builds the curriculum and leads the live sessions. They believe the best way to learn is to build, break, and rebuild — and design every module around exactly that.",
  },
  {
    name: "Dana Cho",
    role: "Curriculum Designer · Mentor",
    bio: "Dana shapes the lesson flow and exercises, keeping each module focused on outcomes you can use the same week. They run the weekly code-review clinics.",
  },
  {
    name: "Sam Okafor",
    role: "Teaching Assistant · Engineer",
    bio: "Sam supports the cohort day to day — unblocking questions in the community, reviewing pull requests, and pairing on tricky bugs whenever you get stuck.",
  },
];

function Hero({ go }: { go: (p: Page) => void }) {
  return (
    <header className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(168,85,247,0.08),transparent_60%)]" />
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-20 md:grid-cols-2 md:items-center">
        {/* left */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-200 bg-purple-50 px-3 py-1 text-xs font-medium text-purple-600">
            <Clock className="size-3" /> Next cohort starts July 14
          </span>
          <h1 className="mt-5 text-balance text-4xl font-bold leading-tight tracking-tight md:text-5xl">
            Master{" "}
            <span className="bg-gradient-to-r from-purple-500 to-indigo-400 bg-clip-text text-transparent">
              modern web dev
            </span>{" "}
            in 10&nbsp;weeks
          </h1>
          <p className="mt-4 text-pretty text-lg text-neutral-500 leading-relaxed">
            A structured, project-driven cohort that takes you from fundamentals
            to job-ready. Learn alongside peers, ship real work, and graduate
            with a portfolio you&apos;re proud of.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => go("Enroll")}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-400 px-6 py-3 font-semibold text-white shadow hover:opacity-90 transition-opacity"
            >
              Enroll <ArrowRight className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => go("Curriculum")}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-5 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
            >
              <BookOpen className="size-4 text-purple-500" /> View curriculum
            </button>
          </div>
        </div>

        {/* right — course preview card */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-lg">
          {/* mock video thumbnail */}
          <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-purple-400 to-indigo-500">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(255,255,255,0.15),transparent_70%)]" />
            <button
              type="button"
              className="grid size-14 place-items-center rounded-full bg-white/90 shadow-lg hover:bg-white transition-colors"
            >
              <Play className="size-6 text-purple-600 translate-x-0.5" />
            </button>
          </div>
          {/* lessons list */}
          <p className="mt-4 mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-400">
            What&apos;s inside
          </p>
          <ul className="space-y-2.5">
            {[
              { icon: BookOpen, text: "26 in-depth lessons" },
              { icon: Clock, text: "~40 hrs of content" },
              { icon: Award, text: "Verified certificate" },
              { icon: Users, text: "Private cohort community" },
            ].map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2.5 text-sm text-neutral-600">
                <Icon className="size-4 text-purple-400 shrink-0" />
                {text}
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => go("Curriculum")}
            className="mt-5 flex h-11 w-full items-center justify-center rounded-full bg-gradient-to-r from-purple-500 to-indigo-400 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
          >
            Explore the curriculum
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

      {/* what you'll learn */}
      <section className="border-t border-neutral-100 bg-neutral-50 py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
            What you&apos;ll walk away with
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-neutral-500">
            Every lesson is designed around outcomes you can use immediately.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {learnPoints.map((point) => (
              <li
                key={point}
                className="flex items-start gap-3 rounded-xl border border-neutral-200 bg-white px-5 py-4 text-sm font-medium text-neutral-700 shadow-sm"
              >
                <CircleCheck className="mt-0.5 size-5 shrink-0 text-purple-500" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* how it works */}
      <section className="border-t border-neutral-100 bg-white py-20">
        <div className="mx-auto max-w-5xl px-6">
          <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
            How the cohort works
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                icon: BookOpen,
                title: "Learn by building",
                body: "Each module pairs short lessons with a hands-on project, so theory sticks because you have used it.",
              },
              {
                icon: Users,
                title: "Learn together",
                body: "Move through the material alongside a small cohort, with live sessions and a private community.",
              },
              {
                icon: Award,
                title: "Graduate job-ready",
                body: "Finish with a capstone in your portfolio, a verified certificate, and the confidence to ship.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div
                key={title}
                className="rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
              >
                <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-purple-500 to-indigo-400 text-white">
                  <Icon className="size-5" />
                </span>
                <h3 className="mt-4 font-semibold text-neutral-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-600">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="border-t border-neutral-100 bg-neutral-50">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
            Ready to start building?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-neutral-500">
            Browse the full curriculum, meet the team, and apply for the next cohort.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => go("Curriculum")}
              className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-6 py-3 text-sm font-medium text-neutral-700 hover:bg-white/70 transition-colors"
            >
              View curriculum
            </button>
            <button
              type="button"
              onClick={() => go("Enroll")}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-400 px-6 py-3 text-sm font-semibold text-white shadow hover:opacity-90 transition-opacity"
            >
              Enroll <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

function CurriculumPage({ go }: { go: (p: Page) => void }) {
  const [openModule, setOpenModule] = useState<number | null>(0);
  const totalLessons = modules.reduce((a, m) => a + m.count, 0);

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-3xl px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-purple-500">
          Curriculum
        </p>
        <h1 className="mt-3 text-center text-4xl font-bold tracking-tight md:text-5xl">
          Four modules, {totalLessons} lessons
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-center text-neutral-500">
          Carefully structured for steady, compounding progress — from
          fundamentals through to a portfolio-ready capstone.
        </p>
        <div className="mt-10 divide-y divide-neutral-100 overflow-hidden rounded-2xl border border-neutral-200">
          {modules.map((mod, i) => (
            <div key={mod.title}>
              <button
                onClick={() => setOpenModule(openModule === i ? null : i)}
                aria-expanded={openModule === i}
                className="flex w-full items-center justify-between gap-4 bg-white px-6 py-5 text-left hover:bg-neutral-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-inset"
              >
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-purple-500">
                    Module {i + 1}
                  </span>
                  <div className="mt-0.5 font-semibold text-neutral-900">{mod.title}</div>
                </div>
                <div className="flex shrink-0 items-center gap-3 text-sm text-neutral-500">
                  <span>{mod.count} lessons</span>
                  <ChevronDown
                    className={`size-5 transition-transform ${openModule === i ? "rotate-180 text-purple-500" : ""}`}
                  />
                </div>
              </button>
              {openModule === i && (
                <ul className="border-t border-neutral-100 bg-neutral-50 px-6 py-4 space-y-2">
                  {mod.lessons.map((lesson, j) => (
                    <li key={lesson} className="flex items-center gap-3 text-sm text-neutral-600">
                      <span className="grid size-5 shrink-0 place-items-center rounded-full bg-purple-100 text-xs font-semibold text-purple-600">
                        {j + 1}
                      </span>
                      {lesson}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => go("Instructors")}
            className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-6 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition-colors"
          >
            Meet the instructors
          </button>
          <button
            type="button"
            onClick={() => go("Enroll")}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-400 px-6 py-3 text-sm font-semibold text-white shadow hover:opacity-90 transition-opacity"
          >
            Enroll <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

function InstructorsPage({ go }: { go: (p: Page) => void }) {
  return (
    <section className="bg-neutral-50 py-16">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-purple-500">
          Instructors
        </p>
        <h1 className="mt-3 text-center text-4xl font-bold tracking-tight md:text-5xl">
          Meet your instructors
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-center text-neutral-500">
          A small team that designs the curriculum, leads the live sessions, and
          stays close to the cohort the whole way through.
        </p>

        <div className="mt-12 grid gap-8">
          {instructors.map((person, i) => (
            <div
              key={person.name}
              className={`flex flex-col items-center gap-8 rounded-2xl border border-neutral-200 bg-white p-8 shadow-sm md:flex-row ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}
            >
              {/* avatar */}
              <div className="relative size-40 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-purple-400 to-indigo-500">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.2),transparent_65%)]" />
                <div className="absolute bottom-4 left-0 right-0 text-center text-xs font-semibold uppercase tracking-wide text-white/80">
                  Instructor
                </div>
              </div>
              {/* bio */}
              <div className="flex-1 text-center md:text-left">
                <div className="text-xl font-bold">{person.name}</div>
                <div className="mt-1 text-sm font-medium text-purple-500">{person.role}</div>
                <p className="mt-4 text-sm leading-relaxed text-neutral-600">{person.bio}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button
            type="button"
            onClick={() => go("Enroll")}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-400 px-6 py-3 text-sm font-semibold text-white shadow hover:opacity-90 transition-opacity"
          >
            Apply for the next cohort <ArrowRight className="size-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

function EnrollPage() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-5xl px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-purple-500">
          Enroll
        </p>
        <h1 className="mt-3 text-center text-4xl font-bold tracking-tight md:text-5xl">
          Register your interest
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-center text-neutral-500">
          Tell us a little about yourself and pick a cohort. We&apos;ll be in
          touch with next steps — no payment required to apply.
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:items-start">
          {/* form */}
          <form
            className="grid gap-4 rounded-2xl border border-neutral-200 bg-white p-6 shadow-sm"
            onSubmit={(e) => e.preventDefault()}
          >
            <label className="grid gap-1.5 text-sm font-medium text-neutral-700">
              Full name
              <input
                placeholder="Your name"
                className="h-11 rounded-lg border border-neutral-300 bg-white px-4 text-sm font-normal outline-none focus:border-purple-500"
              />
            </label>
            <label className="grid gap-1.5 text-sm font-medium text-neutral-700">
              Email
              <input
                type="email"
                placeholder="you@example.com"
                className="h-11 rounded-lg border border-neutral-300 bg-white px-4 text-sm font-normal outline-none focus:border-purple-500"
              />
            </label>
            <label className="grid gap-1.5 text-sm font-medium text-neutral-700">
              Preferred cohort
              <select
                defaultValue=""
                className="h-11 rounded-lg border border-neutral-300 bg-white px-4 text-sm font-normal text-neutral-700 outline-none focus:border-purple-500"
              >
                <option value="" disabled>
                  Choose a cohort
                </option>
                <option>July 14 · Summer cohort</option>
                <option>September 22 · Autumn cohort</option>
                <option>Not sure yet — keep me posted</option>
              </select>
            </label>
            <button
              type="submit"
              className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-indigo-400 px-6 text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            >
              Submit application <ArrowRight className="size-4" />
            </button>
          </form>

          {/* what's inside recap */}
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
              What&apos;s included
            </p>
            <ul className="mt-4 space-y-3">
              {[
                { icon: BookOpen, text: "26 in-depth lessons across four modules" },
                { icon: Clock, text: "~40 hrs of content, learned at cohort pace" },
                { icon: Award, text: "Verified certificate on completion" },
                { icon: Users, text: "Private cohort community & live sessions" },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-start gap-3 text-sm text-neutral-600">
                  <Icon className="mt-0.5 size-4 shrink-0 text-purple-500" />
                  {text}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xl border border-purple-100 bg-purple-50 px-4 py-3 text-sm text-purple-700">
              Next cohort starts <span className="font-semibold">July 14</span>. Apply
              early — places are limited to keep groups small.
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
    <div className="border-y border-neutral-200 bg-neutral-100 py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-400">
        {name}
      </span>
    </div>
  );
}

export function ScholarDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Curriculum: <CurriculumPage go={go} />,
    Instructors: <InstructorsPage go={go} />,
    Enroll: <EnrollPage />,
  };

  return (
    <div className="min-h-screen bg-neutral-50 font-sans text-neutral-900 antialiased">
      {/* nav (visual only) */}
      <nav className="sticky top-0 z-50 border-b border-neutral-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <span className="flex items-center gap-2 text-lg font-bold">
            <span className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-purple-500 to-indigo-400 text-white">
              <GraduationCap className="size-4" />
            </span>
            Scholar
          </span>
          <div className="hidden items-center gap-8 text-sm md:flex">
            {pages.map((p) => (
              <span key={p} className="text-neutral-500">
                {p}
              </span>
            ))}
          </div>
          <span className="rounded-full bg-gradient-to-r from-purple-500 to-indigo-400 px-5 py-2 text-sm font-semibold text-white shadow-sm">
            Enroll
          </span>
        </div>
      </nav>

      {/* a single page, or all pages stacked */}
      {page && pageEls[page] ? (
        pageEls[page]
      ) : (
        <>
          {pageEls.Home}
          <PageDivider name="Curriculum" />
          {pageEls.Curriculum}
          <PageDivider name="Instructors" />
          {pageEls.Instructors}
          <PageDivider name="Enroll" />
          {pageEls.Enroll}
        </>
      )}

      {/* footer */}
      <footer className="border-t border-neutral-200 bg-white py-12">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 text-lg font-bold">
              <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-purple-500 to-indigo-400 text-white">
                <GraduationCap className="size-4" />
              </span>
              Scholar
            </div>
            <p className="mt-3 text-sm text-neutral-500">
              A project-driven cohort that takes you from fundamentals to job-ready.
            </p>
          </div>
          {[
            ["Course", ["Overview", "Curriculum", "Instructors", "Enroll"]],
            ["Cohort", ["How it works", "Community", "Certificate", "Enroll"]],
            ["Get started", ["View curriculum", "Meet the team", "Apply now"]],
          ].map(([title, links]) => (
            <div key={title as string}>
              <div className="text-sm font-medium">{title}</div>
              <ul className="mt-4 space-y-2 text-sm text-neutral-500">
                {(links as string[]).map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-6xl px-6 text-xs text-neutral-400">
          © 2026 Scholar Education, Inc. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
