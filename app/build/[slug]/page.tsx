import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { templates } from "@/lib/templates";
import { BuildStudio } from "@/components/draft/build-studio";
import { site } from "@/lib/site";
import { resolveUser } from "@/lib/auth";
import { peekDraftQuota } from "@/lib/usage";

// Per-request: reads the signed-in user and their remaining quota.
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const template = templates.find((t) => t.slug === slug);
  if (!template) return {};
  return {
    title: `Build with AI — ${template.name} · ${site.name}`,
    description: `Generate a first draft of your ${template.category} site from the ${template.name} template.`,
  };
}

export default async function BuildPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const template = templates.find((t) => t.slug === slug);
  if (!template) notFound();

  const { configured, userId } = await resolveUser();
  const usage = await peekDraftQuota(userId ?? "dev-user");
  const signedIn = !configured || Boolean(userId);

  return (
    <main className="min-h-screen">
      <div className="border-b border-white/10">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
          <Link
            href={`/templates/${template.slug}`}
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to {template.name} demo
          </Link>
          <span className="text-sm text-muted-foreground">{site.name}</span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 py-10">
        <BuildStudio
          template={{
            slug: template.slug,
            name: template.name,
            accent: template.accent,
            category: template.category,
          }}
          initialUsage={usage}
          signedIn={signedIn}
        />
      </div>
    </main>
  );
}
