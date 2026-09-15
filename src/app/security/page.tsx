import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { FinalCta } from "@/components/sections/home/final-cta";
import { SectionHeading } from "@/components/layout/section-heading";
import { ThemedImage } from "@/components/layout/themed-image";
import { guardrail, indiaStack, securityArt, securityPage, securityPillars } from "@/lib/content";

export const metadata: Metadata = {
  title: "Security",
  description: securityPage.header.sub,
};

export default function SecurityPage() {
  const { header } = securityPage;

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        sub={header.sub}
      />

      <section className="py-20">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeading eyebrow="The five pillars" title="How MokshaSetu protects your family" />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {securityPillars.map((pillar) => (
              <div
                key={pillar.title}
                className={
                  pillar.highlight
                    ? "rounded-2xl border border-emerald/40 bg-emerald/[0.07] p-8 shadow-[0_0_36px_rgba(16,185,129,0.15)]"
                    : "rounded-2xl border border-line bg-card/[0.03] p-8"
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
          <div aria-hidden className="mx-auto mt-14 max-w-3xl">
            <ThemedImage
              image={securityArt}
              className="aspect-[16/9] overflow-hidden rounded-2xl border border-line shadow-[0_18px_60px_rgba(16,185,129,0.12)]"
              imageClassName="object-cover"
              sizes="(min-width: 768px) 66vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="border-t border-line/60 bg-graphite-deep py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <SectionHeading
            eyebrow="The stack"
            title="Verification at every step"
          />
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {indiaStack.map((chip) => (
              <span
                key={chip}
                className="rounded-full border border-emerald/25 bg-emerald/[0.08] px-4 py-2 text-sm text-emerald-soft"
              >
                {chip}
              </span>
            ))}
          </div>
          <figure className="mx-auto mt-16 max-w-3xl">
            <blockquote className="font-display text-2xl font-medium leading-snug text-mist sm:text-3xl">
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
