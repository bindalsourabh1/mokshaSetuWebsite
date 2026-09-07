import Link from "next/link";
import { brand } from "@/lib/content";
import { cn } from "@/lib/utils";

export function PrimaryCta({
  label,
  href,
  className,
}: {
  label: string;
  href: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-full bg-gradient-to-r from-emerald to-teal-300 px-7 text-sm font-semibold text-graphite-deep shadow-[0_8px_32px_rgba(16,185,129,0.35)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(16,185,129,0.5)]",
        className
      )}
    >
      {label}
    </Link>
  );
}

export function SecondaryCta({
  label,
  href,
  className,
}: {
  label: string;
  href: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-full border border-mist/25 px-7 text-sm font-semibold text-mist transition-colors hover:border-emerald/50 hover:text-emerald-soft",
        className
      )}
    >
      {label}
    </Link>
  );
}

export function AppStoreBadges({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center justify-center gap-3", className)}>
      <a
        href={brand.playStoreUrl}
        aria-label="Get MokshaSetu on Google Play (coming soon)"
        className="inline-flex h-11 items-center gap-2.5 rounded-xl border border-white/15 bg-graphite-deep px-4 text-left transition-colors hover:border-emerald/40"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-emerald-soft" aria-hidden>
          <path d="M4 3.5v17c0 .4.5.7.8.4l9.2-8.2c.2-.2.2-.5 0-.7L4.8 3.1c-.3-.3-.8 0-.8.4z" />
          <path d="M16.5 9.2l3.1 1.8c.6.4.6 1.3 0 1.7l-3.1 1.8-2.4-2.6 2.4-2.7z" opacity=".7" />
        </svg>
        <span className="flex flex-col leading-tight">
          <span className="text-[10px] uppercase tracking-wide text-mist/50">
            Get it on
          </span>
          <span className="text-sm font-semibold text-mist">Google Play</span>
        </span>
      </a>
      <a
        href={brand.appStoreUrl}
        aria-label="Download MokshaSetu on the App Store (coming soon)"
        className="inline-flex h-11 items-center gap-2.5 rounded-xl border border-white/15 bg-graphite-deep px-4 text-left transition-colors hover:border-emerald/40"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5 fill-emerald-soft" aria-hidden>
          <path d="M16.4 12.9c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.6-1.3-.1-2.5.8-3.1.8-.6 0-1.6-.8-2.7-.7-1.4 0-2.7.8-3.4 2-1.5 2.5-.4 6.3 1 8.3.7 1 1.5 2.1 2.6 2.1 1 0 1.4-.7 2.7-.7 1.3 0 1.6.7 2.7.7 1.1 0 1.8-1 2.5-2 .8-1.2 1.1-2.3 1.1-2.4 0 0-2.2-.8-2.2-3.3zM14.4 6.6c.6-.7 1-1.7.9-2.6-.9 0-1.9.6-2.5 1.3-.5.6-1 1.6-.9 2.5 1 .1 2-.5 2.5-1.2z" />
        </svg>
        <span className="flex flex-col leading-tight">
          <span className="text-[10px] uppercase tracking-wide text-mist/50">
            Download on the
          </span>
          <span className="text-sm font-semibold text-mist">App Store</span>
        </span>
      </a>
    </div>
  );
}
