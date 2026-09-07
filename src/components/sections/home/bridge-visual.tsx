// The hero visual — a glowing emerald bridge connecting "You" (the saver) and
// "Your family" (the ones the savings are for). Pure SVG + CSS animation.

import { cn } from "@/lib/utils";

export function BridgeVisual({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("w-full max-w-2xl", className)}
      role="img"
      aria-label="A glowing bridge connecting you and your family"
    >
      <defs>
        <linearGradient id="bridge-arc" x1="0" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#6ee7b7" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0.2" />
        </linearGradient>
        <filter id="bridge-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      <path
        d="M60 130 Q300 20 540 130"
        stroke="#10b981"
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
        stroke="#6ee7b7"
        strokeWidth="2"
        strokeDasharray="6 16"
        className="animate-bridge-flow"
        fill="none"
      />

      <path d="M40 170 H560" stroke="#10b981" strokeOpacity="0.45" strokeWidth="2" />
      <path d="M156 95 V170 M252 77 V170 M300 75 V170 M348 77 V170 M444 95 V170" stroke="#10b981" strokeOpacity="0.35" strokeWidth="1.5" />

      <circle cx="60" cy="170" r="7" fill="#6ee7b7" />
      <circle cx="60" cy="170" r="14" fill="#6ee7b7" fillOpacity="0.2" />
      <circle cx="540" cy="170" r="7" fill="#6ee7b7" />
      <circle cx="540" cy="170" r="14" fill="#6ee7b7" fillOpacity="0.2" />

      <text x="60" y="212" textAnchor="middle" fill="#eff5f2" fontSize="15" fontFamily="var(--font-sora), Georgia, serif">
        You
      </text>
      <text x="540" y="212" textAnchor="middle" fill="#eff5f2" fontSize="15" fontFamily="var(--font-sora), Georgia, serif">
        Your family
      </text>
      <text x="300" y="38" textAnchor="middle" fill="#6ee7b7" fillOpacity="0.85" fontSize="13" letterSpacing="3" fontFamily="var(--font-dm-sans), system-ui, sans-serif">
        MOKSHASETU
      </text>
    </svg>
  );
}
