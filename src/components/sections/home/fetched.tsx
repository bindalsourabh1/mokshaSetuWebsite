import { FlipWords } from "@/components/ui/aceternity/flip-words";
import { BentoGrid, BentoGridItem } from "@/components/ui/aceternity/bento-grid";
import { SectionHeading } from "@/components/layout/section-heading";
import { fetchedSection } from "@/lib/content";

function TileHeader({ emoji }: { emoji: string }) {
  return (
    <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-emerald/20 via-graphite-deep to-graphite">
      <div className="absolute inset-0 bg-grid-graphite opacity-40" />
      <div
        aria-hidden
        className="absolute -bottom-10 left-1/2 h-24 w-40 -translate-x-1/2 rounded-full bg-emerald/25 blur-2xl"
      />
      <span className="relative text-4xl" aria-hidden>
        {emoji}
      </span>
    </div>
  );
}

export function FetchedSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeading eyebrow={fetchedSection.eyebrow} title={fetchedSection.heading} />
        <p className="mt-6 text-center font-display text-2xl text-mist/85">
          Every rupee,{" "}
          <FlipWords
            words={fetchedSection.flipWords}
            className="text-emerald-soft"
          />
        </p>
        <BentoGrid className="mt-12">
          {fetchedSection.items.map((item) => (
            <BentoGridItem
              key={item.title}
              className={item.className}
              title={item.title}
              description={item.body}
              header={<TileHeader emoji={item.emoji} />}
              icon={null}
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
