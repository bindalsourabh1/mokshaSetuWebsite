import { FlipWords } from "@/components/ui/aceternity/flip-words";
import { BentoGrid, BentoGridItem } from "@/components/ui/aceternity/bento-grid";
import { SectionHeading } from "@/components/layout/section-heading";
import { ThemedImage } from "@/components/layout/themed-image";
import type { SiteImage } from "@/lib/content";
import { fetchedSection } from "@/lib/content";

function TileHeader({ image }: { image: SiteImage }) {
  return (
    <div className="relative h-32 overflow-hidden rounded-xl border border-line bg-gradient-to-br from-emerald/15 via-graphite-deep to-graphite">
      <div className="absolute inset-0 bg-grid-graphite opacity-40" />
      <ThemedImage
        image={image}
        className="h-full"
        imageClassName="object-contain p-2"
        sizes="(min-width: 768px) 33vw, 100vw"
      />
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
              header={<TileHeader image={item.image} />}
              icon={item.emoji}
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
}
