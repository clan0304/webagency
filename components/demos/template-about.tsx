import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Template } from "@/lib/templates";

// Marketplace-style info panel rendered BELOW the page grid — an easy read on what
// the template is, which pages it ships with, and who it suits.

function Chips({ items }: { items: string[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map((t) => (
        <span
          key={t}
          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-sm text-white/85"
        >
          {t}
        </span>
      ))}
    </div>
  );
}

function Label({ children }: { children: string }) {
  return (
    <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40">
      {children}
    </h3>
  );
}

export function TemplateAbout({ template }: { template: Template }) {
  return (
    <section className="border-t border-white/10 bg-zinc-950 text-white">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <p className="text-sm font-medium text-indigo-400">About this template</p>
        <h2 className="mt-2 text-3xl font-semibold tracking-tight">
          {template.name}
        </h2>

        {template.description && (
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">
            {template.description}
          </p>
        )}

        <div className="mt-12 grid gap-x-12 gap-y-10 border-t border-white/10 pt-10 sm:grid-cols-2">
          {template.pages && template.pages.length > 0 && (
            <div>
              <Label>Pages included</Label>
              <Chips items={template.pages} />
            </div>
          )}

          <div>
            <Label>Highlights</Label>
            <Chips items={template.tags} />
          </div>

          <div>
            <Label>Best for</Label>
            <p className="mt-3 text-base text-white/85">
              {template.useCase ? `${template.useCase} · ` : ""}
              {template.category}
            </p>
          </div>

          <div>
            <Label>Every build includes</Label>
            <ul className="mt-3 space-y-1.5 text-base text-white/75">
              <li>Tailored to your brand</li>
              <li>Responsive &amp; multi-page</li>
              <li className="text-white/90">You own the source code</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4">
          <Button size="lg" asChild>
            <Link href={`?inquiry=${template.slug}`} scroll={false}>
              Use this design
              <ArrowUpRight className="size-4" />
            </Link>
          </Button>
          <Link
            href="/#templates"
            className={cn(
              "text-sm text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline",
            )}
          >
            Browse all templates
          </Link>
        </div>
      </div>
    </section>
  );
}
