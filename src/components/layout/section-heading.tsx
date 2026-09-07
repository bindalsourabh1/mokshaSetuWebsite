import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: string;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-emerald-soft">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-mist sm:text-4xl">
        {title}
      </h2>
      <div
        aria-hidden
        className={cn(
          "mt-5 h-px w-16 bg-gradient-to-r from-transparent via-emerald to-transparent",
          align === "center" && "mx-auto"
        )}
      />
    </div>
  );
}
