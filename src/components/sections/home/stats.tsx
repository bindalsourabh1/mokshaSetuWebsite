import { statsSection } from "@/lib/content";

export function StatsSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mx-auto max-w-3xl text-center font-display text-xl leading-relaxed text-mist/80 sm:text-2xl">
          {statsSection.label}
        </p>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {statsSection.items.map((stat) => (
            <div
              key={stat.value}
              className="rounded-2xl border border-white/10 bg-card/[0.03] p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-emerald/40 hover:shadow-[0_12px_40px_rgba(16,185,129,0.12)]"
            >
              <div className="bg-gradient-to-b from-mist to-emerald-soft bg-clip-text font-display text-4xl font-semibold text-transparent sm:text-5xl">
                {stat.value}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-mist/70">
                {stat.label}
              </p>
              <p className="mt-4 text-xs text-mist/40">
                Source: {stat.source}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

