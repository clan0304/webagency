// Lightweight "trusted by" strip. Replace the wordmarks with real client logos later.
const clients = ["Northwind", "Lumen", "Quanta", "Vertex", "Halcyon", "Monot"];

export function LogoCloud() {
  return (
    <section className="border-y border-white/5 py-10">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-center text-xs uppercase tracking-widest text-muted-foreground">
          Trusted by teams shipping fast
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 opacity-60">
          {clients.map((name) => (
            <span
              key={name}
              className="text-lg font-semibold tracking-tight text-muted-foreground"
            >
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
