import { LampContainer } from "@/components/ui/aceternity/lamp-effect";
import { AppStoreBadges, PrimaryCta } from "@/components/layout/cta-buttons";
import { finalCta } from "@/lib/content";

export function FinalCta() {
  return (
    <LampContainer>
      <h2 className="max-w-3xl font-display text-3xl font-semibold leading-tight text-cream sm:text-4xl md:text-5xl">
        {finalCta.heading}
      </h2>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-cream/65">
        {finalCta.body}
      </p>
      <div className="mt-8">
        <PrimaryCta label={finalCta.primary.label} href={finalCta.primary.href} />
      </div>
      <AppStoreBadges className="mt-8" />
    </LampContainer>
  );
}
