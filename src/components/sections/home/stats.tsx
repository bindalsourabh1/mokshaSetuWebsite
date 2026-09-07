import { statsSection } from "@/lib/content";

export function StatsSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <p className="mx-auto max-w-3xl text-center font-display text-xl leading-relaxed text-cream/80 sm:text-2xl">
          {statsSection.label}
        </p>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {statsSection.items.map((stat) => (
            <div
              key={stat.value}
              className="rounded-2xl border border-white/10 bg-paper/[0.03] p-8 text-center"
            >
              <div className="font-display text-4xl font-semibold text-gold-soft sm:text-5xl">
                {stat.value}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-cream/70">
                {stat.label}
              </p>
              <p className="mt-4 text-xs text-cream/40">
                Source: {stat.source}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
