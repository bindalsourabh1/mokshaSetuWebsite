import { problemSection } from "@/lib/content";

function StoryCard({
  role,
  title,
  body,
  tone,
}: {
  role: string;
  title: string;
  body: string;
  tone: "planner" | "family";
}) {
  return (
    <div
      className={
        tone === "planner"
          ? "rounded-2xl border border-emerald/25 bg-emerald/[0.06] p-8"
          : "rounded-2xl border border-brand-red/30 bg-brand-red/[0.05] p-8"
      }
    >
      <p
        className={
          tone === "planner"
            ? "text-xs font-semibold uppercase tracking-[0.2em] text-emerald-soft"
            : "text-xs font-semibold uppercase tracking-[0.2em] text-brand-red"
        }
      >
        {role}
      </p>
      <h3 className="mt-3 font-display text-2xl font-semibold text-mist">
        {title}
      </h3>
      <p className="mt-4 leading-relaxed text-mist/70">{body}</p>
    </div>
  );
}

export function ProblemSection() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald">
            {problemSection.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-mist sm:text-4xl">
            {problemSection.heading}
          </h2>
        </div>
        <div className="relative mt-14 grid gap-6 md:grid-cols-2">
          <StoryCard
            role={problemSection.plannerCard.role}
            title={problemSection.plannerCard.title}
            body={problemSection.plannerCard.body}
            tone="planner"
          />
          <StoryCard
            role={problemSection.familyCard.role}
            title={problemSection.familyCard.title}
            body={problemSection.familyCard.body}
            tone="family"
          />
          <div
            aria-hidden
            className="absolute left-1/2 top-1/2 hidden h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-emerald/40 bg-graphite text-lg text-emerald-soft md:flex"
          >
            🪔
          </div>
        </div>
        <p className="mx-auto mt-12 max-w-2xl text-center font-display text-xl leading-relaxed text-emerald-soft sm:text-2xl">
          {problemSection.closing}
        </p>
      </div>
    </section>
  );
}
