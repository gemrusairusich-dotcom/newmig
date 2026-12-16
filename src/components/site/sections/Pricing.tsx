import { Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { plans } from "@/content/site";
import { cn } from "@/lib/utils";
import { accentClasses } from "../accent";
import { GlowCard, Magnetic, Reveal, SectionHeading } from "../primitives";

export function Pricing() {
  return (
    <section id="pricing" className="relative px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Clear plans. <span className="text-gradient">Serious returns.</span>
            </>
          }
          description="Every plan includes a forecast, a live dashboard and a named strategist. No setup fees."
        />
        <Reveal className="mt-16 grid items-stretch gap-6 lg:grid-cols-3">
          {plans.map((plan) => {
            const a = accentClasses[plan.accent];
            return (
              <GlowCard
                key={plan.name}
                className={cn(
                  "flex flex-col p-8",
                  plan.featured && "shadow-panel lg:-my-4 lg:py-12 before:opacity-100",
                )}
              >
                {plan.featured ? (
                  <span className="bg-gradient-neon absolute -top-3.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full px-4 py-1 text-xs font-semibold whitespace-nowrap text-primary-foreground shadow-glow-cyan">
                    <Sparkles className="size-3.5" /> Most popular
                  </span>
                ) : null}
                <h3 className={cn("eyebrow", a.text)}>{plan.name}</h3>
                <p className="mt-5 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-semibold">{plan.price}</span>
                  {plan.period ? (
                    <span className="text-sm text-muted-foreground">{plan.period}</span>
                  ) : null}
                </p>
                <p className="mt-3 text-sm text-muted-foreground">{plan.description}</p>
                <span
                  aria-hidden="true"
                  className="my-7 block h-px bg-linear-to-r from-transparent via-border to-transparent"
                />
                <ul className="space-y-3 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span
                        className={cn(
                          "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full",
                          a.bg,
                          a.text,
                        )}
                      >
                        <Check className="size-3" strokeWidth={3} />
                      </span>
                      <span className="text-foreground/90">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Magnetic className="mt-auto w-full pt-9" strength={0.15}>
                  <Button
                    asChild
                    variant={plan.featured ? "neon" : "glass"}
                    size="xl"
                    className="w-full"
                  >
                    <a href="#contact">{plan.cta}</a>
                  </Button>
                </Magnetic>
              </GlowCard>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
