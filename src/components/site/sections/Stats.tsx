import { stats } from "@/content/site";
import { cn } from "@/lib/utils";
import { accentClasses } from "../accent";
import { Counter, GlowCard, Reveal } from "../primitives";

export function Stats() {
  return (
    <section aria-label="Results in numbers" className="relative px-5 py-10 sm:px-8">
      <Reveal className="mx-auto grid max-w-6xl grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
        {stats.map((stat) => {
          const a = accentClasses[stat.accent];
          return (
            <GlowCard key={stat.label} className="overflow-hidden p-5 sm:p-7">
              <span
                aria-hidden="true"
                className={cn("absolute -top-10 -right-10 size-28 rounded-full blur-2xl", a.bg)}
              />
              <p className={cn("font-display text-3xl font-semibold sm:text-5xl", a.text)}>
                <Counter
                  value={stat.value}
                  prefix={stat.prefix ?? ""}
                  suffix={stat.suffix ?? ""}
                  decimals={stat.decimals ?? 0}
                />
              </p>
              <p className="mt-3 text-sm font-medium text-foreground sm:text-base">{stat.label}</p>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.note}</p>
              <span
                aria-hidden="true"
                className={cn(
                  "mt-5 block h-px w-full bg-linear-to-r from-transparent to-transparent",
                  stat.accent === "cyan"
                    ? "via-neon-cyan/60"
                    : stat.accent === "blue"
                      ? "via-neon-blue/60"
                      : "via-neon-violet/60",
                )}
              />
            </GlowCard>
          );
        })}
      </Reveal>
    </section>
  );
}
