import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-zinc-950 px-6 py-16 text-center md:py-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(168,85,247,0.35),transparent_60%)]" />
          <div className="relative">
            <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
              Found a design you love?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-muted-foreground">
              Tell us which template caught your eye and what you need. We&apos;ll
              come back with a plan and a timeline — usually within a day.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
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
                <a href="?inquiry=general">Start a project</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
