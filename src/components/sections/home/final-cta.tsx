import { LampContainer } from "@/components/ui/aceternity/lamp-effect";
import { AppStoreBadges } from "@/components/layout/cta-buttons";
import { finalCta } from "@/lib/content";

export function FinalCta() {
  return (
    <LampContainer>
      <h2 className="max-w-3xl font-display text-3xl font-semibold leading-tight text-mist sm:text-4xl md:text-5xl">
        {finalCta.heading}
      </h2>
      <p className="mt-5 max-w-xl text-base leading-relaxed text-mist/65">
        {finalCta.body}
      </p>
      <AppStoreBadges className="mt-8" />
    </LampContainer>
  );
}
