import { motion } from "framer-motion";
import { whyFeatures, whyIndicators } from "@/content/site";
import { EASE, fadeUp } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { accentClasses } from "../accent";
import { GlowCard, Orb, Reveal, SectionHeading } from "../primitives";

export function WhyUs() {
  return (
    <section id="why" className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32">
      <Orb className="top-10 right-[-10%] size-120 bg-neon-blue/12" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Why choose us"
          title={
            <>
              Built different from a <span className="text-gradient">traditional agency</span>
            </>
          }
          description="Less guesswork, faster shipping and a clear line from every task to revenue."
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-[1.1fr_1fr]">
          <Reveal className="grid gap-5 sm:grid-cols-2">
            {whyFeatures.map((feature) => {
              const a = accentClasses[feature.accent];
              return (
                <GlowCard key={feature.title} className="p-6">
                  <span
                    className={cn(
                      "flex size-12 items-center justify-center rounded-xl border",
                      a.bg,
                      a.border,
                      a.text,
                      a.glow,
                    )}
                  >
                    <feature.icon className="size-6" strokeWidth={1.6} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.text}
                  </p>
                </GlowCard>
              );
            })}
          </Reveal>

          <Reveal className="glass neon-border relative rounded-2xl p-6 sm:p-8">
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center justify-between gap-3"
            >
              <h3 className="text-lg font-semibold">D4S vs. a traditional agency</h3>
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-neon-cyan" />
                  D4S
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="size-2 rounded-full bg-muted-foreground/50" />
                  Traditional
                </span>
              </div>
            </motion.div>
            <div className="mt-7 space-y-7">
              {whyIndicators.map((row, i) => (
                <motion.div key={row.label} variants={fadeUp}>
                  <p className="text-sm font-medium">{row.label}</p>
                  {[
                    { width: row.ours, text: row.oursText, ours: true },
                    { width: row.theirs, text: row.theirsText, ours: false },
                  ].map((bar) => (
                    <div
                      key={bar.text}
                      className="mt-2.5 grid grid-cols-[minmax(0,1fr)_5.5rem] items-center gap-3"
                    >
                      <div className="h-2 overflow-hidden rounded-full bg-secondary">
                        <motion.div
                          className={cn(
                            "h-full rounded-full",
                            bar.ours
                              ? "bg-gradient-neon shadow-glow-cyan"
                              : "bg-muted-foreground/40",
                          )}
                          initial={{ width: 0 }}
                          whileInView={{ width: `${bar.width}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.3, delay: 0.2 + i * 0.15, ease: EASE }}
                        />
                      </div>
                      <span
                        className={cn(
                          "text-right font-mono text-xs",
                          bar.ours ? "text-neon-cyan" : "text-muted-foreground",
                        )}
                      >
                        {bar.text}
                      </span>
                    </div>
                  ))}
                </motion.div>
              ))}
            </div>
            <motion.p variants={fadeUp} className="mt-7 text-xs text-muted-foreground">
              Illustrative comparison based on typical engagement timelines.
            </motion.p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
