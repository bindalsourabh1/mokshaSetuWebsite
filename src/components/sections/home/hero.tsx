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
        fill="rgba(16,185,129,0.22)"
      />
      <div className="absolute inset-0 bg-grid-graphite [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-28 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-emerald/15 blur-[120px]"
      />
      <div className="relative mx-auto max-w-5xl px-6 text-center">
        <span className="inline-block rounded-full border border-emerald/30 bg-emerald/10 px-4 py-1.5 text-xs font-medium tracking-wide text-emerald-soft">
          {hero.badge}
        </span>
        <h1 className="mt-8 font-display text-4xl font-semibold leading-[1.15] text-mist sm:text-5xl md:text-6xl">
          {hero.headlineStart}
          <br />
          <span className="bg-gradient-to-r from-emerald-soft via-emerald to-teal-300 bg-clip-text text-transparent">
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
        <div className="mx-auto mt-10 grid max-w-4xl gap-4 text-left sm:grid-cols-3">
          {hero.trustBadges.map((badge) => (
            <div
              key={badge.title}
              className="rounded-2xl border border-white/10 bg-card/[0.04] p-5 backdrop-blur-sm transition-colors duration-300 hover:border-emerald/40"
            >
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald/15 text-lg"
                aria-hidden
              >
                {badge.icon}
              </div>
              <h3 className="mt-4 font-display text-base font-semibold text-mist">
                {badge.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-mist/60">
                {badge.body}
              </p>
            </div>
          ))}
        </div>
        <BridgeVisual className="mx-auto mt-16" />
      </div>
    </section>
  );
}
