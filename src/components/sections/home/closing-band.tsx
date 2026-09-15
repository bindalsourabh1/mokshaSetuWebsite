import { ThemedImage } from "@/components/layout/themed-image";
import { closingBand } from "@/lib/content";

export function ClosingBand() {
  return (
    <section className="relative isolate overflow-hidden">
      <ThemedImage
        image={closingBand.image}
        sizes="100vw"
        className="aspect-[21/9] max-h-[420px] w-full"
        imageClassName="brightness-90 light:brightness-100"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/40 to-graphite/10"
      />
      <p className="absolute inset-x-0 bottom-10 mx-auto max-w-2xl px-6 text-center font-display text-2xl font-semibold text-mist sm:text-3xl">
        {closingBand.line}
      </p>
    </section>
  );
}
