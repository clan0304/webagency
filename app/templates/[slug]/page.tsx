import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { templates } from "@/lib/templates";
import { DemoBar } from "@/components/demos/demo-bar";
import { TemplatePages } from "@/components/demos/template-pages";
import { TemplateAbout } from "@/components/demos/template-about";
import { SimilarTemplates } from "@/components/demos/similar-templates";
import { demos } from "@/components/demos/registry";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return Object.keys(demos).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const template = templates.find((t) => t.slug === slug);
  if (!template) return {};
  return {
    title: `${template.name} — ${template.category} template demo · ${site.name}`,
    description: template.tagline,
  };
}

export default async function TemplateDemoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = templates.find((t) => t.slug === slug);
  const Demo = demos[slug];

  if (!template || !Demo) notFound();

  return (
    <>
      <DemoBar name={template.name} slug={template.slug} />
      <TemplatePages template={template} />
      <TemplateAbout template={template} />
      <SimilarTemplates template={template} />
    </>
  );
}
