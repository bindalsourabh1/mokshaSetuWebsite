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
        fill="rgba(139,124,246,0.22)"
      />
      <div className="absolute inset-0 bg-grid-graphite [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-28 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-iris/15 blur-[120px]"
      />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <span className="inline-block rounded-full border border-iris/30 bg-iris/10 px-4 py-1.5 text-xs font-medium tracking-wide text-iris-soft">
          {hero.badge}
        </span>
        <h1 className="mt-8 font-display text-4xl font-semibold leading-[1.15] text-mist sm:text-5xl md:text-6xl">
          {hero.headlineStart}
          <br />
          <span className="bg-gradient-to-r from-iris-soft via-iris to-fuchsia-400 bg-clip-text text-transparent">
            {hero.headlineEmphasis}
          </span>
        </h1>
        <TextGenerateEffect
          words={hero.sub}
          className="mx-auto mt-6 max-w-2xl text-base text-mist/70 sm:text-lg"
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
              className="flex items-center gap-1.5 text-xs text-mist/55"
            >
              <span className="text-iris" aria-hidden>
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
