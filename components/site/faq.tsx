"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Do I own the design and the code?",
    a: "Yes. Once your project is delivered and paid, the design and full source code are yours — no lock-in, no licensing fees.",
  },
  {
    q: "Can you customize a template beyond the demo?",
    a: "Always. The templates are starting points. We adapt layout, colors, copy, and add any sections or features your brand needs.",
  },
  {
    q: "How long does a project take?",
    a: "A template-based Launch project typically ships in about a week. Growth projects run 2–4 weeks, and custom builds depend on scope — we share a timeline upfront.",
  },
  {
    q: "What do you build with?",
    a: "Modern, fast stacks — usually Next.js, React, and Tailwind CSS — deployed on reliable hosting with analytics wired in. Everything is mobile-first and SEO-ready.",
  },
  {
    q: "What if I don't see a template I like?",
    a: "Tell us what you're after. We either adapt the closest match or design something original under a Custom engagement.",
  },
  {
    q: "Do you offer ongoing support?",
    a: "Yes. We offer maintenance and growth retainers after launch for updates, new pages, and experiments.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="scroll-mt-20 border-t border-white/5 py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="text-center">
          <span className="text-sm font-medium text-fuchsia-400">FAQ</span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            Questions, answered
          </h2>
        </div>

        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {faqs.map((faq, i) => (
            <div key={faq.q}>
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left"
                aria-expanded={open === i}
              >
                <span className="font-medium">{faq.q}</span>
                <ChevronDown
                  className={`size-5 shrink-0 text-muted-foreground transition-transform ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {open === i && (
                <p className="-mt-1 pb-5 text-sm leading-relaxed text-muted-foreground">
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
