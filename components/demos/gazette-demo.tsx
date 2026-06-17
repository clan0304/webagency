"use client";

import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Clock, Search } from "lucide-react";

// ── Gazette · Editorial blog / online magazine demo ───────────────────────
// Warm off-white editorial design shown as a static design showcase: all of its
// pages (Home / Articles / Topics / About) are stacked vertically, with a slim
// marker between each. The masthead nav and CTAs are visual only (no page
// switching), so the focus stays on the design. Typography is the star:
// generous whitespace, serif display headlines, fine hairline rules, mono meta
// text. No images — gradient tone blocks with radial highlights stand in for
// photos.

type Page = "Home" | "Articles" | "Topics" | "About";
const pages: Page[] = ["Home", "Articles", "Topics", "About"];

const latestArticles = [
  {
    category: "Culture",
    title: "The Slow Disappearance of the Third Place",
    excerpt:
      "What happens to a society when the spaces between work and home begin to vanish — and why it matters more than we think.",
    author: "Elena Marsh",
    date: "02 Jun 2026",
    tone: "from-stone-300 to-amber-200",
  },
  {
    category: "Tech",
    title: "Against the Infinite Scroll",
    excerpt:
      "A design critic argues that the feed, far from neutral, is the most consequential interface decision of our era.",
    author: "James Okafor",
    date: "01 Jun 2026",
    tone: "from-stone-200 to-stone-300",
  },
  {
    category: "Design",
    title: "Brutalism's Quiet Revival",
    excerpt:
      "Raw concrete and exposed structure are back — but this time with warmth, craft, and a renewed sense of place.",
    author: "Sofía Reyes",
    date: "31 May 2026",
    tone: "from-amber-100 to-stone-300",
  },
  {
    category: "Travel",
    title: "The Last Unhurried City",
    excerpt:
      "In an era of hyper-connectivity, one northern capital has made a quiet pact with slowness — and it's working.",
    author: "Luca Brennan",
    date: "30 May 2026",
    tone: "from-stone-300 to-neutral-400",
  },
  {
    category: "Ideas",
    title: "On the Value of Doing Nothing Well",
    excerpt:
      "Rest has been colonised by productivity culture. A philosopher makes the case for reclaiming genuine idleness.",
    author: "Amara Nwosu",
    date: "29 May 2026",
    tone: "from-amber-200 to-amber-300",
  },
  {
    category: "Culture",
    title: "The Novel Is Not Dead — It Just Moved",
    excerpt:
      "Long-form fiction is thriving, but the venues have shifted. Where readers are finding the next great story.",
    author: "Tom Vickers",
    date: "28 May 2026",
    tone: "from-stone-200 to-amber-100",
  },
];

const moreArticles = [
  {
    category: "Ideas",
    title: "Rethinking What We Mean by Progress",
    excerpt:
      "Growth has long been the measure of a good century. A historian asks what we lose by counting only what rises.",
    author: "Amara Nwosu",
    date: "15 Apr 2026",
    tone: "from-amber-100 to-amber-200",
  },
  {
    category: "Design",
    title: "The Typeface That Defined an Epoch",
    excerpt:
      "Every era leaves a letterform behind. The story of the face that quietly set the tone for a generation of print.",
    author: "Sofía Reyes",
    date: "04 Mar 2026",
    tone: "from-stone-200 to-stone-400",
  },
  {
    category: "Tech",
    title: "Privacy as a Form of Dignity",
    excerpt:
      "Beyond data and consent forms lies a simpler idea: that being left alone is part of being treated as a person.",
    author: "James Okafor",
    date: "18 Feb 2026",
    tone: "from-stone-300 to-amber-100",
  },
  {
    category: "Culture",
    title: "Why We Still Need the Essay",
    excerpt:
      "In a world of takes and threads, the patient essay remains the place where thinking actually happens.",
    author: "Elena Marsh",
    date: "09 Jan 2026",
    tone: "from-amber-200 to-stone-300",
  },
  {
    category: "Travel",
    title: "A Map of the Places We Slow Down",
    excerpt:
      "From mountain villages to harbour towns, a quiet atlas of the corners that still keep their own time.",
    author: "Luca Brennan",
    date: "22 Dec 2025",
    tone: "from-stone-300 to-neutral-300",
  },
  {
    category: "Ideas",
    title: "The Forgotten Art of Changing Your Mind",
    excerpt:
      "Conviction is celebrated; reconsideration is not. A case for treating doubt as a discipline rather than a weakness.",
    author: "Tom Vickers",
    date: "10 Dec 2025",
    tone: "from-amber-100 to-stone-200",
  },
];

