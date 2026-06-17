import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

// Sits above every demo. Keeps the "this is a template you can pick" framing and
// links into the inquiry flow ("Use this design" → request a tailored demo). Dark.
export function DemoBar({ name, slug }: { name: string; slug: string }) {
  return (
    <div className="sticky top-0 z-[60] border-b border-white/10 bg-zinc-950/80 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/#templates"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm text-white/70 transition-colors hover:text-white"
        >
          <ArrowLeft className="size-4" />
          <span className="hidden sm:inline">All templates</span>
          <span className="sm:hidden">Back</span>
        </Link>

        <div className="hidden items-center gap-2 text-sm lg:flex">
          <span className="inline-block size-1.5 animate-pulse rounded-full bg-emerald-400" />
          <span className="text-white/60">Live demo —</span>
          <span className="font-medium">{name}</span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href={`/#templates`}
            className="hidden items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-sm font-medium text-white transition-colors hover:bg-white/10 sm:inline-flex"
          >
            Browse all
          </Link>
          <Link
            href={`?inquiry=${slug}`}
            scroll={false}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-4 py-1.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
          >
            <span className="hidden sm:inline">Use this design</span>
            <span className="sm:hidden">Use this</span>
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
