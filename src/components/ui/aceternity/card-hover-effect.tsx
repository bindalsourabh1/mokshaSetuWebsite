// Adapted from Aceternity UI (https://ui.aceternity.com/components/hover-effect) — free component.

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

export const HoverEffect = ({
  items,
  className,
}: {
  items: { title: string; body: string }[];
  className?: string;
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div
      className={cn(
        "grid grid-cols-1 py-10 sm:grid-cols-2 lg:grid-cols-4",
        className
      )}
    >
      {items.map((item, idx) => (
        <div
          key={item.title}
          className="group relative block h-full w-full p-2"
          onMouseEnter={() => setHoveredIndex(idx)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence>
            {hoveredIndex === idx && (
              <motion.span
                className="absolute inset-0 block h-full w-full rounded-3xl bg-emerald/10"
                layoutId="hoverBackground"
                initial={{ opacity: 0 }}
                animate={{
                  opacity: 1,
                  transition: { duration: 0.15 },
                }}
                exit={{
                  opacity: 0,
                  transition: { duration: 0.15, delay: 0.2 },
                }}
              />
            )}
          </AnimatePresence>
          <div className="relative z-20 h-full w-full overflow-hidden rounded-2xl border border-white/10 bg-card/[0.03] p-6 transition-all duration-300 group-hover:border-emerald/30">
            <h3 className="font-display text-lg font-semibold text-emerald-soft">
              {item.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-mist/60">
              {item.body}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
