"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Loader2, RotateCcw, Sparkles, Wand2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import type { SiteDraft } from "@/lib/draft-schema";
import { DraftSite } from "./draft-site";

type Template = {
  slug: string;
  name: string;
  accent: string;
  category: string;
};

type Usage = { used: number; remaining: number; limit: number };

type Status = "idle" | "generating" | "done" | "error";

const tones = ["Modern & confident", "Warm & friendly", "Bold & playful", "Minimal & premium"];

export function BuildStudio({
  template,
  initialUsage,
  signedIn,
}: {
  template: Template;
  initialUsage: Usage;
  signedIn: boolean;
}) {
  const [businessName, setBusinessName] = useState("");
  const [industry, setIndustry] = useState(template.category);
  const [description, setDescription] = useState("");
  const [tone, setTone] = useState(tones[0]);

  const [status, setStatus] = useState<Status>("idle");
  const [draft, setDraft] = useState<SiteDraft | null>(null);
  const [source, setSource] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [usage, setUsage] = useState<Usage>(initialUsage);

  const exhausted = usage.remaining <= 0;

  async function generate(e?: React.FormEvent) {
    e?.preventDefault();
    if (!businessName.trim()) {
      setError("Enter a business name first.");
      return;
    }
    setStatus("generating");
    setError(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: template.slug,
          businessName,
          industry,
          description,
          tone,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.status === 401) {
        setStatus("error");
        setError("Please sign in to generate a draft.");
        return;
      }
      if (res.status === 429) {
        if (data.usage) setUsage(data.usage as Usage);
        setStatus("error");
        setError(
          data.error ??
            `You've used all ${usage.limit} free drafts. Request a build to continue.`,
        );
        return;
      }
      if (!res.ok) {
        throw new Error(data.error ?? "Generation failed");
      }

      setDraft(data.draft as SiteDraft);
      setSource(data.source as string);
      if (data.usage) setUsage(data.usage as Usage);
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[360px_1fr]">
      {/* wizard */}
      <div className="lg:sticky lg:top-20 lg:self-start">
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <div className="flex items-center gap-2 text-sm font-medium text-indigo-300">
            <Wand2 className="size-4" />
            AI draft builder
          </div>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight">
            Make {template.name} yours
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Tell us about your business. We&apos;ll draft a first version of the
            site instantly — then our studio finishes and launches it.
          </p>

          <form onSubmit={generate} className="mt-6 grid gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="bn">Business name</Label>
              <Input
                id="bn"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Northwind Coffee"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="ind">Industry</Label>
              <Input
                id="ind"
                value={industry}
                onChange={(e) => setIndustry(e.target.value)}
                placeholder="e.g. specialty café"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="desc">What do you do? (optional)</Label>
              <Textarea
                id="desc"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="A line or two about your product, customers, and what makes you different."
              />
            </div>
            <div className="grid gap-1.5">
              <Label>Tone</Label>
              <div className="flex flex-wrap gap-2">
                {tones.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTone(t)}
                    className={cn(
                      "rounded-full border px-3 py-1.5 text-xs transition-colors",
                      tone === t
                        ? "border-white/0 bg-white text-black"
                        : "border-white/15 text-muted-foreground hover:border-white/30 hover:text-foreground",
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {error && <p className="text-sm text-destructive">{error}</p>}

            <Button
              type="submit"
              size="lg"
              disabled={status === "generating" || exhausted || !signedIn}
            >
              {status === "generating" ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Generating draft…
                </>
              ) : (
                <>
                  <Sparkles className="size-4" />
                  {draft ? "Regenerate draft" : "Generate my draft"}
                </>
              )}
            </Button>

            {/* quota / auth status */}
            <div className="text-center text-xs text-muted-foreground">
              {!signedIn ? (
                <span>Sign in to use the AI builder.</span>
              ) : exhausted ? (
                <span className="text-amber-400">
                  You&apos;ve used all {usage.limit} free drafts.
                </span>
              ) : (
                <span>
                  {usage.remaining} of {usage.limit} free drafts left
                </span>
              )}
            </div>
          </form>

          {draft && (
            <div className="mt-4 grid gap-2 border-t border-white/10 pt-4">
              <Button variant="outline" className="border-white/15" asChild>
                <Link
                  href={`?inquiry=${template.slug}`}
                  scroll={false}
                  onClick={() => {
                    // Hand the generated draft to the inquiry dialog (mounted
                    // globally, opened via query param) through sessionStorage.
                    try {
                      sessionStorage.setItem(
                        `inquiry-draft:${template.slug}`,
                        JSON.stringify({
                          draft,
                          brief: { businessName, industry, description, tone },
                          source,
                        }),
                      );
                    } catch {
                      // sessionStorage unavailable (private mode) — non-fatal.
                    }
                  }}
                >
                  Request this build
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              {source && source !== "claude" && (
                <p className="text-center text-[11px] text-muted-foreground">
                  Preview generated in offline mode (no API key) — copy is
                  illustrative.
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      {/* preview */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <span className="size-2.5 rounded-full bg-white/15" />
          <div className="ml-2 truncate rounded bg-white/[0.06] px-3 py-1 text-xs text-muted-foreground">
            {draft ? `${draft.brand.toLowerCase().replace(/\s+/g, "")}.com` : "your-site.com"}
          </div>
        </div>

        {draft ? (
          <div className="max-h-[78vh] overflow-y-auto">
            <DraftSite draft={draft} accent={template.accent} />
          </div>
        ) : (
          <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 p-10 text-center">
            <div
              className={cn(
                "grid size-14 place-items-center rounded-2xl bg-gradient-to-br text-white",
                template.accent,
              )}
            >
              <Wand2 className="size-6" />
            </div>
            <div>
              <p className="font-medium">Your live preview appears here</p>
              <p className="mt-1 max-w-sm text-sm text-muted-foreground">
                Fill in the form and hit{" "}
                <span className="text-foreground">Generate my draft</span> — the{" "}
                {template.name} template will fill with your content in seconds.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
