import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { templates } from "@/lib/templates";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* background grid + glow */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_-20%,rgba(99,102,241,0.25),transparent_60%)]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
      </div>

      <div className="mx-auto flex max-w-4xl flex-col items-center px-6 pb-20 pt-24 text-center md:pb-28 md:pt-32">
        <a
          href="#templates"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-muted-foreground transition-colors hover:border-white/30 hover:text-foreground"
        >
          <Sparkles className="size-3.5 text-indigo-400" />
          {templates.length}+ trendy templates, ready to ship
          <ArrowRight className="size-3.5" />
        </a>

        <h1 className="mt-8 text-balance text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
          Pick a design.
          <br />
          <span className="bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-sky-400 bg-clip-text text-transparent">
            We build your website.
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-pretty text-lg text-muted-foreground">
          Browse a curated library of modern website designs, choose the one
          that fits your brand, and our studio turns it into a fully built,
          launch-ready site.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" className="h-12 px-7 text-base" asChild>
            <a href="#templates">
              Browse templates
              <ArrowRight className="size-4" />
            </a>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 border-white/15 px-7 text-base"
            asChild
          >
            <a href="#how-it-works">See how it works</a>
          </Button>
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          No templates locked behind a paywall · Fully custom build · Launch in
          days
        </p>
      </div>
    </section>
  );
}
