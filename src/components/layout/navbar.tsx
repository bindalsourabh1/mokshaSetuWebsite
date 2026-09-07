"use client";

import { useState } from "react";
import Link from "next/link";
import { FloatingNav } from "@/components/ui/aceternity/floating-navbar";
import { brand, nav } from "@/lib/content";
import { DiyaMark } from "./diya-mark";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const items = nav.map((item) => ({ name: item.label, link: item.href }));
  const cta = (
    <Link
      href={brand.appStoreUrl}
      className="inline-flex h-9 items-center rounded-full bg-gradient-to-r from-emerald to-teal-300 px-4 text-sm font-semibold text-graphite-deep transition-all hover:opacity-90"
    >
      Get the App
    </Link>
  );

  return (
    <header className="relative z-[5000]">
      <FloatingNav
        items={items}
        logo={
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="mr-2 flex items-center gap-2 border-r border-white/10 pr-4"
          >
            <DiyaMark className="h-7 w-7" />
            <span className="font-display text-lg font-semibold tracking-wide text-mist">
              {brand.name}
            </span>
          </Link>
        }
        cta={cta}
      />
      {mobileOpen && null}
    </header>
  );
}
