// Adapted from Aceternity UI (https://ui.aceternity.com/components/infinite-moving-cards) — free component.

"use client";

import { cn } from "@/lib/utils";

export const InfiniteMovingCards = ({
  items,
  direction = "normal",
  duration = "40s",
  pauseOnHover = true,
  className,
}: {
  items: string[];
  direction?: "normal" | "reverse";
  duration?: string;
  pauseOnHover?: boolean;
  className?: string;
}) => {
  const duplicated = [...items, ...items];

  return (
    <div
      className={cn(
        "relative z-20 max-w-7xl overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]",
        className
      )}
    >
      <ul
        className={cn(
          "animate-marquee flex w-max min-w-full shrink-0 gap-4 py-4",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
        style={
          {
            "--animation-duration": duration,
            animationDirection: direction,
          } as React.CSSProperties
        }
      >
        {duplicated.map((item, idx) => (
          <li
            key={`${item}-${idx}`}
            className="relative w-[220px] max-w-full shrink-0 rounded-2xl border border-white/10 bg-paper/[0.04] px-6 py-4 md:w-[300px]"
          >
            <span className="text-sm font-medium text-cream/80">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
