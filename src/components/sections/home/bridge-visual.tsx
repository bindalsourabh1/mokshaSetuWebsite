// The hero visual — a glowing emerald bridge connecting "You" (the saver) and
// "Your family" (the ones the savings are for). Asset chips ride the arc
// (fetched, not typed); the family end is a sealed vault until death is
// verified. Colours are theme-aware via the --bridge-* / --chip-* tokens.

import { cn } from "@/lib/utils";

const chips = [
  { label: "Bank", x: 165, y: 88, delay: "0s" },
  { label: "Insurance", x: 300, y: 75, delay: "1.4s" },
  { label: "Demat", x: 435, y: 88, delay: "2.8s" },
];

export function BridgeVisual({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-full max-w-2xl", className)}
      role="img"
      aria-label="A glowing bridge carrying verified assets from you to your family, sealed until death is verified"
    >
      <defs>
        <linearGradient id="bridge-arc" x1="0" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" style={{ stopColor: "var(--bridge-struct)" }} stopOpacity="0.2" />
          <stop offset="50%" style={{ stopColor: "var(--bridge-accent)" }} />
          <stop offset="100%" style={{ stopColor: "var(--bridge-struct)" }} stopOpacity="0.2" />
        </linearGradient>
        <linearGradient id="chip-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--chip-bg-top)" }} />
          <stop offset="100%" style={{ stopColor: "var(--chip-bg)" }} />
        </linearGradient>
        <filter id="bridge-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <path
        d="M60 130 Q300 20 540 130"
        className="stroke-[var(--bridge-struct)]"
        strokeWidth="6"
        strokeOpacity="0.18"
        filter="url(#bridge-glow)"
        fill="none"
      />
      <path
        d="M60 130 Q300 20 540 130"
        stroke="url(#bridge-arc)"
        strokeWidth="2.5"
        fill="none"
      />
      <path
        d="M60 130 Q300 20 540 130"
        className="animate-bridge-flow stroke-[var(--bridge-accent)]"
        strokeWidth="2"
        strokeDasharray="6 16"
        fill="none"
      />

      <path d="M40 170 H560" className="stroke-[var(--bridge-struct)]" strokeOpacity="0.45" strokeWidth="2" />
      <path d="M156 95 V170 M252 77 V170 M300 75 V170 M348 77 V170 M444 95 V170" className="stroke-[var(--bridge-struct)]" strokeOpacity="0.35" strokeWidth="1.5" />

      <circle cx="60" cy="170" r="7" className="fill-[var(--bridge-accent)]" />
      <circle cx="60" cy="170" r="14" className="fill-[var(--bridge-accent)]" fillOpacity="0.2" />

      <g>
        <circle cx="540" cy="170" r="14" className="animate-lock-pulse fill-[var(--bridge-accent)]" fillOpacity="0.2" />
        <rect x="526" y="158" width="28" height="24" rx="5" className="fill-[var(--chip-bg)] stroke-[var(--bridge-accent)]" strokeWidth="2" />
        <path d="M532 158 v-6 a8 8 0 0 1 16 0 v6" className="stroke-[var(--bridge-accent)]" strokeWidth="2" fill="none" />
        <circle cx="540" cy="170" r="2.5" className="fill-[var(--bridge-accent)]" />
      </g>

      {chips.map((chip) => (
        <g key={chip.label} className="animate-chip-drift" style={{ animationDelay: chip.delay }}>
          <rect
            x={chip.x - 42}
            y={chip.y - 13}
            width="84"
            height="26"
            rx="13"
            fill="url(#chip-fill)"
            className="stroke-[var(--chip-border)]"
            strokeOpacity="0.55"
          />
          <circle cx={chip.x - 28} cy={chip.y} r="3.5" className="fill-[var(--chip-border)]" />
          <text
            x={chip.x + 5}
            y={chip.y + 4}
            textAnchor="middle"
            className="fill-[var(--chip-text)]"
            fontSize="11"
            fontFamily="var(--font-dm-sans), system-ui, sans-serif"
          >
            {chip.label}
          </text>
        </g>
      ))}

      <text x="60" y="212" textAnchor="middle" className="fill-mist" fontSize="15" fontFamily="var(--font-sora), Georgia, serif">
        You
      </text>
      <text x="540" y="212" textAnchor="middle" className="fill-mist" fontSize="15" fontFamily="var(--font-sora), Georgia, serif">
        Your family
      </text>
      <text x="300" y="30" textAnchor="middle" className="fill-emerald-soft" fillOpacity="0.85" fontSize="13" letterSpacing="3" fontFamily="var(--font-dm-sans), system-ui, sans-serif">
        MOKSHASETU
      </text>
    </svg>
  );
}
