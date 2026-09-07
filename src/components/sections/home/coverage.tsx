import { HoverEffect } from "@/components/ui/aceternity/card-hover-effect";
import { SectionHeading } from "@/components/layout/section-heading";
import { coverageSection } from "@/lib/content";

export function CoverageSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading
          eyebrow={coverageSection.eyebrow}
          title={coverageSection.heading}
        />
        <HoverEffect items={coverageSection.items} className="mt-6" />
      </div>
    </section>
  );
}
