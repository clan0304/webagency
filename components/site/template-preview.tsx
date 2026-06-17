"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { PreviewLayout, Template } from "@/lib/templates";

// Live preview: an iframe of the real demo page (/preview/[slug]) rendered at a
// fixed desktop width and scaled down to fit the card. No image assets — the
// thumbnail is always in sync with the actual demo. The CSS skeleton below acts
// as a placeholder until the iframe loads (and as a fallback for non-demo cards).

// The iframe renders at this logical width, then scales to the container.
const BASE_WIDTH = 1280;
// Frame aspect (16:10) → how much vertical space the scaled iframe shows.
const ASPECT_H = 10 / 16;

function Bar({ className }: { className?: string }) {
  return <div className={cn("rounded-full bg-white/10", className)} />;
}

function Tile({ className }: { className?: string }) {
  return <div className={cn("rounded-md bg-white/[0.06]", className)} />;
}

function Layout({ layout, accent }: { layout: PreviewLayout; accent: string }) {
  const glow = cn("bg-gradient-to-br", accent);

  switch (layout) {
    case "hero":
      return (
        <div className="flex h-full flex-col items-center justify-center gap-2 px-6 text-center">
          <Bar className="h-1.5 w-16 opacity-60" />
          <div className={cn("h-3 w-3/5 rounded-full", glow)} />
          <Bar className="h-1.5 w-2/3" />
          <Bar className="h-1.5 w-1/2" />
          <div className="mt-1 flex gap-1.5">
            <div className={cn("h-3 w-12 rounded-md", glow)} />
            <Bar className="h-3 w-12 bg-white/15" />
          </div>
          <Tile className={cn("mt-2 h-10 w-4/5 opacity-90", glow, "rounded-lg")} />
        </div>
      );
    case "dashboard":
      return (
        <div className="flex h-full gap-2 p-3">
          <div className="flex w-1/5 flex-col gap-1.5">
            <div className={cn("h-3 w-3/4 rounded", glow)} />
            <Bar className="h-1.5 w-full" />
            <Bar className="h-1.5 w-5/6" />
            <Bar className="h-1.5 w-4/6" />
            <Bar className="h-1.5 w-5/6" />
          </div>
          <div className="flex flex-1 flex-col gap-2">
            <div className="grid grid-cols-3 gap-2">
              <Tile className="h-7" />
              <Tile className="h-7" />
              <Tile className="h-7" />
            </div>
            <Tile className={cn("flex-1", "bg-gradient-to-tr", accent, "opacity-30")} />
          </div>
        </div>
      );
    case "commerce":
      return (
        <div className="flex h-full flex-col gap-2 p-3">
          <div className="flex items-center justify-between">
            <div className={cn("h-2.5 w-12 rounded", glow)} />
            <div className="flex gap-1">
              <Bar className="h-1.5 w-6" />
              <Bar className="h-1.5 w-6" />
              <Bar className="h-1.5 w-6" />
            </div>
          </div>
          <div className="grid flex-1 grid-cols-3 gap-2">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-1">
                <Tile className={cn("flex-1", "bg-gradient-to-b", accent, "opacity-25")} />
                <Bar className="h-1 w-3/4" />
                <Bar className="h-1 w-1/2" />
              </div>
            ))}
          </div>
        </div>
      );
    case "gallery":
      return (
        <div className="grid h-full grid-cols-3 grid-rows-2 gap-1.5 p-3">
          <Tile className={cn("row-span-2", "bg-gradient-to-b", accent, "opacity-30")} />
          <Tile className="opacity-80" />
          <Tile className={cn("bg-gradient-to-tr", accent, "opacity-20")} />
          <Tile className={cn("bg-gradient-to-br", accent, "opacity-25")} />
          <Tile className="opacity-80" />
        </div>
      );
    case "split":
      return (
        <div className="flex h-full items-center gap-3 p-4">
          <div className="flex w-1/2 flex-col gap-1.5">
            <Bar className="h-1.5 w-12 opacity-60" />
            <div className={cn("h-3 w-full rounded-full", glow)} />
            <Bar className="h-1.5 w-5/6" />
            <Bar className="h-1.5 w-3/4" />
            <div className={cn("mt-1 h-3 w-14 rounded-md", glow)} />
          </div>
          <Tile className={cn("h-4/5 w-1/2", "bg-gradient-to-br", accent, "opacity-90", "rounded-xl")} />
        </div>
      );
    case "editorial":
      return (
        <div className="flex h-full flex-col gap-2 p-4">
          <div className={cn("h-3.5 w-4/5 rounded-full", glow)} />
          <Bar className="h-1.5 w-1/3 opacity-60" />
          <div className="flex flex-1 gap-3 pt-1">
            <div className="flex flex-1 flex-col gap-1.5">
              <Bar className="h-1.5 w-full" />
              <Bar className="h-1.5 w-full" />
              <Bar className="h-1.5 w-5/6" />
              <Bar className="h-1.5 w-full" />
              <Bar className="h-1.5 w-2/3" />
            </div>
            <Tile className={cn("w-1/3", "bg-gradient-to-b", accent, "opacity-30")} />
          </div>
        </div>
      );
  }
}

/** Abstract CSS mockup — placeholder while the iframe loads, fallback otherwise. */
function Skeleton({ template }: { template: Template }) {
  return (
    <>
      {/* ambient accent glow */}
      <div
        className={cn(
          "pointer-events-none absolute -top-16 left-1/2 h-40 w-40 -translate-x-1/2 rounded-full bg-gradient-to-br opacity-25 blur-3xl transition-opacity duration-500 group-hover:opacity-50",
          template.accent,
        )}
      />
      {/* browser chrome */}
      <div className="flex items-center gap-1.5 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <div className="ml-2 h-3 flex-1 rounded-full bg-white/[0.06]" />
      </div>
      <div className="absolute inset-x-0 bottom-0 top-7">
        <Layout layout={template.layout} accent={template.accent} />
      </div>
    </>
  );
}

export function TemplatePreview({
  template,
  page,
}: {
  template: Template;
  /** When set, preview a single page (/preview/[slug]/[page]) instead of the home stack. */
  page?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.25);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);

  // Scale the fixed-width iframe to the card's actual width.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setScale(entry.contentRect.width / BASE_WIDTH);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Only mount the iframe once the card nears the viewport (20 cards = 20 pages).
  useEffect(() => {
    const el = containerRef.current;
    if (!el || !template.demo) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [template.demo]);

  return (
    <div
      ref={containerRef}
      className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl border-b border-white/10 bg-zinc-950"
    >
      {/* skeleton underneath — fades out when the live preview is ready */}
      <div
        className={cn(
          "absolute inset-0 transition-opacity duration-500",
          loaded ? "opacity-0" : "opacity-100",
        )}
      >
        <Skeleton template={template} />
      </div>

      {template.demo && visible && (
        <iframe
          src={page ? `/preview/${template.slug}/${page}` : `/preview/${template.slug}`}
          title={`${template.name}${page ? ` — ${page}` : ""} preview`}
          aria-hidden
          tabIndex={-1}
          scrolling="no"
          loading="lazy"
          onLoad={() => setLoaded(true)}
          className={cn(
            "pointer-events-none absolute left-0 top-0 origin-top-left border-0 transition-opacity duration-700",
            loaded ? "opacity-100" : "opacity-0",
          )}
          style={{
            width: BASE_WIDTH,
            height: BASE_WIDTH * ASPECT_H,
            transform: `scale(${scale})`,
          }}
        />
      )}
    </div>
  );
}
