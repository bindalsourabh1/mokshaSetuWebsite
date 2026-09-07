// The MokshaSetu logo mark — a diya (lamp), the project's visual language.

import { useId } from "react";
import { cn } from "@/lib/utils";

export function DiyaMark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("h-8 w-8", className)}
      aria-hidden
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e7cf95" />
          <stop offset="100%" stopColor="#c9a24b" />
        </linearGradient>
      </defs>
      <path
        d="M20 5 C25 11 27 15 20 20 C13 15 15 11 20 5 Z"
        fill={`url(#${id})`}
      />
      <path
        d="M7 24 C7 30 13 34 20 34 C27 34 33 30 33 24 Z"
        fill="#c9a24b"
      />
      <path
        d="M7 24 C9 26 14 27.5 20 27.5 C26 27.5 31 26 33 24"
        stroke="#e7cf95"
        strokeOpacity="0.6"
        strokeWidth="1.2"
        fill="none"
      />
    </svg>
  );
}
