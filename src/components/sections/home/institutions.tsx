import { InfiniteMovingCards } from "@/components/ui/aceternity/infinite-moving-cards";
import { PrimaryCta } from "@/components/layout/cta-buttons";
import { SectionHeading } from "@/components/layout/section-heading";
import { institutionsSection } from "@/lib/content";

export function InstitutionsSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow={institutionsSection.eyebrow}
          title={institutionsSection.heading}
        />
        <p className="mx-auto mt-6 max-w-3xl text-center leading-relaxed text-cream/70">
          {institutionsSection.body}
        </p>
        <ul className="mx-auto mt-10 max-w-3xl space-y-3">
          {institutionsSection.points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-cream/75">
              <span className="mt-0.5 text-gold" aria-hidden>
                ✦
              </span>
              <span className="text-sm leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <PrimaryCta
            label={institutionsSection.cta.label}
            href={institutionsSection.cta.href}
          />
        </div>
        <p className="mt-16 text-center text-xs text-cream/45">
          {institutionsSection.marqueeCaption}
        </p>
        <InfiniteMovingCards
          items={institutionsSection.marquee}
          duration="45s"
          className="mt-2"
        />
      </div>
    </section>
  );
}
