import { SectionHeading } from "@/components/layout/section-heading";
import { PrimaryCta } from "@/components/layout/cta-buttons";
import { willSection } from "@/lib/content";

export function WillTeaser() {
  return (
    <section className="relative overflow-hidden border-y border-line/60 bg-graphite-deep py-24">
      <div className="absolute inset-0 bg-grid-graphite opacity-40" />
      <div
        aria-hidden
        className="absolute -top-24 left-1/2 h-56 w-[30rem] -translate-x-1/2 rounded-full bg-emerald/10 blur-[100px]"
      />
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <SectionHeading
          eyebrow={willSection.eyebrow}
          title={willSection.heading}
        />
        <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-mist/70">
          {willSection.body}
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2">
          {willSection.chips.map((chip) => (
            <li
              key={chip.label}
              className="flex items-center gap-3 rounded-xl border border-line bg-card/[0.05] p-4 text-left"
            >
              <span className="text-xl" aria-hidden>
                {chip.icon}
              </span>
              <span className="text-sm font-medium leading-snug text-mist/80">
                {chip.label}
              </span>
            </li>
          ))}
        </ul>
        <PrimaryCta
          label={willSection.cta.label}
          href={willSection.cta.href}
          className="mt-10"
        />
      </div>
    </section>
  );
}
