import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { SectionHeading } from "@/components/layout/section-heading";
import { Timeline } from "@/components/ui/aceternity/timeline";
import { FinalCta } from "@/components/sections/home/final-cta";
import { willPage } from "@/lib/content";
import { ThemedImage } from "@/components/layout/themed-image";

export const metadata: Metadata = {
  title: "Will & legal route",
  description: willPage.header.sub,
};

export default function WillPage() {
  const { header, legalClarity, journey, safetyCards, guardrailNote, consultImage, vaultImage } =
    willPage;

  return (
    <>
      <PageHeader eyebrow={header.eyebrow} title={header.title} sub={header.sub} />

      <section className="py-20">
        <div className="mx-auto max-w-4xl px-6">
          <SectionHeading eyebrow={legalClarity.eyebrow} title={legalClarity.heading} />
          <div className="relative mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-line">
            <ThemedImage
              image={consultImage}
              className="aspect-[16/9]"
              imageClassName="brightness-95 light:brightness-100"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/20 to-transparent"
            />
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {legalClarity.cards.map((card) => (
              <article
                key={card.title}
                className="rounded-2xl border border-line bg-card/[0.03] p-7 transition-all hover:-translate-y-1 hover:border-emerald/40 hover:shadow-[0_16px_48px_rgba(16,185,129,0.12)]"
              >
                <h3 className="font-display text-xl font-semibold text-mist">
                  {card.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-mist/70 md:text-base">
                  {card.body}
                </p>
                <p className="mt-5 border-t border-line/60 pt-4 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-soft">
                  {card.source}
                </p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-mist/55">
            {legalClarity.footnote}
          </p>
        </div>
      </section>

      <section className="border-t border-line/60 bg-graphite-deep py-20">
        <SectionHeading
          eyebrow={journey.emoji + " " + journey.title}
          title="From your signature to the person you named"
        />
        <div className="mt-12">
          <Timeline data={journey.steps} />
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-5xl px-6">
          <SectionHeading
            eyebrow="Safety of the original"
            title="A physical document, held to digital standards"
          />
          <div className="relative mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-line">
            <ThemedImage
              image={vaultImage}
              className="aspect-[16/9]"
              imageClassName="brightness-95 light:brightness-100"
            />
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/20 to-transparent"
            />
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {safetyCards.map((card) => (
              <article
                key={card.title}
                className="rounded-2xl border border-line bg-card/[0.03] p-6 transition-all hover:-translate-y-1 hover:border-emerald/40 hover:shadow-[0_16px_48px_rgba(16,185,129,0.12)]"
              >
                <span className="text-2xl" aria-hidden>
                  {card.icon}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-mist">
                  {card.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-mist/65">
                  {card.body}
                </p>
              </article>
            ))}
          </div>
          <figure className="mt-16 text-center">
            <blockquote className="mx-auto max-w-3xl font-display text-2xl font-medium leading-snug text-emerald-soft sm:text-3xl">
              “{guardrailNote}”
            </blockquote>
          </figure>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
