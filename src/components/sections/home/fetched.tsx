import { FlipWords } from "@/components/ui/aceternity/flip-words";
import { BentoGrid, BentoGridItem } from "@/components/ui/aceternity/bento-grid";
import { SectionHeading } from "@/components/layout/section-heading";
import { fetchedSection } from "@/lib/content";

function TileHeader({ emoji }: { emoji: string }) {
  return (
    <div className="relative flex h-32 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-navy-soft/60 via-navy-deep to-navy">
      <div className="absolute inset-0 bg-grid-navy opacity-40" />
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
        <p className="mt-6 text-center font-display text-2xl text-cream/85">
          Every rupee,{" "}
          <FlipWords
            words={fetchedSection.flipWords}
            className="text-gold-soft"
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
