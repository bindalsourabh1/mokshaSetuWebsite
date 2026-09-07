import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Timeline } from "@/components/ui/aceternity/timeline";
import { FinalCta } from "@/components/sections/home/final-cta";
import { SectionHeading } from "@/components/layout/section-heading";
import { guardrail, howItWorksPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "How it works",
  description: howItWorksPage.header.sub,
};

export default function HowItWorksPage() {
  const { header, plannerJourney, nomineeJourney, behindTheScenes } =
    howItWorksPage;

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        sub={header.sub}
      />

      <section className="py-20">
        <SectionHeading
          eyebrow={plannerJourney.emoji + " " + plannerJourney.title}
          title="Set it up once — today"
        />
        <div className="mt-12">
          <Timeline data={plannerJourney.steps} />
        </div>
      </section>

      <section className="border-t border-white/5 bg-graphite-deep py-20">
        <SectionHeading
          eyebrow={nomineeJourney.emoji + " " + nomineeJourney.title}
          title="Claim what was left for you"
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
                className="flex items-start gap-3 rounded-xl border border-white/10 bg-card/[0.03] p-5"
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
