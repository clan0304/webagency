import { TemplatePreview } from "@/components/site/template-preview";
import type { Template } from "@/lib/templates";

// The template's pages shown as scaled thumbnails (not full-screen) — one per row
// on mobile, two per row on larger screens. Capped to a handful so the overview
// stays scannable.
const MAX_PAGES = 4;

export function TemplatePages({ template }: { template: Template }) {
  const pages = (template.pages ?? ["Home"]).slice(0, MAX_PAGES);

  return (
    <section className="bg-zinc-950 text-white">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <p className="text-sm font-medium text-indigo-400">Pages</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">
          {pages.length} pages in this template
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {pages.map((p) => (
            <div
              key={p}
              className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]"
            >
              <TemplatePreview template={template} page={p} />
              <div className="px-4 py-3 text-sm font-medium">{p}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
