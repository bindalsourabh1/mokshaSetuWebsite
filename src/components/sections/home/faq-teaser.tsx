import Link from "next/link";
import { SectionHeading } from "@/components/layout/section-heading";
import { faqItems } from "@/lib/content";

export function FaqTeaser() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading eyebrow="FAQ" title="Questions families ask us" />
        <div className="mt-12 space-y-4">
          {faqItems.slice(0, 3).map((item) => (
            <div
              key={item.q}
              className="rounded-2xl border border-white/10 bg-card/[0.03] p-6"
            >
              <h3 className="font-display text-lg font-semibold text-mist">
                {item.q}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mist/65">
                {item.a}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/faq"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-soft transition-colors hover:text-emerald"
          >
            Read all questions
            <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