const editorsPicks = [
  {
    num: "01",
    category: "Ideas",
    title: "Rethinking What We Mean by Progress",
    author: "Amara Nwosu",
    date: "15 Apr 2026",
  },
  {
    num: "02",
    category: "Design",
    title: "The Typeface That Defined an Epoch",
    author: "Sofía Reyes",
    date: "04 Mar 2026",
  },
  {
    num: "03",
    category: "Tech",
    title: "Privacy as a Form of Dignity",
    author: "James Okafor",
    date: "18 Feb 2026",
  },
  {
    num: "04",
    category: "Culture",
    title: "Why We Still Need the Essay",
    author: "Elena Marsh",
    date: "09 Jan 2026",
  },
];

const categories = ["Culture", "Tech", "Design", "Travel", "Ideas"];

const topics = [
  {
    name: "Culture",
    blurb: "Essays on the rituals, spaces and stories that hold a society together.",
    count: "48 pieces",
    tone: "from-stone-300 to-amber-200",
  },
  {
    name: "Tech",
    blurb: "How the interfaces we build quietly reshape the way we think and live.",
    count: "36 pieces",
    tone: "from-stone-200 to-stone-300",
  },
  {
    name: "Design",
    blurb: "Form, craft and the long arguments hidden inside everyday objects.",
    count: "41 pieces",
    tone: "from-amber-100 to-stone-300",
  },
  {
    name: "Travel",
    blurb: "Reports from the places that have made their own pact with slowness.",
    count: "29 pieces",
    tone: "from-stone-300 to-neutral-400",
  },
  {
    name: "Ideas",
    blurb: "Philosophy, history and the unfashionable habit of thinking things through.",
    count: "53 pieces",
    tone: "from-amber-200 to-amber-300",
  },
];

const principles = [
  {
    title: "Writing that lasts",
    body: "We publish slowly and edit hard. A Gazette piece should read as well in a year as it does on the day it runs.",
  },
  {
    title: "No algorithms",
    body: "Our editors choose every story by hand. Nothing here is ranked, boosted, or optimised for the next click.",
  },
  {
    title: "Independent by design",
    body: "We answer to readers, not to a feed. That independence is the whole reason the Gazette exists.",
  },
];

function ArticleCard({
  category,
  title,
  excerpt,
  author,
  date,
  tone,
}: {
  category: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  tone: string;
}) {
  return (
    <article className="group cursor-pointer">
      {/* tone-block image */}
      <div
        className={`relative aspect-[16/10] overflow-hidden rounded-sm bg-gradient-to-br ${tone} mb-4`}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(255,255,255,0.45),transparent_60%)]" />
      </div>
      <p className="font-mono text-[10px] tracking-widest uppercase text-amber-600 mb-2">
        {category}
      </p>
      <h4 className="font-serif text-lg leading-snug tracking-tight group-hover:text-neutral-600 transition-colors">
        {title}
      </h4>
      <p className="mt-2 text-sm text-neutral-500 leading-relaxed line-clamp-2">
        {excerpt}
      </p>
      <div className="mt-3 flex items-center gap-3">
        <span className="text-xs text-neutral-700">{author}</span>
        <span className="text-neutral-300">·</span>
        <span className="font-mono text-[10px] tracking-wider text-neutral-400">
          {date}
        </span>
      </div>
    </article>
  );
}

