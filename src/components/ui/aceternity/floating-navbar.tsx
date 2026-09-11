// Adapted from Aceternity UI (https://ui.aceternity.com/components/floating-navbar) — free component.
// Behaviour: always visible at the top of the page; hides on scroll down, floats back on scroll up.

"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "@/lib/utils";

type NavItem = { name: string; link: string };

export const FloatingNav = ({
  items,
  logo,
  cta,
  right,
  className,
}: {
  items: NavItem[];
  logo?: React.ReactNode;
  cta?: React.ReactNode;
  right?: React.ReactNode;
  className?: string;
}) => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (y < 80) {
      setVisible(true);
      return;
    }
    setVisible(y < previous);
    if (y >= previous) setMobileOpen(false);
  });

  return (
    <>
      <motion.div
        animate={{ y: visible ? 0 : -140, opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className={cn(
          "fixed inset-x-0 top-4 z-[5000] mx-auto flex max-w-fit items-center justify-center gap-1 rounded-full border border-line bg-graphite/80 px-4 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.35)] backdrop-blur-md md:top-6",
          className
        )}
      >
        {logo}
        <nav className="hidden items-center md:flex">
          {items.map((item) => (
            <Link
              key={item.link}
              href={item.link}
              className="rounded-full px-3 py-1.5 text-sm text-mist/75 transition-colors hover:bg-emerald/[0.07] hover:text-mist"
            >
              {item.name}
            </Link>
          ))}
        </nav>
        {right && <div className="flex items-center">{right}</div>}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 rounded-full md:hidden"
        >
          <span
            className={cn(
              "h-0.5 w-5 rounded bg-mist transition-transform",
              mobileOpen && "translate-y-1 rotate-45"
            )}
          />
          <span
            className={cn(
              "h-0.5 w-5 rounded bg-mist transition-transform",
              mobileOpen && "-translate-y-1 -rotate-45"
            )}
          />
        </button>
        {cta && <div className="hidden md:block">{cta}</div>}
      </motion.div>

      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed inset-x-4 top-20 z-[4999] rounded-2xl border border-line bg-graphite/95 p-3 shadow-[0_16px_48px_rgba(0,0,0,0.45)] backdrop-blur-md md:hidden"
        >
          <nav className="flex flex-col">
            {items.map((item) => (
              <Link
                key={item.link}
                href={item.link}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-sm text-mist/80 transition-colors hover:bg-emerald/[0.07] hover:text-mist"
              >
                {item.name}
              </Link>
            ))}
            {right && <div className="border-t border-line/60 pt-2">{right}</div>}
            {cta && <div className="mt-2 px-2 pb-1">{cta}</div>}
          </nav>
        </motion.div>
      )}
    </>
  );
};
