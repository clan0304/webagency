"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import { SELECTED_TEMPLATES_KEY, useCases, templates } from "@/lib/templates";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { TemplateCard } from "./template-card";

type Filter = "All" | (typeof useCases)[number];

export function TemplatesShowcase() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<string[]>([]);
  const router = useRouter();
  const pathname = usePathname();

  // Only surface purposes that actually have a template behind them.
  const filters: Filter[] = [
    "All",
    ...useCases.filter((u) => templates.some((t) => t.useCase === u)),
  ];

  const visible = useMemo(
    () =>
      filter === "All"
        ? templates
        : templates.filter((t) => t.useCase === filter),
    [filter],
  );

  function toggle(slug: string) {
    setSelected((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug],
    );
  }

  function requestSelected() {
    if (selected.length === 0) return;
    try {
      sessionStorage.setItem(SELECTED_TEMPLATES_KEY, JSON.stringify(selected));
    } catch {
      // storage unavailable — non-fatal, dialog falls back to empty.
    }
    router.push(`${pathname}?inquiry=selection`, { scroll: false });
  }

  const selectedTemplates = selected
    .map((s) => templates.find((t) => t.slug === s))
    .filter((t): t is (typeof templates)[number] => Boolean(t));

  return (
    <section id="templates" className="scroll-mt-20 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-medium text-indigo-400">
            The template library
          </span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight md:text-4xl">
            {templates.length} designs across every kind of business
          </h2>
          <p className="mt-4 text-pretty text-muted-foreground">
            Pick one — or a few — designs that fit your business, tell us a little
            about your site, and we&apos;ll build a tailored demo for you.
          </p>
        </div>

        {/* purpose filter */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                filter === f
                  ? "border-white/0 bg-white text-black"
                  : "border-white/10 text-muted-foreground hover:border-white/30 hover:text-foreground",
              )}
            >
              {f}
            </button>
          ))}
        </div>

        {/* grid */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((template) => (
            <TemplateCard
              key={template.slug}
              template={template}
              selected={selected.includes(template.slug)}
              onToggleSelect={toggle}
            />
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted-foreground">
          Showing {visible.length} of {templates.length} templates
        </p>
      </div>

      {/* sticky selection tray */}
      {selected.length > 0 && (
        <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
          <div className="pointer-events-auto flex w-full max-w-2xl items-center gap-3 rounded-2xl border border-white/15 bg-zinc-900/90 p-2.5 pl-4 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center gap-2 overflow-hidden">
              <span className="shrink-0 text-sm font-medium">
                {selected.length} selected
              </span>
              <div className="flex -space-x-1.5">
                {selectedTemplates.slice(0, 6).map((t) => (
                  <span
                    key={t.slug}
                    title={t.name}
                    className={cn(
                      "size-6 shrink-0 rounded-full border border-zinc-900 bg-gradient-to-br",
                      t.accent,
                    )}
                  />
                ))}
              </div>
            </div>
            <button
              onClick={() => setSelected([])}
              className="ml-auto inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="size-3.5" />
              Clear
            </button>
            <Button size="sm" onClick={requestSelected}>
              Request a demo
              <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      )}
    </section>
  );
}
