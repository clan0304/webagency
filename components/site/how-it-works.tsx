import { MousePointerClick, Palette, Rocket } from "lucide-react";

const steps = [
  {
    icon: MousePointerClick,
    title: "1. Pick a design",
    body: "Browse the library and choose the template that matches your brand and goals. No commitment to start.",
  },
  {
    icon: Palette,
    title: "2. Make it yours",
    body: "Tell us your content, colors, and must-have features. We tailor the design to fit — not a cookie-cutter clone.",
  },
  {
    icon: Rocket,
    title: "3. We build & launch",
    body: "Our studio builds it production-ready and ships it live, with hosting, analytics, and handoff included.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-20 border-t border-white/5 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium text-fuchsia-400">
            How it works
          </span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            From design to launch in three steps
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.title}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-6"
            >
              <div className="grid size-11 place-items-center rounded-lg bg-gradient-to-br from-indigo-500/20 to-fuchsia-500/20 text-indigo-300">
                <step.icon className="size-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold tracking-tight">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
