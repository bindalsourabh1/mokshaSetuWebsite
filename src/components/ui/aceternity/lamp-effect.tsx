// Adapted from Aceternity UI (https://ui.aceternity.com/components/lamp-effect) — free component,
// re-tuned to the MokshaSetu emerald-on-graphite palette.

"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export const LampContainer = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={cn(
        "relative isolate flex min-h-[560px] w-full flex-col items-center justify-center overflow-hidden bg-graphite-deep",
        className
      )}
    >
      <div className="relative flex w-full flex-1 scale-y-125 items-center justify-center [mask-image:radial-gradient(ellipse_75%_85%_at_50%_0%,black_35%,transparent_95%)]">
        <motion.div
          initial={{ opacity: 0.3, width: "12rem" }}
          whileInView={{ opacity: 0.8, width: "26rem" }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
          className="absolute top-0 right-1/2 h-56 w-[30rem] [background:conic-gradient(from_70deg_at_center_top,transparent,rgba(16,185,129,0.45),rgba(16,185,129,0)_70%)]"
        />
        <motion.div
          initial={{ opacity: 0.3, width: "12rem" }}
          whileInView={{ opacity: 0.8, width: "26rem" }}
          transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
          className="absolute top-0 left-1/2 h-56 w-[30rem] [background:conic-gradient(from_290deg_at_center_top,rgba(16,185,129,0)_0%,rgba(110,231,183,0.45),transparent)]"
        />
        <motion.div
          initial={{ opacity: 0.4 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="absolute top-0 left-1/2 h-[2px] w-[30rem] -translate-x-1/2 bg-gradient-to-r from-transparent via-emerald-soft to-transparent"
        />
        <div className="absolute top-0 left-1/2 h-[16rem] w-[60rem] -translate-x-1/2 rounded-[100%] bg-emerald/10 blur-3xl" />
        <div className="absolute top-0 h-40 w-full bg-gradient-to-b from-graphite-deep via-graphite-deep/60 to-transparent" />
      </div>
      <div className="relative z-10 -mt-20 flex flex-col items-center px-5 pb-16 text-center">
        {children}
      </div>
    </div>
  );
};
