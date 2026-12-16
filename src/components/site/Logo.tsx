import { cn } from "@/lib/utils";

/** Animated D4S mark: a hexagonal neural node with a pulsing core. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 48 48" className="size-9 shrink-0" aria-hidden="true">
        <defs>
          <linearGradient id="d4s-mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--neon-cyan)" />
            <stop offset="0.5" stopColor="var(--neon-blue)" />
            <stop offset="1" stopColor="var(--neon-violet)" />
          </linearGradient>
        </defs>
        <g className="origin-center animate-spin-slow">
          <path
            d="M24 4 41.3 14v20L24 44 6.7 34V14Z"
            fill="none"
            stroke="url(#d4s-mark)"
            strokeWidth="1.8"
            strokeLinejoin="round"
            strokeDasharray="6 5"
          />
        </g>
        <path
          d="M15 19.5 24 14l9 5.500v9L24 34l-9-5.500ZM24 24l-9-4.500M24 24l9-4.500M24 24v10"
          fill="none"
          stroke="url(#d4s-mark)"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="24"
          cy="24"
          r="6"
          className="origin-center animate-pulse-glow fill-neon-cyan/25"
        />
        <circle cx="24" cy="24" r="3" className="fill-neon-cyan" />
      </svg>
      <span className="font-display text-xl font-semibold tracking-tight text-foreground">
        D4<span className="text-gradient">S</span>
      </span>
    </span>
  );
}
