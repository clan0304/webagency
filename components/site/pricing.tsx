import { ArrowRight, Check, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { packages } from "@/lib/packages";

export function Pricing() {
  return (
    <section id="pricing" className="scroll-mt-20 border-t border-white/5 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium text-sky-400">Pricing</span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            One-time build, and the code is yours
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Pick a design, we tailor and build it, then hand over the full source
            — repo, database, and a deploy guide. No lock-in, no monthly fee.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {packages.map((plan) => (
            <div
              key={plan.id}
              className={cn(
                "relative flex flex-col rounded-2xl border p-6",
                plan.highlighted
                  ? "border-indigo-400/50 bg-gradient-to-b from-indigo-500/10 to-transparent"
                  : "border-white/10 bg-white/[0.02]",
              )}
            >
              {plan.highlighted && (
                <span className="absolute -top-3 left-6 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-3 py-1 text-xs font-medium text-white">
                  Most popular
                </span>
              )}
              <h3 className="font-semibold">{plan.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{plan.blurb}</p>
              <p className="mt-2 text-xs font-medium text-sky-400/90">
                Best for {plan.bestFor}
              </p>
              <div className="mt-5 flex items-baseline gap-2">
                <span className="text-4xl font-semibold tracking-tight">
                  {plan.price}
                </span>
                <span className="text-sm text-muted-foreground">{plan.note}</span>
              </div>
              <ul className="mt-6 grow space-y-2.5 text-sm">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-sky-400" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
                {plan.excludes?.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Minus className="mt-0.5 size-4 shrink-0 text-muted-foreground/50" />
                    <span className="text-muted-foreground/60">{item}</span>
                  </li>
                ))}
              </ul>
              <Button
                className="mt-7"
                variant={plan.highlighted ? "default" : "outline"}
                asChild
              >
                <a
                  href={
                    plan.id === "custom"
                      ? "?inquiry=general&pkg=custom"
                      : `#templates`
                  }
                >
                  {plan.cta}
                  <ArrowRight className="size-4" />
                </a>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
