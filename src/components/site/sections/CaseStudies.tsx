import { ArrowUpRight } from "lucide-react";
import { caseStudies } from "@/content/site";
import { cn } from "@/lib/utils";
import { accentClasses, accentVar } from "../accent";
import { Counter, GlowCard, ImageReveal, Reveal, SectionHeading, Sparkline } from "../primitives";

export function CaseStudies() {
  return (
    <section id="work" className="relative px-5 py-24 sm:px-8 lg:py-32">
      <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Case studies"
          title={
            <>
              Proof, measured in <span className="text-gradient">compounding growth</span>
            </>
          }
          description="A look at how brands in three different markets turned search into their strongest channel."
        />
        <Reveal className="mt-14 grid gap-5 lg:grid-cols-3">
          {caseStudies.map((study, index) => {
            const a = accentClasses[study.accent];
            return (
              <GlowCard
                key={study.client}
                spot={accentVar[study.accent]}
                className="group flex flex-col overflow-hidden p-7"
              >
                <div className="relative -mx-7 -mt-7 mb-6">
                  <ImageReveal
                    src={study.image}
                    alt={study.imageAlt}
                    width={1200}
                    height={750}
                    className="aspect-16/10 transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-1/2 bg-linear-to-b from-transparent to-card"
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="eyebrow text-muted-foreground">{study.industry}</p>
                    <h3 className="mt-2 truncate text-2xl font-semibold">{study.client}</h3>
                  </div>
                  <span
                    className={cn(
                      "flex size-10 shrink-0 items-center justify-center rounded-full border transition-transform duration-500 group-hover:rotate-45",
                      a.border,
                      a.text,
                    )}
                  >
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>

                <div className="mt-6 rounded-xl border border-border bg-surface/60 p-3">
                  <div className="flex items-center justify-between font-mono text-[0.7rem] text-muted-foreground">
                    <span>Organic traffic · 12 months</span>
                    <span className={a.text}>▲ trending</span>
                  </div>
                  <Sparkline
                    data={study.trend}
                    color={accentVar[study.accent]}
                    id={`spark-${index}`}
                  />
                </div>

                <dl className="mt-6 grid grid-cols-2 gap-4">
                  {study.metrics.map((metric) => (
                    <div key={metric.label} className="min-w-0">
                      <dd className={cn("font-display text-3xl font-semibold", a.text)}>
                        <Counter
                          value={metric.value}
                          prefix={metric.prefix ?? ""}
                          suffix={metric.suffix ?? ""}
                          decimals={metric.decimals ?? 0}
                        />
                      </dd>
                      <dt className="mt-1 text-xs text-muted-foreground">{metric.label}</dt>
                    </div>
                  ))}
                </dl>

                <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                  {study.summary}
                </p>
                <ul className="mt-auto flex flex-wrap gap-2 pt-6">
                  {study.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs text-foreground/90"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </GlowCard>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
