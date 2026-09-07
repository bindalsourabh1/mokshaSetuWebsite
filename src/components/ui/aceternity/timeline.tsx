// Adapted from Aceternity UI (https://ui.aceternity.com/components/timeline) — free component,
// re-tuned to the MokshaSetu emerald-on-graphite palette.

"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

type TimelineEntry = { title: string; content: string };

export const Timeline = ({
  data,
  className,
}: {
  data: TimelineEntry[];
  className?: string;
}) => {
  const listRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (listRef.current) {
      setHeight(listRef.current.getBoundingClientRect().height);
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const heightTransformPixel = useTransform(heightTransform, (v) => `${v}px`);

  return (
    <div className={cn("w-full md:px-10", className)} ref={containerRef}>
      <div ref={listRef} className="relative mx-auto max-w-7xl pb-20">
        {data.map((item, idx) => (
          <div
            key={item.title}
            className="flex justify-start pt-8 md:gap-10 md:pt-24"
          >
            <div className="sticky top-40 z-40 flex max-w-xs self-start md:w-80">
              <div className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full bg-graphite">
                <div className="h-4 w-4 rounded-full border border-emerald-soft/50 bg-emerald/80 p-2" />
              </div>
              <h3 className="hidden pl-20 font-display text-2xl font-semibold text-mist md:block">
                {item.title}
              </h3>
            </div>

            <div className="relative w-full pl-20 pr-4 md:pl-4">
              <h3 className="mb-3 block font-display text-2xl font-semibold text-mist md:hidden">
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed text-mist/65 md:text-base">
                {item.content}
              </p>
              {idx === data.length - 1 && null}
            </div>
          </div>
        ))}

        <div
          style={{ height: `${height}px` }}
          className="absolute left-8 top-0 w-[2px] overflow-hidden bg-[linear-gradient(to_bottom,rgba(110,231,183,0.2),rgba(110,231,183,0.1),transparent)] [mask-image:linear-gradient(to_bottom,transparent,black,black,transparent)] md:left-8"
        >
          <motion.div
            style={{ height: heightTransformPixel }}
            className="absolute inset-x-0 top-0 w-[2px] rounded-full bg-gradient-to-t from-emerald via-emerald-soft to-transparent"
          />
        </div>
      </div>
    </div>
  );
};
