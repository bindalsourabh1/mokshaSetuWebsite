import { Spotlight } from "@/components/ui/aceternity/spotlight";
import { TextGenerateEffect } from "@/components/ui/aceternity/text-generate-effect";
import { AppStoreBadges, PrimaryCta, SecondaryCta } from "@/components/layout/cta-buttons";
import { hero } from "@/lib/content";
import { BridgeVisual } from "./bridge-visual";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pb-20 pt-36 md:pt-44">
      <Spotlight
        className="-top-40 left-0 md:-top-20 md:left-60"
        fill="rgba(201,162,75,0.22)"
      />
      <div className="absolute inset-0 bg-grid-navy [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <span className="inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1.5 text-xs font-medium tracking-wide text-gold-soft">
          {hero.badge}
        </span>
        <h1 className="mt-8 font-display text-4xl font-semibold leading-[1.15] text-cream sm:text-5xl md:text-6xl">
          {hero.headlineStart}
          <br />
          <span className="text-gold-soft">{hero.headlineEmphasis}</span>
        </h1>
        <TextGenerateEffect
          words={hero.sub}
          className="mx-auto mt-6 max-w-2xl text-base text-cream/70 sm:text-lg"
        />
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <PrimaryCta label={hero.primaryCta.label} href={hero.primaryCta.href} />
          <SecondaryCta
            label={hero.secondaryCta.label}
            href={hero.secondaryCta.href}
          />
        </div>
        <AppStoreBadges className="mt-8" />
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {hero.trustChips.map((chip) => (
            <span
              key={chip}
              className="flex items-center gap-1.5 text-xs text-cream/55"
            >
              <span className="text-gold" aria-hidden>
                ✦
              </span>
              {chip}
            </span>
          ))}
        </div>
        <BridgeVisual className="mx-auto mt-16" />
      </div>
    </section>
  );
}
