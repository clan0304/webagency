import Link from "next/link";
import { cn } from "@/lib/utils";
import { templates, type Template } from "@/lib/templates";
import { TemplatePreview } from "@/components/site/template-preview";

// Marketplace-style "you might also like" row below the demo. Picks the closest
// templates: same use case first, then same category, then fills to three.
function pickSimilar(current: Template): Template[] {
  const others = templates.filter((t) => t.slug !== current.slug && t.demo);
  const sameUseCase = others.filter((t) => t.useCase && t.useCase === current.useCase);
  const sameCategory = others.filter(
    (t) => t.category === current.category && !sameUseCase.includes(t),
  );
  const rest = others.filter(
    (t) => !sameUseCase.includes(t) && !sameCategory.includes(t),
  );
  return [...sameUseCase, ...sameCategory, ...rest].slice(0, 3);
}

export function SimilarTemplates({ template }: { template: Template }) {
  const similar = pickSimilar(template);
  if (similar.length === 0) return null;

  return (
    <section className="border-t border-white/10 bg-zinc-950 text-white">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <p className="text-sm font-medium text-indigo-400">Similar templates</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight">
          You might also like
        </h2>

        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {similar.map((t) => (
            <Link
              key={t.slug}
              href={`/templates/${t.slug}`}
              className="group block overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] transition-colors hover:border-white/25 hover:bg-white/[0.04]"
            >
              <TemplatePreview template={t} />
              <div className="flex items-center justify-between gap-2 p-4">
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  {t.useCase && (
                    <div className="mt-0.5 text-xs text-white/50">{t.useCase}</div>
                  )}
                </div>
                <span
                  className={cn(
                    "bg-gradient-to-r bg-clip-text text-xs font-medium text-transparent",
                    t.accent,
                  )}
                >
                  {t.category}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
