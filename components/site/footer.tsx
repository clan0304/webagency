import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-white/10 py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="flex items-center gap-2 font-semibold tracking-tight">
          <span className="grid size-7 place-items-center rounded-lg bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-xs font-bold text-white">
            {site.name[0]}
          </span>
          {site.name}
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
          <a href={`mailto:${site.email}`} className="transition-colors hover:text-foreground">
            Contact
          </a>
        </nav>

        <p className="text-sm text-muted-foreground">
          © {2026} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
