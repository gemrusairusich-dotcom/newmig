import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { workflowSteps } from "@/content/site";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { HoloCore, SectionHeading } from "../primitives";

/**
 * Scroll-told story: on desktop a holographic scene stays pinned while the steps scroll past,
 * and it changes as each step reaches the middle of the screen. On phones it is a timeline.
 */
export function Workflow() {
  const ref = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 60%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  // The active step is the one crossing the horizontal middle of the screen.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = stepRefs.current.indexOf(entry.target as HTMLLIElement);
          if (index >= 0) setActive(index);
        }
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const el of stepRefs.current) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const current = workflowSteps[active] ?? workflowSteps[0];

  return (
    <section id="process" className="relative px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Workflow"
          title={
            <>
              From first scan to <span className="text-gradient">scaled growth</span> in four steps
            </>
          }
          description="A clear, repeatable process, so you always know what is happening and why."
        />
        <div ref={ref} className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Pinned scene (desktop only); it repeats what the steps say, so it is hidden from screen readers. */}
          <div aria-hidden="true" className="hidden lg:block">
            <div className="glass neon-border sticky top-28 flex h-[min(34rem,calc(100vh-9rem))] flex-col overflow-hidden rounded-3xl p-8">
              <div className="grid-bg absolute inset-0 opacity-70" />
              <div className="relative flex items-center justify-between font-mono text-xs">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={active}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="text-neon-violet"
                  >
                    STEP 0{active + 1} · {current?.duration}
                  </motion.span>
                </AnimatePresence>
                <span className="flex gap-1.5">
                  {workflowSteps.map((step, i) => (
                    <span
                      key={step.title}
                      className={cn(
                        "h-1 rounded-full transition-all duration-500",
                        i === active ? "w-8 bg-neon-cyan shadow-glow-cyan" : "w-3 bg-border",
                      )}
                    />
                  ))}
                </span>
              </div>

              <div className="relative flex min-h-0 grow items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={active}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 0.22, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.15 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="text-gradient absolute -right-1 -bottom-4 font-display text-[11rem] leading-none font-semibold"
                  >
                    {active + 1}
                  </motion.span>
                </AnimatePresence>
                <HoloCore turn={progress} className="h-full max-h-64">
                  <AnimatePresence mode="wait">
                    {current ? (
                      <motion.span
                        key={active}
                        initial={{ opacity: 0, scale: 0.4, rotate: -40 }}
                        animate={{ opacity: 1, scale: 1, rotate: 0 }}
                        exit={{ opacity: 0, scale: 0.4, rotate: 40 }}
                        transition={{ duration: 0.4, ease: EASE }}
                      >
                        <current.icon className="size-8" strokeWidth={1.6} />
                      </motion.span>
                    ) : null}
                  </AnimatePresence>
                </HoloCore>
              </div>

              <AnimatePresence mode="wait">
                {current ? (
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -24, filter: "blur(8px)" }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="relative flex items-end justify-between gap-6"
                  >
                    <p className="font-display text-3xl font-semibold">{current.title}</p>
                    <p className="shrink-0 text-right">
                      <span className="block font-display text-3xl font-semibold text-neon-cyan">
                        {current.stat.value}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {current.stat.label}
                      </span>
                    </p>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>

          <div className="relative">
            {/* Timeline rail that fills as you scroll. */}
            <div aria-hidden="true" className="absolute top-0 bottom-0 left-6 w-px bg-border">
              <motion.div
                style={{ scaleY: progress }}
                className="bg-gradient-neon size-full origin-top shadow-glow-cyan"
              />
            </div>
            <ol className="relative space-y-12 lg:space-y-0">
              {workflowSteps.map((step, index) => {
                const on = index === active;
                return (
                  <li
                    key={step.title}
                    ref={(el) => {
                      stepRefs.current[index] = el;
                    }}
                    className="relative flex flex-col justify-center pl-18 lg:min-h-[58vh]"
                  >
                    <div className={cn("transition-opacity duration-500", !on && "lg:opacity-45")}>
                      <span
                        className={cn(
                          "absolute top-0 left-0 flex size-12 items-center justify-center rounded-full border bg-background transition-all duration-500 lg:top-1/2 lg:-translate-y-1/2",
                          on
                            ? "scale-110 border-neon-cyan text-neon-cyan shadow-glow-cyan"
                            : "border-neon-cyan/30 text-neon-cyan/70",
                        )}
                      >
                        <step.icon className="size-5" />
                      </span>
                      <p className="font-mono text-xs text-neon-violet">
                        STEP 0{index + 1} · {step.duration}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold lg:text-3xl">{step.title}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground lg:text-base">
                        {step.text}
                      </p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {step.outputs.map((output) => (
                          <li
                            key={output}
                            className="rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs text-foreground/90"
                          >
                            {output}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-5 text-sm text-muted-foreground lg:hidden">
                        <span className="font-display text-lg font-semibold text-neon-cyan">
                          {step.stat.value}
                        </span>{" "}
                        {step.stat.label}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
