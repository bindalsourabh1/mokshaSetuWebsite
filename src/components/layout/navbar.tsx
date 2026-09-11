"use client";

import { useState } from "react";
import Link from "next/link";
import { FloatingNav } from "@/components/ui/aceternity/floating-navbar";
import { brand, nav } from "@/lib/content";
import { DiyaMark } from "./diya-mark";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const items = nav.map((item) => ({ name: item.label, link: item.href }));

  return (
    <header className="relative z-[5000]">
      <FloatingNav
        items={items}
        logo={
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="mr-2 flex items-center gap-2 border-r border-line pr-4"
          >
            <DiyaMark className="h-7 w-7" />
            <span className="font-display text-lg font-semibold tracking-wide text-mist">
              {brand.name}
            </span>
          </Link>
        }
        right={<ThemeToggle />}
      />
      {mobileOpen && null}
    </header>
  );
}
