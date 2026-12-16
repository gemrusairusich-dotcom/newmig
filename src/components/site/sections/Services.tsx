import { motion } from "framer-motion";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { services, type Service } from "@/content/site";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { accentClasses, accentVar } from "../accent";
import { GlowCard, Orb, Reveal, SectionHeading } from "../primitives";

const sizeClasses: Record<Service["size"], string> = {
  wide: "sm:col-span-2 lg:col-span-4",
  half: "lg:col-span-3",
  normal: "lg:col-span-2",
};

const vitals = [
  { label: "Load", value: "1.2s", fill: 0.92 },
  { label: "Response", value: "84ms", fill: 0.86 },
  { label: "Stability", value: "0.02", fill: 0.97 },
];

/** Decorative page-speed gauges for the technical SEO card. */
function VitalsVisual() {
  const c = 2 * Math.PI * 22;
  return (
    <div
      aria-hidden="true"
      className="grid grid-cols-3 gap-3 rounded-2xl border border-border bg-surface/60 p-4 sm:grid-cols-1 sm:gap-4 lg:grid-cols-3"
    >
      {vitals.map((v, i) => (
        <div
          key={v.label}
          className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-3 lg:flex-col lg:gap-1.5"
        >
          <svg viewBox="0 0 56 56" className="size-14 -rotate-90">
            <circle
              cx="28"
              cy="28"
              r="22"
              fill="none"
              strokeWidth="5"
              className="stroke-secondary"
            />
            <motion.circle
              cx="28"
              cy="28"
              r="22"
              fill="none"
              strokeWidth="5"
              strokeLinecap="round"
              className="stroke-neon-cyan"
              strokeDasharray={c}
              initial={{ strokeDashoffset: c }}
              whileInView={{ strokeDashoffset: c * (1 - v.fill) }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.3 + i * 0.15, ease: EASE }}
            />
          </svg>
          <div className="text-center sm:text-left lg:text-center">
            <p className="font-mono text-sm text-foreground">{v.value}</p>
            <p className="text-[0.7rem] text-muted-foreground">{v.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/** Decorative AI answer mock-up for the AI search card. */
function AnswerVisual() {
  return (
    <div aria-hidden="true" className="rounded-2xl border border-border bg-surface/60 p-4">
      <p className="rounded-full border border-border bg-secondary/60 px-3 py-1.5 text-xs text-muted-foreground">
        Best platform for AI search?
      </p>
      <div className="mt-3 flex items-center gap-2 text-xs text-neon-cyan">
        <Sparkles className="size-3.5" /> AI answer
      </div>
      <div className="mt-2 space-y-1.5">
        {[1, 0.86, 0.6].map((w, i) => (
          <motion.span
            key={w}
            className="block h-1.5 origin-left rounded-full bg-foreground/25"
            style={{ width: `${w * 100}%` }}
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 + i * 0.18, ease: EASE }}
          />
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="rounded-full border border-neon-cyan/50 bg-neon-cyan/10 px-2.5 py-1 font-mono text-[0.7rem] text-neon-cyan shadow-glow-cyan">
          Your brand · cited
        </span>
        <span className="rounded-full border border-border px-2.5 py-1 font-mono text-[0.7rem] text-muted-foreground">
          Source 2
        </span>
      </div>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="relative px-5 py-24 sm:px-8 lg:py-32">
      <Orb className="top-1/4 -left-40 size-112 bg-neon-violet/12" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Services"
          title={
            <>
              Six systems. <span className="text-gradient">One growth engine.</span>
            </>
          }
          description="Every service runs on the same intelligence layer, so insights from one channel sharpen all the others."
        />
        {/* Asymmetric bento grid: wide cards carry an illustration, the others fill around them. */}
        <Reveal className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((service, index) => {
            const a = accentClasses[service.accent];
            const wide = service.size === "wide";
            return (
              <GlowCard
                key={service.title}
                spot={accentVar[service.accent]}
                className={cn(
                  "group flex flex-col p-7",
                  sizeClasses[service.size],
                  wide &&
                    "sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] sm:items-center sm:gap-8",
                )}
              >
                <div className="flex min-w-0 grow flex-col">
                  <div className="flex items-start justify-between">
                    <span
                      className={cn(
                        "flex size-14 items-center justify-center rounded-2xl border transition-all duration-500 group-hover:scale-110 group-hover:rotate-6",
                        a.bg,
                        a.border,
                        a.text,
                        a.glow,
                      )}
                    >
                      <service.icon className="size-7" strokeWidth={1.6} />
                    </span>
                    <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
                  </div>
                  <h3 className={cn("mt-6 font-semibold", wide ? "text-2xl" : "text-xl")}>
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                  <ul
                    className={cn(
                      "mt-5 gap-2 text-sm text-foreground/90",
                      service.size === "half" ? "flex flex-wrap gap-x-5" : "grid",
                    )}
                  >
                    {service.points.map((point) => (
                      <li key={point} className="flex items-center gap-2.5">
                        <Check className={cn("size-4 shrink-0", a.text)} />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={cn(
                      "mt-auto inline-flex items-center gap-1.5 pt-7 text-sm font-semibold transition-all group-hover:gap-3",
                      a.text,
                    )}
                  >
                    Discuss this service <ArrowUpRight className="size-4" />
                  </a>
                </div>
                {service.visual ? (
                  <div className="mt-7 min-w-0 sm:mt-0">
                    {service.visual === "vitals" ? <VitalsVisual /> : <AnswerVisual />}
                  </div>
                ) : null}
              </GlowCard>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
