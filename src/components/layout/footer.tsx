import Link from "next/link";
import { footer, brand } from "@/lib/content";
import { DiyaMark } from "./diya-mark";

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-graphite-deep">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald/50 to-transparent"
      />
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2">
              <DiyaMark className="h-8 w-8" />
              <span className="font-display text-xl font-semibold tracking-wide text-mist">
                {brand.name}
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-mist/60">
              {footer.blurb}
            </p>
          </div>
          {footer.columns.map((column) => (
            <div key={column.title}>
              <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald">
                {column.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-mist/65 transition-colors hover:text-emerald-soft"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-mist/45">{footer.legal}</p>
          <p className="text-xs text-mist/45">{brand.context}</p>
        </div>
      </div>
    </footer>
  );
}