function FeaturedStory({ go }: { go: (p: Page) => void }) {
  return (
    <header className="mx-auto max-w-6xl px-6 py-16 md:py-24">
      <div className="md:grid md:grid-cols-5 md:gap-14 items-center">
        {/* text side */}
        <div className="md:col-span-3">
          <p className="font-mono text-[11px] tracking-widest uppercase text-amber-600">
            Cover Story · Culture
          </p>
          <h2 className="mt-4 font-serif text-4xl md:text-6xl leading-[1.05] tracking-tight">
            What Silence Taught Me About the Modern World
          </h2>
          <p className="mt-6 text-lg md:text-xl leading-relaxed text-neutral-600 max-w-xl font-serif italic">
            A writer spends thirty days without screens, noise, or agenda — and
            returns with questions the rest of us haven&apos;t thought to ask.
          </p>
          <div className="mt-8 flex items-center gap-5">
            <div>
              <p className="text-sm font-medium">Elena Marsh</p>
              <p className="font-mono text-[11px] text-neutral-500 tracking-wider mt-0.5">
                03 Jun 2026
              </p>
            </div>
            <div className="h-8 w-px bg-neutral-300" />
            <div className="flex items-center gap-1.5 text-neutral-500">
              <Clock className="size-3.5" />
              <span className="font-mono text-[11px] tracking-wider">12 min read</span>
            </div>
          </div>
          <button
            onClick={() => go("Articles")}
            className="mt-8 inline-flex items-center gap-2 text-sm font-medium border-b border-neutral-900 pb-0.5 hover:gap-3 transition-all"
          >
            Read the full story
            <ArrowRight className="size-4" />
          </button>
        </div>
        {/* tone-block image */}
        <div className="mt-10 md:mt-0 md:col-span-2">
          <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-gradient-to-br from-stone-400 to-amber-200">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(255,255,255,0.55),transparent_55%)]" />
            <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-stone-500/30 to-transparent" />
            <span className="absolute bottom-5 left-5 right-5 font-serif text-sm text-white/80 leading-snug">
              &ldquo;Quiet is not the absence of sound. It is the presence of yourself.&rdquo;
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

function HomePage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <FeaturedStory go={go} />

      {/* thin rule */}
      <div className="mx-auto max-w-6xl px-6">
        <div className="border-t border-neutral-200" />
      </div>

      {/* ── Latest Articles ────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-baseline justify-between mb-10">
          <h3 className="font-serif text-2xl md:text-3xl tracking-tight">Latest</h3>
          <button
            onClick={() => go("Articles")}
            className="flex items-center gap-1 text-xs tracking-widest uppercase text-neutral-500 hover:text-neutral-900 transition-colors"
          >
            All stories <ArrowUpRight className="size-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12">
          {latestArticles.map((a) => (
            <ArticleCard key={a.title} {...a} />
          ))}
        </div>
      </section>

      {/* thin rule */}
      <div className="mx-auto max-w-6xl px-6">
        <div className="border-t border-neutral-200" />
      </div>

      {/* ── Editor&apos;s Picks ─────────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-center gap-4 mb-10">
          <BookOpen className="size-4 text-neutral-400 shrink-0" />
          <h3 className="font-serif text-2xl md:text-3xl tracking-tight">
            Editor&apos;s Picks
          </h3>
        </div>
        <div className="divide-y divide-neutral-200">
          {editorsPicks.map((p) => (
            <button
              key={p.title}
              onClick={() => go("Articles")}
              className="group flex w-full items-start gap-6 py-6 text-left cursor-pointer"
            >
              <span className="font-mono text-2xl text-neutral-200 leading-none mt-1 w-8 shrink-0">
                {p.num}
              </span>
              <div className="flex-1 min-w-0">
                <p className="font-mono text-[10px] tracking-widest uppercase text-neutral-400 mb-1.5">
                  {p.category}
                </p>
                <h4 className="font-serif text-xl leading-snug tracking-tight group-hover:text-neutral-600 transition-colors">
                  {p.title}
                </h4>
                <div className="mt-2 flex items-center gap-3">
                  <span className="text-xs text-neutral-600">{p.author}</span>
                  <span className="text-neutral-300">·</span>
                  <span className="font-mono text-[10px] tracking-wider text-neutral-400">
                    {p.date}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="size-4 text-neutral-400 shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
      </section>

      <Newsletter />
    </>
  );
}

function ArticlesPage() {
  const filters = ["All", ...categories];
  const all = [...latestArticles, ...moreArticles];
  return (
    <section className="mx-auto max-w-6xl px-6 py-16">
      <p className="font-mono text-[11px] tracking-widest uppercase text-amber-600">
        The Archive
      </p>
      <h1 className="mt-3 font-serif text-4xl md:text-6xl leading-[1.05] tracking-tight">
        Every story we&apos;ve published
      </h1>
      <p className="mt-5 max-w-xl text-neutral-600 leading-relaxed">
        Long reads, short essays and reported features — collected in one place,
        edited slowly, and built to be read more than once.
      </p>

      <div className="mt-8 flex flex-wrap gap-2">
        {filters.map((f, i) => (
          <button
            key={f}
            className={
              i === 0
                ? "rounded-full bg-neutral-900 px-4 py-1.5 text-xs tracking-widest uppercase text-white"
                : "rounded-full border border-neutral-300 px-4 py-1.5 text-xs tracking-widest uppercase text-neutral-500 transition-colors hover:border-neutral-900 hover:text-neutral-900"
            }
          >
            {f}
          </button>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12">
        {all.map((a) => (
          <ArticleCard key={a.title} {...a} />
        ))}
      </div>
    </section>
  );
}

function TopicsPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="mx-auto max-w-6xl px-6 py-16">
        <p className="font-mono text-[11px] tracking-widest uppercase text-amber-600">
          Browse by topic
        </p>
        <h1 className="mt-3 font-serif text-4xl md:text-6xl leading-[1.05] tracking-tight">
          Topics
        </h1>
        <p className="mt-5 max-w-xl text-neutral-600 leading-relaxed">
          Five threads we keep returning to. Follow one, or wander between them —
          the best stories tend to live where they overlap.
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12">
          {topics.map((t) => (
            <button
              key={t.name}
              onClick={() => go("Articles")}
              className="group text-left cursor-pointer"
            >
              <div
                className={`relative aspect-[16/10] overflow-hidden rounded-sm bg-gradient-to-br ${t.tone} mb-4`}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(255,255,255,0.45),transparent_60%)]" />
                <span className="absolute bottom-4 left-4 font-serif text-2xl text-white/90">
                  {t.name}
                </span>
              </div>
              <div className="flex items-baseline justify-between">
                <p className="font-mono text-[10px] tracking-widest uppercase text-neutral-400">
                  {t.count}
                </p>
                <ArrowUpRight className="size-3.5 text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="mt-2 text-sm text-neutral-500 leading-relaxed">
                {t.blurb}
              </p>
            </button>
          ))}
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-gradient-to-br from-stone-100 to-amber-50">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center">
          <h2 className="font-serif text-3xl md:text-4xl leading-snug tracking-tight">
            Not sure where to start?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-neutral-600 leading-relaxed">
            Begin with the cover story, then let the editor&apos;s picks carry you
            wherever they lead.
          </p>
          <button
            onClick={() => go("Articles")}
            className="mt-8 inline-flex items-center gap-2 bg-neutral-900 text-white px-8 py-3 text-xs tracking-widest uppercase hover:bg-neutral-800 transition-colors"
          >
            Read the latest
            <ArrowRight className="size-4" />
          </button>
        </div>
      </section>
    </>
  );
}

function AboutPage({ go }: { go: (p: Page) => void }) {
  return (
    <>
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <p className="font-mono text-[11px] tracking-widest uppercase text-amber-600">
          Our story
        </p>
        <h1 className="mt-4 font-serif text-4xl md:text-6xl leading-[1.05] tracking-tight">
          Writing that lasts
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-neutral-600 leading-relaxed">
          The Gazette began in 2019 as a small, stubborn idea: that there was
          still room for an independent magazine built around patience rather
          than pace. We publish a handful of pieces each week, chosen by hand and
          edited until they earn the page.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-8">
        <div className="relative aspect-[16/7] overflow-hidden rounded-sm bg-gradient-to-br from-stone-400 to-amber-200">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_30%,rgba(255,255,255,0.5),transparent_55%)]" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-10 md:grid-cols-3">
          {principles.map((p) => (
            <div key={p.title} className="border-t border-neutral-300 pt-6">
              <h3 className="font-serif text-2xl tracking-tight">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 border-t border-neutral-200">
        <div className="flex items-center gap-4 mb-10">
          <BookOpen className="size-4 text-neutral-400 shrink-0" />
          <h3 className="font-serif text-2xl md:text-3xl tracking-tight">
            Who writes the Gazette
          </h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-10">
          {[
            { name: "Elena Marsh", role: "Editor · Culture" },
            { name: "James Okafor", role: "Tech & society" },
            { name: "Sofía Reyes", role: "Design & craft" },
            { name: "Luca Brennan", role: "Travel & place" },
            { name: "Amara Nwosu", role: "Ideas & philosophy" },
            { name: "Tom Vickers", role: "Books & essays" },
          ].map((w) => (
            <div key={w.name}>
              <div className="relative aspect-square overflow-hidden rounded-sm bg-gradient-to-br from-stone-300 to-amber-100 mb-3">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_40%_25%,rgba(255,255,255,0.5),transparent_55%)]" />
              </div>
              <p className="font-serif text-lg tracking-tight">{w.name}</p>
              <p className="font-mono text-[11px] tracking-wider text-neutral-500 mt-0.5">
                {w.role}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-neutral-200">
        <div className="mx-auto max-w-2xl px-6 py-20 text-center">
          <h2 className="font-serif text-3xl md:text-4xl tracking-tight">
            Read along with us
          </h2>
          <p className="mt-3 text-neutral-600 leading-relaxed">
            The simplest way to follow the Gazette is the Friday letter — four
            stories, chosen by hand.
          </p>
          <button
            onClick={() => go("Articles")}
            className="mt-7 inline-flex items-center gap-2 bg-neutral-900 text-white px-8 py-3 text-xs tracking-widest uppercase hover:bg-neutral-800 transition-colors"
          >
            Browse the archive
            <ArrowRight className="size-4" />
          </button>
        </div>
      </section>
    </>
  );
}

function Newsletter() {
  return (
    <section className="border-y border-neutral-200 bg-gradient-to-br from-stone-100 to-amber-50">
      <div className="mx-auto max-w-2xl px-6 py-20 text-center">
        <p className="font-mono text-[11px] tracking-widest uppercase text-amber-600 mb-4">
          Weekly · Free
        </p>
        <h3 className="font-serif text-3xl md:text-4xl leading-snug tracking-tight">
          Join the Gazette
        </h3>
        <p className="mt-4 text-neutral-600 leading-relaxed max-w-md mx-auto">
          Every Friday, our editors choose four stories worth your time. No
          algorithms. No noise. Just good writing.
        </p>
        <form
          className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          onSubmit={(e) => e.preventDefault()}
        >
          <input
            type="email"
            placeholder="Your email address"
            className="h-12 flex-1 border border-neutral-300 bg-white/80 px-5 text-sm outline-none focus:border-neutral-700 rounded-none"
          />
          <button
            type="submit"
            className="h-12 bg-neutral-900 text-white px-8 text-sm tracking-wider uppercase hover:bg-neutral-800 transition-colors rounded-none"
          >
            Subscribe
          </button>
        </form>
        <p className="mt-4 font-mono text-[10px] text-neutral-400 tracking-wider">
          Unsubscribe at any time. We respect your inbox.
        </p>
      </div>
    </section>
  );
}

// Slim marker between stacked pages so each page boundary is clear.
function PageDivider({ name }: { name: string }) {
  return (
    <div className="border-y border-neutral-200 bg-gradient-to-br from-stone-100 to-amber-50 py-2.5 text-center">
      <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-neutral-400">
        {name}
      </span>
    </div>
  );
}

export function GazetteDemo({ page }: { page?: string } = {}) {
  // Static design showcase: nav and CTAs are visual only (no page switching).
  const go = () => {};

  // Each page as a render-able element — `page` shows one, otherwise all stack.
  const pageEls: Record<string, ReactNode> = {
    Home: <HomePage go={go} />,
    Articles: <ArticlesPage />,
    Topics: <TopicsPage go={go} />,
    About: <AboutPage go={go} />,
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-neutral-900 font-sans antialiased">
      {/* ── Masthead / Nav (visual only) ───────────────────────────────── */}
      <nav className="mx-auto max-w-6xl px-6 pt-8 pb-4">
        <div className="relative flex items-center justify-between">
          {/* page links */}
          <ul className="hidden md:flex gap-6 text-xs tracking-widest uppercase text-neutral-500">
            {pages.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
          {/* logo */}
          <span className="font-serif text-4xl md:text-5xl tracking-tight text-neutral-900 md:absolute md:left-1/2 md:-translate-x-1/2">
            Gazette
          </span>
          {/* search */}
          <div className="ml-auto md:ml-0 flex items-center gap-3 text-neutral-500">
            <Search className="size-4" />
            <span className="hidden md:inline text-xs tracking-widest uppercase">
              Jun 2026
            </span>
          </div>
        </div>
        {/* thin rule */}
        <div className="mt-4 border-t border-neutral-300" />
      </nav>

      {/* a single page, or all pages stacked */}
      {page && pageEls[page] ? (
        pageEls[page]
      ) : (
        <>
          {pageEls.Home}
          <PageDivider name="Articles" />
          {pageEls.Articles}
          <PageDivider name="Topics" />
          {pageEls.Topics}
          <PageDivider name="About" />
          {pageEls.About}
        </>
      )}

      {/* ── Footer ─────────────────────────────────────────────────────── */}
      <footer className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="font-serif text-3xl tracking-tight">Gazette</div>
            <p className="mt-3 text-sm text-neutral-500 leading-relaxed">
              Independent editorial since 2019. Writing that lasts.
            </p>
          </div>
          {/* link columns (visual only) */}
          {([
            ["Sections", ["Culture", "Tech", "Design", "Travel", "Ideas"]],
            ["Read", ["Latest", "The Archive", "Editor's Picks", "Topics"]],
            ["About", ["Our Story", "Editors", "Contributors", "Principles"]],
            ["Follow", ["Newsletter", "RSS", "Home", "Topics"]],
          ] as [string, string[]][]).map(([title, links]) => (
            <div key={title}>
              <p className="font-mono text-[10px] tracking-widest uppercase text-neutral-400 mb-4">
                {title}
              </p>
              <ul className="space-y-2.5 text-sm text-neutral-600">
                {links.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 border-t border-neutral-200 pt-6 flex flex-col sm:flex-row justify-between gap-3">
          <p className="font-mono text-[11px] text-neutral-400 tracking-wider">
            &copy; 2026 Gazette Publications. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-neutral-400 tracking-wider">
            Privacy &nbsp;·&nbsp; Terms &nbsp;·&nbsp; Cookies
          </p>
        </div>
      </footer>
    </div>
  );
}
