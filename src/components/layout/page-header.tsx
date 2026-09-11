import { cn } from "@/lib/utils";

export function PageHeader({
  eyebrow,
  title,
  sub,
  className,
}: {
  eyebrow: string;
  title: string;
  sub: string;
  className?: string;
}) {
  return (
    <header
      className={cn(
        "relative overflow-hidden border-b border-line/60 pb-16 pt-36 md:pt-44",
        className
      )}
    >
      <div className="absolute inset-0 bg-grid-graphite [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" />
      <div
        aria-hidden
        className="absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-emerald/10 blur-[110px]"
      />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald">
          {eyebrow}
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-mist sm:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-mist/70">
          {sub}
        </p>
      </div>
    </header>
  );
}
