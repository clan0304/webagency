"use client";

import Link from "next/link";
import { Check, Eye, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Template } from "@/lib/templates";
import { TemplatePreview } from "./template-preview";

export function TemplateCard({
  template,
  selected = false,
  onToggleSelect,
}: {
  template: Template;
  selected?: boolean;
  onToggleSelect?: (slug: string) => void;
}) {
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-xl border bg-white/[0.02] transition-colors duration-300",
        selected
          ? "border-indigo-400/60 ring-1 ring-indigo-400/40"
          : "border-white/10 hover:border-white/20 hover:bg-white/[0.04]",
      )}
    >
      {/* select toggle */}
      {onToggleSelect && (
        <button
          type="button"
          onClick={() => onToggleSelect(template.slug)}
          aria-pressed={selected}
          aria-label={
            selected ? `Deselect ${template.name}` : `Select ${template.name}`
          }
          className={cn(
            "absolute left-3 top-3 z-20 grid size-7 place-items-center rounded-full border backdrop-blur-sm transition-colors",
            selected
              ? "border-indigo-400 bg-indigo-500 text-white"
              : "border-white/30 bg-black/50 text-white/70 hover:border-white/60 hover:text-white",
          )}
        >
          {selected ? <Check className="size-4" /> : <Plus className="size-4" />}
        </button>
      )}

      <div className="absolute right-3 top-3 z-10 flex gap-1.5">
        {template.demo && (
          <Badge className="border-0 bg-emerald-500 text-white shadow-lg">
            <span className="mr-1 inline-block size-1.5 animate-pulse rounded-full bg-white" />
            Live demo
          </Badge>
        )}
        {template.popular && (
          <Badge className="border-0 bg-white text-black shadow-lg">
            Popular
          </Badge>
        )}
      </div>

      <div className="relative">
        {template.useCase && (
          <span className="absolute bottom-3 left-3 z-10 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white shadow-lg backdrop-blur-sm">
            {template.useCase}
          </span>
        )}
        {template.demo ? (
          <Link
            href={`/templates/${template.slug}`}
            aria-label={`Open ${template.name} demo`}
          >
            <TemplatePreview template={template} />
          </Link>
        ) : (
          <TemplatePreview template={template} />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-base font-semibold tracking-tight">
            {template.name}
          </h3>
          <span
            className={cn(
              "rounded-full bg-gradient-to-r bg-clip-text text-xs font-medium text-transparent",
              template.accent,
            )}
          >
            {template.category}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">
          {template.tagline}
        </p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {template.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-white/10 px-2 py-0.5 text-[11px] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            size="sm"
            variant={selected ? "default" : "outline"}
            className={cn("flex-1", !selected && "border-white/15")}
            onClick={() => onToggleSelect?.(template.slug)}
          >
            {selected ? (
              <>
                <Check className="size-4" />
                Selected
              </>
            ) : (
              <>
                <Plus className="size-4" />
                Select this design
              </>
            )}
          </Button>
          {template.demo ? (
            <Button size="sm" variant="outline" className="border-white/15" asChild>
              <Link href={`/templates/${template.slug}`}>
                <Eye className="size-4" />
                Live demo
              </Link>
            </Button>
          ) : (
            <Button
              size="sm"
              variant="outline"
              className="border-white/15"
              disabled
            >
              <Eye className="size-4" />
              Soon
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
