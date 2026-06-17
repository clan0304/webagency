import { notFound } from "next/navigation";
import { demos } from "@/components/demos/registry";

// Bare demo render (no DemoBar, non-interactive) used as the iframe source for the
// gallery's live thumbnail previews. SSG — one static page per demo slug.

export const dynamic = "force-static";

export function generateStaticParams() {
  return Object.keys(demos).map((slug) => ({ slug }));
}

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const Demo = demos[slug];
  if (!Demo) notFound();

  return (
    <div className="pointer-events-none select-none">
      <Demo />
    </div>
  );
}
