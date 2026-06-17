import { notFound } from "next/navigation";
import { demos } from "@/components/demos/registry";
import { templates } from "@/lib/templates";

// Renders a SINGLE page of a demo (no chrome), used as the iframe source for the
// per-page thumbnail grid on the template detail page. SSG — one page per
// (slug, page) pair drawn from each template's `pages` list.

export const dynamic = "force-static";

export function generateStaticParams() {
  return templates
    .filter((t) => t.demo && t.pages)
    .flatMap((t) => t.pages!.map((page) => ({ slug: t.slug, page })));
}

export default async function PreviewPagePage({
  params,
}: {
  params: Promise<{ slug: string; page: string }>;
}) {
  const { slug, page } = await params;
  const Demo = demos[slug];
  if (!Demo) notFound();

  return (
    <div className="pointer-events-none select-none">
      <Demo page={page} />
    </div>
  );
}
