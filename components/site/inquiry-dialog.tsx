"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { SELECTED_TEMPLATES_KEY, templates, type Template } from "@/lib/templates";
import { packages } from "@/lib/packages";

type Status = "idle" | "submitting" | "success" | "error";

// Opened via the `?inquiry=<slug>` query param so any link can trigger it.
//  - ?inquiry=<slug>      → a single picked design
//  - ?inquiry=selection   → the multi-select tray (slugs read from sessionStorage)
//  - ?inquiry=general      → no specific design (e.g. the Custom package CTA)
export function InquiryDialog() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const inquiry = searchParams.get("inquiry");
  const pkgParam = searchParams.get("pkg");
  const open = inquiry !== null;

  const [status, setStatus] = useState<Status>("idle");
  const [pkg, setPkg] = useState<string | null>(null);
  const [slugs, setSlugs] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  // Resolve which designs this inquiry is about whenever it opens.
  useEffect(() => {
    if (!open) return;
    setStatus("idle");
    setError(null);
    setPkg(pkgParam);

    let next: string[] = [];
    if (inquiry === "selection") {
      try {
        const raw = sessionStorage.getItem(SELECTED_TEMPLATES_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        if (Array.isArray(parsed)) next = parsed.filter((s) => typeof s === "string");
      } catch {
        // storage unavailable / malformed — fall back to no specific design.
      }
    } else if (inquiry && templates.some((t) => t.slug === inquiry)) {
      next = [inquiry];
    }
    setSlugs(next);
  }, [inquiry, pkgParam, open]);

  const selected = slugs
    .map((s) => templates.find((t) => t.slug === s))
    .filter((t): t is Template => Boolean(t));

  const subject =
    selected.length === 0
      ? "your project"
      : selected.length === 1
        ? `the ${selected[0].name} design`
        : `${selected.length} designs`;

  function close() {
    router.replace(pathname, { scroll: false });
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("submitting");
    setError(null);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.get("name"),
          email: form.get("email"),
          company: form.get("company"),
          message: form.get("message"),
          package: pkg,
          templates: selected.map((t) => t.name),
          template: selected[0]?.name ?? null,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? "Something went wrong");
      }
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && close()}>
      <DialogContent className="sm:max-w-lg">
        {status === "success" ? (
          <div className="flex flex-col items-center py-6 text-center">
            <CheckCircle2 className="size-12 text-emerald-500" />
            <DialogTitle className="mt-4 text-xl">Request received</DialogTitle>
            <DialogDescription className="mt-2 max-w-sm">
              Thanks — we&apos;ve got your details for {subject}. We&apos;ll build
              a tailored demo and send it over, usually within a day or two.
            </DialogDescription>
            <Button className="mt-6" onClick={close}>
              Done
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Request a tailored demo</DialogTitle>
              <DialogDescription>
                Tell us about your site and we&apos;ll build a demo using{" "}
                {subject} — no payment until you love it.
              </DialogDescription>
            </DialogHeader>

            {selected.length > 0 && (
              <div className="grid gap-2">
                {selected.length > 1 && (
                  <span className="text-xs text-muted-foreground">
                    {selected.length} designs selected
                  </span>
                )}
                <div className="flex flex-wrap gap-2">
                  {selected.map((t) => (
                    <div
                      key={t.slug}
                      className="flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5"
                    >
                      <span
                        className={cn(
                          "size-5 shrink-0 rounded bg-gradient-to-br",
                          t.accent,
                        )}
                      />
                      <span className="text-sm font-medium">{t.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <form onSubmit={onSubmit} className="grid gap-4">
              <div className="grid gap-2 sm:grid-cols-2">
                <div className="grid gap-1.5">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" name="name" placeholder="Jane Doe" required />
                </div>
                <div className="grid gap-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="jane@company.com"
                    required
                  />
                </div>
              </div>

              <div className="grid gap-1.5">
                <Label htmlFor="company">Business name (optional)</Label>
                <Input id="company" name="company" placeholder="Acme Inc." />
              </div>

              <div className="grid gap-1.5">
                <Label>Package</Label>
                <div className="flex flex-wrap gap-2">
                  {packages.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setPkg(p.id)}
                      className={cn(
                        "rounded-full border px-3 py-1.5 text-sm transition-colors",
                        pkg === p.id
                          ? "border-white/0 bg-white text-black"
                          : "border-white/15 text-muted-foreground hover:border-white/30 hover:text-foreground",
                      )}
                    >
                      {p.name}
                      <span
                        className={cn(
                          "ml-1.5 text-xs",
                          pkg === p.id ? "text-black/60" : "text-muted-foreground/70",
                        )}
                      >
                        {p.price}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-1.5">
                <Label htmlFor="message">Describe your site</Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={3}
                  placeholder="What's the business, who's it for, and any must-have pages or features? A few lines is plenty — we'll shape the demo from this."
                />
              </div>

              {status === "error" && (
                <p className="text-sm text-destructive">{error}</p>
              )}

              <Button
                type="submit"
                size="lg"
                disabled={status === "submitting"}
                className="mt-1"
              >
                {status === "submitting" ? (
                  <>
                    <Loader2 className="size-4 animate-spin" />
                    Sending…
                  </>
                ) : (
                  <>
                    Send request
                    <ArrowRight className="size-4" />
                  </>
                )}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
