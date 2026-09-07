import Link from "next/link";
import { SectionHeading } from "@/components/layout/section-heading";
import { journeysSection } from "@/lib/content";

export function JourneysSection() {
  const journeys = [journeysSection.planner, journeysSection.nominee];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow={journeysSection.eyebrow}
          title={journeysSection.heading}
        />
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {journeys.map((journey) => (
            <Link
              key={journey.title}
              href={journey.href}
              className="group rounded-2xl border border-white/10 bg-paper/[0.03] p-10 transition-all duration-300 hover:border-gold/40 hover:bg-gold/[0.04]"
            >
              <span className="text-4xl" aria-hidden>
                {journey.emoji}
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold text-cream">
                {journey.title}
              </h3>
              <p className="mt-3 leading-relaxed text-cream/65">
                {journey.body}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-gold-soft">
                Explore the journey
                <span
                  aria-hidden
                  className="transition-transform duration-200 group-hover:translate-x-1"
                >
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
