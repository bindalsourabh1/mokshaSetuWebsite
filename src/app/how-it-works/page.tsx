import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { ThemedImage } from "@/components/layout/themed-image";
import { Timeline } from "@/components/ui/aceternity/timeline";
import { FinalCta } from "@/components/sections/home/final-cta";
import { SectionHeading } from "@/components/layout/section-heading";
import { guardrail, howItWorksPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "How it works",
  description: howItWorksPage.header.sub,
};

export default function HowItWorksPage() {
  const { header, plannerJourney, willTeaser, nomineeJourney, behindTheScenes } =
    howItWorksPage;

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        sub={header.sub}
      />

      <section className="py-12">
        <figure className="mx-auto max-w-3xl px-6 text-center">
          <blockquote className="font-display text-2xl font-medium leading-snug text-mist sm:text-3xl">
            “{header.motivation.quote}”
          </blockquote>
          <figcaption className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-mist/60">
            {header.motivation.sub}
          </figcaption>
        </figure>
        <div className="relative mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl border border-line px-0">
          <ThemedImage
            image={header.image}
            className="aspect-[16/9]"
            imageClassName="brightness-95 light:brightness-100"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/20 to-transparent"
          />
        </div>
      </section>

      <section className="py-20">
        <SectionHeading
          eyebrow={plannerJourney.emoji + " " + plannerJourney.title}
          title="Set it up once, today"
        />
        <div className="mt-12">
          <Timeline data={plannerJourney.steps} />
        </div>

        <div className="mx-auto max-w-3xl px-6">
          <div className="rounded-2xl border border-emerald/25 bg-card/[0.05] p-7 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-soft">
              {willTeaser.eyebrow}
            </p>
            <h3 className="mt-3 font-display text-2xl font-semibold text-mist">
              {willTeaser.title}
            </h3>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-mist/70 md:text-base">
              {willTeaser.body}
            </p>
            <Link
              href={willTeaser.cta.href}
              className="mt-6 inline-flex h-11 items-center justify-center rounded-full border border-emerald/40 px-6 text-sm font-semibold text-emerald-soft transition-colors hover:border-emerald hover:text-emerald"
            >
              {willTeaser.cta.label}
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line/60 bg-graphite-deep py-20">
        <SectionHeading
          eyebrow={nomineeJourney.emoji + " " + nomineeJourney.title}
          title="See everything that was left for you"
        />
        <div className="mt-12">
          <Timeline data={nomineeJourney.steps} />
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading
            eyebrow="Behind the scenes"
            title={behindTheScenes.title}
          />
          <p className="mt-6 text-center font-display text-2xl text-emerald-soft">
            {behindTheScenes.intro}
          </p>
          <ul className="mt-12 space-y-4">
            {behindTheScenes.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-xl border border-line bg-card/[0.03] p-5"
              >
                <span className="mt-0.5 text-emerald" aria-hidden>
                  ✦
                </span>
                <span className="leading-relaxed text-mist/75">{item}</span>
              </li>
            ))}
          </ul>
          <figure className="mt-16 text-center">
            <blockquote className="font-display text-2xl font-medium leading-snug text-emerald-soft sm:text-3xl">
              “{guardrail.quote}”
            </blockquote>
            <figcaption className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-mist/55">
              {guardrail.body}
            </figcaption>
          </figure>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
