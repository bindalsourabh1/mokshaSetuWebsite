import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/page-header";
import { Accordion } from "@/components/ui/aceternity/accordion";
import { FinalCta } from "@/components/sections/home/final-cta";
import { brand, faqItems, faqPage } from "@/lib/content";

export const metadata: Metadata = {
  title: "FAQ",
  description: faqPage.header.sub,
};

export default function FaqPage() {
  const { header, contactLine } = faqPage;

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        title={header.title}
        sub={header.sub}
      />

      <section className="py-20">
        <div className="mx-auto max-w-3xl px-6">
          <Accordion items={faqItems} />
          <p className="mt-12 text-center text-sm text-mist/60">
            {contactLine}{" "}
            <a
              href={`mailto:${brand.email}`}
              className="font-medium text-emerald-soft transition-colors hover:text-emerald"
            >
              {brand.email}
            </a>
          </p>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
