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
              className="group rounded-2xl border border-white/10 bg-card/[0.03] p-10 transition-all duration-300 hover:-translate-y-1 hover:border-emerald/40 hover:bg-emerald/[0.04] hover:shadow-[0_12px_40px_rgba(16,185,129,0.12)]"
            >
              <span className="text-4xl" aria-hidden>
                {journey.emoji}
              </span>
              <h3 className="mt-6 font-display text-2xl font-semibold text-mist">
                {journey.title}
              </h3>
              <p className="mt-3 leading-relaxed text-mist/65">
                {journey.body}
              </p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-emerald-soft">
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
