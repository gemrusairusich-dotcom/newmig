import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Quote, Star } from "lucide-react";
import { useEffect, useState } from "react";
import { testimonials } from "@/content/site";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Orb, SectionHeading } from "../primitives";

const INTERVAL = 6500;

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [playing, setPlaying] = useState(false);
  const total = testimonials.length;

  // Autoplay starts only after mount, and never for visitors who prefer reduced motion.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setDirection(1);
      setIndex((i) => (i + 1) % total);
    }, INTERVAL);
    return () => clearInterval(id);
  }, [playing, total, index]);

  const go = (next: number, dir: number) => {
    setDirection(dir);
    setIndex((next + total) % total);
  };

  const current = testimonials[index];
  if (!current) return null;

  return (
    <section
      id="testimonials"
      aria-label="Client testimonials"
      className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32"
    >
      <Orb className="top-1/3 left-1/2 size-136 -translate-x-1/2 bg-neon-violet/12" />
      <div className="relative mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="Testimonials"
          title={
            <>
              Trusted by teams who <span className="text-gradient">measure everything</span>
            </>
          }
        />

        <div className="glass neon-border relative mt-14 overflow-hidden rounded-3xl p-7 sm:p-12">
          <Quote
            aria-hidden="true"
            className="absolute top-6 right-6 size-16 text-neon-cyan/15 sm:size-24"
          />
          <div className="relative min-h-72 sm:min-h-60" aria-live={playing ? "off" : "polite"}>
            <AnimatePresence mode="wait" custom={direction} initial={false}>
              <motion.figure
                key={index}
                custom={direction}
                variants={{
                  enter: (d: number) => ({ opacity: 0, x: d * 60, filter: "blur(6px)" }),
                  center: { opacity: 1, x: 0, filter: "blur(0px)" },
                  exit: (d: number) => ({ opacity: 0, x: d * -60, filter: "blur(6px)" }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.45, ease: EASE }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(index + 1, 1);
                  else if (info.offset.x > 60) go(index - 1, -1);
                }}
                className="cursor-grab touch-pan-y active:cursor-grabbing"
              >
                <div className="flex gap-1 text-neon-cyan" role="img" aria-label="Rated 5 out of 5">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-6 font-display text-xl leading-snug font-medium text-balance sm:text-3xl">
                  "{current.quote}"
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-4">
                  <span className="bg-gradient-neon flex size-12 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold text-primary-foreground">
                    {current.initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold">{current.name}</span>
                    <span className="block text-sm text-muted-foreground">{current.role}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="relative mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
            <div className="flex items-center gap-1">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  onClick={() => go(i, i > index ? 1 : -1)}
                  aria-label={`Show testimonial ${i + 1} of ${total}`}
                  aria-current={i === index ? "true" : undefined}
                  className="flex size-8 items-center justify-center"
                >
                  <span
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-500",
                      i === index
                        ? "bg-gradient-neon w-8 shadow-glow-cyan"
                        : "w-2.5 bg-muted-foreground/40",
                    )}
                  />
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="glass inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-medium transition-colors hover:text-neon-cyan"
              >
                {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
                {playing ? "Pause" : "Play"}
              </button>
              <button
                type="button"
                onClick={() => go(index - 1, -1)}
                aria-label="Previous testimonial"
                className="glass inline-flex size-11 items-center justify-center rounded-full transition-colors hover:border-neon-cyan/60 hover:text-neon-cyan"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => go(index + 1, 1)}
                aria-label="Next testimonial"
                className="glass inline-flex size-11 items-center justify-center rounded-full transition-colors hover:border-neon-cyan/60 hover:text-neon-cyan"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
