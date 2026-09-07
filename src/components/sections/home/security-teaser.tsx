import Link from "next/link";
import { SectionHeading } from "@/components/layout/section-heading";
import { guardrail, securityPillars } from "@/lib/content";

export function SecurityTeaser() {
  return (
    <section className="relative bg-graphite-deep py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Security"
          title="Security that assumes nothing."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {securityPillars.slice(0, 3).map((pillar) => (
            <div
              key={pillar.title}
              className={
                pillar.highlight
                  ? "rounded-2xl border border-emerald/40 bg-emerald/[0.07] p-8 shadow-[0_0_36px_rgba(16,185,129,0.15)]"
                  : "rounded-2xl border border-white/10 bg-card/[0.03] p-8"
              }
            >
              <span className="text-3xl" aria-hidden>
                {pillar.emoji}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-mist">
                {pillar.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-mist/65">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
        <figure className="mx-auto mt-16 max-w-3xl text-center">
          <blockquote className="font-display text-2xl font-medium leading-snug text-emerald-soft sm:text-3xl">
            “{guardrail.quote}”
          </blockquote>
          <figcaption className="mt-4 text-sm text-mist/55">
            {guardrail.body}
          </figcaption>
        </figure>
        <div className="mt-12 text-center">
          <Link
            href="/security"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-soft transition-colors hover:text-emerald"
          >
            Explore security in detail
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
