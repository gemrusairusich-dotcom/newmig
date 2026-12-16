import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import aiCoreImg from "@/assets/images/ai_core_1797419974348.jpg";
import { aboutMeters, aboutPoints } from "@/content/site";
import { EASE, fadeUp, scaleIn, viewportOnce } from "@/lib/motion";
import { Reveal, SectionHeading } from "../primitives";

export function About() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <motion.div style={{ y }} className="relative aspect-square">
            <div
              aria-hidden="true"
              className="absolute inset-[6%] rounded-full bg-neon-blue/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-neon-cyan/30"
            />
            <div
              aria-hidden="true"
              className="absolute inset-[7%] animate-spin-reverse rounded-full border border-neon-violet/25"
            >
              <span className="absolute top-1/2 -left-1.5 size-3 rounded-full bg-neon-violet shadow-glow-violet" />
              <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-neon-cyan shadow-glow-cyan" />
            </div>
            <img
              src={aiCoreImg}
              alt="Glowing sphere of connected neural nodes surrounded by floating data panels"
              width={900}
              height={900}
              loading="lazy"
              className="absolute inset-[4%] size-[92%] animate-float-slow rounded-full object-cover mask-[radial-gradient(circle,#000_52%,transparent_72%)]"
            />
          </motion.div>
          <div className="glass neon-border absolute bottom-2 left-0 animate-float rounded-2xl px-4 py-3 sm:left-2">
            <p className="text-xs text-muted-foreground">Signals processed today</p>
            <p className="font-display text-xl font-semibold text-neon-cyan">4,218,907</p>
          </div>
          <div className="glass neon-border absolute top-4 right-0 animate-float-slow rounded-2xl px-4 py-3 sm:right-2">
            <p className="text-xs text-muted-foreground">Model confidence</p>
            <p className="font-display text-xl font-semibold text-neon-violet">91%</p>
          </div>
        </motion.div>

        <div className="min-w-0">
          <SectionHeading
            align="left"
            eyebrow="About D4S"
            title={
              <>
                Strategists who think in <span className="text-gradient">data and neurons</span>
              </>
            }
            description="We are a team of search engineers, editors and data scientists. We built our own intelligence layer so brands can see where search is heading and get there first."
          />
          <Reveal className="mt-9 space-y-5">
            {aboutPoints.map((point) => (
              <motion.div key={point.title} variants={fadeUp} className="flex gap-4">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-neon-cyan/30 bg-neon-cyan/10 text-neon-cyan">
                  <point.icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold">{point.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{point.text}</p>
                </div>
              </motion.div>
            ))}
          </Reveal>
          <Reveal className="glass mt-9 space-y-4 rounded-2xl p-5">
            {aboutMeters.map((meter, i) => (
              <motion.div key={meter.label} variants={fadeUp}>
                <div className="flex items-baseline justify-between gap-4 text-sm">
                  <span className="min-w-0 text-muted-foreground">{meter.label}</span>
                  <span className="shrink-0 font-mono text-foreground">{meter.display}</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
                  <motion.div
                    className="bg-gradient-neon h-full origin-left rounded-full"
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: meter.value / 100 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, delay: 0.2 + i * 0.15, ease: EASE }}
                  />
                </div>
              </motion.div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
