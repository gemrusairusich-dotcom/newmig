import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Bot, PlayCircle, Search, TrendingUp } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { fadeUp, scaleIn, stagger } from "@/lib/motion";
import { NeuralBackground } from "../NeuralBackground";
import { Counter, Magnetic, Orb, Tilt } from "../primitives";

const CHART = "M0,128 C36,120 52,104 92,106 S150,82 190,84 S246,52 290,56 S350,26 400,12";

const kpis = [
  { label: "Keywords in top 3", value: 1284, suffix: "", delta: "+212" },
  { label: "Organic sessions", value: 86.4, suffix: "k", decimals: 1, delta: "+38%" },
  { label: "AI answer citations", value: 342, suffix: "", delta: "+64" },
];

function Dashboard() {
  return (
    <Tilt className="mx-auto w-full max-w-xl">
      <div className="glass neon-border relative overflow-hidden rounded-3xl p-5 shadow-panel sm:p-6">
        <div aria-hidden="true" className="holo-sheen pointer-events-none absolute inset-0" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-24 animate-scan bg-linear-to-b from-transparent via-neon-cyan/8 to-transparent"
        />
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="eyebrow text-muted-foreground">Organic growth</p>
            <p className="mt-2 font-display text-3xl font-semibold sm:text-4xl">
              <Counter value={312} prefix="+" suffix="%" />
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1 text-xs font-medium text-success">
            <span className="size-1.5 animate-pulse-glow rounded-full bg-success" />
            Live model
          </span>
        </div>

        <svg
          viewBox="0 0 400 150"
          className="mt-5 h-36 w-full sm:h-44"
          role="img"
          aria-label="Chart showing organic traffic rising steadily over twelve months"
        >
          <defs>
            <linearGradient id="hero-line" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="var(--neon-violet)" />
              <stop offset="0.5" stopColor="var(--neon-blue)" />
              <stop offset="1" stopColor="var(--neon-cyan)" />
            </linearGradient>
            <linearGradient id="hero-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--neon-cyan)" stopOpacity="0.3" />
              <stop offset="1" stopColor="var(--neon-cyan)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {[30, 70, 110].map((y) => (
            <line
              key={y}
              x1="0"
              x2="400"
              y1={y}
              y2={y}
              className="stroke-border"
              strokeDasharray="3 6"
            />
          ))}
          <motion.path
            d={`${CHART} L400,150 L0,150 Z`}
            fill="url(#hero-area)"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1.6 }}
          />
          <motion.path
            d={CHART}
            fill="none"
            stroke="url(#hero-line)"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, delay: 0.7, ease: "easeInOut" }}
          />
          <motion.circle
            cx="400"
            cy="12"
            r="5"
            className="fill-neon-cyan"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 2.8, type: "spring" }}
          />
        </svg>

        <dl className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              className="min-w-0 rounded-xl border border-border bg-surface/70 p-3"
            >
              <dt className="truncate text-[0.7rem] text-muted-foreground sm:text-xs">
                {kpi.label}
              </dt>
              <dd className="mt-1 font-display text-base font-semibold sm:text-xl">
                <Counter value={kpi.value} suffix={kpi.suffix} decimals={kpi.decimals ?? 0} />
              </dd>
              <dd className="mt-0.5 font-mono text-[0.7rem] text-success">{kpi.delta}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Floating holographic chips */}
      <div className="glass neon-border absolute -top-14 -left-2 hidden translate-z-16 animate-float items-center gap-3 rounded-2xl px-4 py-3 shadow-glow-violet sm:flex lg:-left-10">
        <span className="flex size-9 items-center justify-center rounded-xl bg-neon-violet/15 text-neon-violet">
          <Bot className="size-5" />
        </span>
        <span>
          <span className="block text-xs text-muted-foreground">AI visibility score</span>
          <span className="block font-display text-lg font-semibold">94 / 100</span>
        </span>
      </div>
      <div className="glass neon-border absolute -right-2 -bottom-7 hidden translate-z-24 animate-float-slow items-center gap-3 rounded-2xl px-4 py-3 shadow-glow-cyan sm:flex lg:-right-8">
        <span className="flex size-9 items-center justify-center rounded-xl bg-neon-cyan/15 text-neon-cyan">
          <Search className="size-5" />
        </span>
        <span>
          <span className="block text-xs text-muted-foreground">"ai seo agency"</span>
          <span className="flex items-center gap-1 font-display text-lg font-semibold">
            Rank #1 <TrendingUp className="size-4 text-success" />
          </span>
        </span>
      </div>
    </Tilt>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const orbY = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const netY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const dashY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const fade = useTransform(scrollYProgress, [0, 0.9], [1, 0.15]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28"
    >
      <motion.div style={{ y: netY, opacity: fade }} className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0" />
        <NeuralBackground className="absolute inset-0" />
      </motion.div>
      <motion.div style={{ y: orbY }} className="absolute inset-0 -z-10">
        <Orb className="-top-32 left-[8%] size-112 animate-pulse-glow bg-neon-blue/25" />
        <Orb className="top-1/3 right-[-6%] size-104 animate-float-slow bg-neon-violet/25" />
        <Orb className="bottom-0 left-1/3 size-80 bg-neon-cyan/15" />
      </motion.div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-b from-transparent to-background"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <motion.div
          variants={stagger(0.11, 0.15)}
          initial="hidden"
          animate="show"
          className="min-w-0 text-center lg:text-left"
        >
          <motion.p
            variants={fadeUp}
            className="glass eyebrow inline-flex items-center gap-2 rounded-full px-4 py-2 text-neon-cyan"
          >
            <span className="size-1.5 animate-pulse-glow rounded-full bg-neon-cyan" />
            Neural search intelligence
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="mt-6 text-[2.6rem] leading-[1.05] font-semibold text-balance sm:text-6xl lg:text-[3.7rem]"
          >
            Outrank tomorrow with{" "}
            <span className="text-gradient animate-gradient">AI-powered SEO</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-xl text-base text-pretty text-muted-foreground sm:text-lg lg:mx-0"
          >
            D4S blends predictive search models with senior strategists to grow your rankings,
            traffic and revenue across Google and the AI answers your customers now trust.
          </motion.p>
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start"
          >
            <Magnetic className="w-full sm:w-auto">
              <Button asChild variant="neon" size="xl" className="w-full sm:w-auto">
                <a href="#contact">
                  Get your free AI audit <ArrowRight />
                </a>
              </Button>
            </Magnetic>
            <Magnetic className="w-full sm:w-auto">
              <Button asChild variant="glass" size="xl" className="w-full sm:w-auto">
                <a href="#work">
                  <PlayCircle /> See client results
                </a>
              </Button>
            </Magnetic>
          </motion.div>
          <motion.ul
            variants={fadeUp}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground lg:justify-start"
          >
            {["No lock-in after 3 months", "Forecast before you commit", "Live reporting"].map(
              (item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <ArrowUpRight className="size-4 text-neon-cyan" />
                  {item}
                </li>
              ),
            )}
          </motion.ul>
        </motion.div>

        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.4 }}
          style={{ y: dashY }}
          className="min-w-0 px-1 sm:px-6 lg:px-0"
        >
          <Dashboard />
        </motion.div>
      </div>
    </section>
  );
}
