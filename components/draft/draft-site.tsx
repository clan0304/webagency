import { ArrowRight, Check, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import type { SiteDraft } from "@/lib/draft-schema";

// Renders a SiteDraft into a polished, light landing page. Layout is fixed;
// all copy is data-driven, and the accent gradient is themed per template.
export function DraftSite({
  draft,
  accent,
}: {
  draft: SiteDraft;
  accent: string;
}) {
  return (
    <div className="bg-white font-sans text-neutral-900">
      {/* nav */}
      <nav className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
        <span className="flex items-center gap-2 font-semibold tracking-tight">
          <span className={cn("size-6 rounded-md bg-gradient-to-br", accent)} />
          {draft.brand}
        </span>
        <div className="hidden gap-6 text-sm text-neutral-500 sm:flex">
          <span>Features</span>
          <span>About</span>
          <span>Pricing</span>
        </div>
        <span
          className={cn(
            "rounded-full bg-gradient-to-r px-4 py-1.5 text-sm font-medium text-white",
            accent,
          )}
        >
          {draft.hero.ctaPrimary}
        </span>
      </nav>

      {/* hero */}
      <header className="relative overflow-hidden px-6 py-20 text-center">
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 -top-24 -z-0 mx-auto h-48 w-2/3 rounded-full bg-gradient-to-br opacity-20 blur-3xl",
            accent,
          )}
        />
        <div className="relative mx-auto max-w-2xl">
          <p className="text-sm font-medium uppercase tracking-widest text-neutral-400">
            {draft.tagline}
          </p>
          <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.1] tracking-tight md:text-5xl">
            {draft.hero.headline}
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-pretty text-lg text-neutral-600">
            {draft.hero.subheadline}
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <span
              className={cn(
                "inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r px-6 py-3 text-sm font-medium text-white",
                accent,
              )}
            >
              {draft.hero.ctaPrimary}
              <ArrowRight className="size-4" />
            </span>
            <span className="rounded-full border border-neutral-300 px-6 py-3 text-sm font-medium">
              {draft.hero.ctaSecondary}
            </span>
          </div>
        </div>
      </header>

      {/* stats */}
      <section className="border-y border-neutral-200 bg-neutral-50 py-10">
        <div className="mx-auto grid max-w-4xl grid-cols-2 gap-6 px-6 text-center md:grid-cols-4">
          {draft.stats.map((s, i) => (
            <div key={i}>
              <div
                className={cn(
                  "bg-gradient-to-r bg-clip-text text-3xl font-semibold text-transparent",
                  accent,
                )}
              >
                {s.value}
              </div>
              <div className="mt-1 text-sm text-neutral-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* features */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-6 sm:grid-cols-2">
          {draft.features.map((f, i) => (
            <div
              key={i}
              className="rounded-2xl border border-neutral-200 bg-white p-6"
            >
              <div
                className={cn(
                  "grid size-9 place-items-center rounded-lg bg-gradient-to-br text-white",
                  accent,
                )}
              >
                <Check className="size-4" />
              </div>
              <h3 className="mt-4 font-semibold tracking-tight">{f.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                {f.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* about */}
      <section className="border-y border-neutral-200 bg-neutral-50 px-6 py-20">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-balance text-3xl font-semibold tracking-tight">
              {draft.about.title}
            </h2>
            <p className="mt-4 text-pretty text-neutral-600">
              {draft.about.body}
            </p>
          </div>
          <div
            className={cn(
              "relative aspect-[4/3] overflow-hidden rounded-2xl bg-gradient-to-br",
              accent,
            )}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,0.4),transparent_55%)]" />
          </div>
        </div>
      </section>

      {/* testimonial */}
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <Quote
          className={cn(
            "mx-auto size-8 bg-gradient-to-r bg-clip-text text-transparent",
          )}
        />
        <blockquote className="mt-5 text-balance text-2xl font-medium leading-relaxed tracking-tight">
          “{draft.testimonial.quote}”
        </blockquote>
        <div className="mt-5 text-sm text-neutral-500">
          {draft.testimonial.author} · {draft.testimonial.role}
        </div>
      </section>

      {/* final cta */}
      <section className="px-6 pb-20">
        <div
          className={cn(
            "relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-gradient-to-br px-6 py-14 text-center text-white",
            accent,
          )}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(255,255,255,0.3),transparent_60%)]" />
          <div className="relative">
            <h2 className="text-balance text-3xl font-semibold tracking-tight">
              {draft.finalCta.headline}
            </h2>
            <p className="mx-auto mt-3 max-w-md text-pretty text-white/90">
              {draft.finalCta.subtext}
            </p>
            <span className="mt-7 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-neutral-900">
              {draft.finalCta.button}
              <ArrowRight className="size-4" />
            </span>
          </div>
        </div>
      </section>

      <footer className="border-t border-neutral-200 px-6 py-8 text-center text-sm text-neutral-400">
        © 2026 {draft.brand}. Draft generated for preview.
      </footer>
    </div>
  );
}
