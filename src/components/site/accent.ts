import type { Accent } from "@/content/site";

/** Static class maps so Tailwind can see every accent class at build time. */
export const accentClasses: Record<
  Accent,
  { text: string; bg: string; border: string; glow: string; dot: string }
> = {
  cyan: {
    text: "text-neon-cyan",
    bg: "bg-neon-cyan/10",
    border: "border-neon-cyan/30",
    glow: "shadow-glow-cyan",
    dot: "bg-neon-cyan",
  },
  blue: {
    text: "text-neon-blue",
    bg: "bg-neon-blue/10",
    border: "border-neon-blue/30",
    glow: "shadow-glow-blue",
    dot: "bg-neon-blue",
  },
  violet: {
    text: "text-neon-violet",
    bg: "bg-neon-violet/10",
    border: "border-neon-violet/30",
    glow: "shadow-glow-violet",
    dot: "bg-neon-violet",
  },
};

export const accentVar: Record<Accent, string> = {
  cyan: "var(--neon-cyan)",
  blue: "var(--neon-blue)",
  violet: "var(--neon-violet)",
};
