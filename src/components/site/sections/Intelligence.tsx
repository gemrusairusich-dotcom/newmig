import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUp, Pause, Play, Radio } from "lucide-react";
import { useEffect, useMemo, useRef, useState, type PointerEvent } from "react";
import {
  channelMix,
  dashboardMonths,
  dashboardTabs,
  keywordMovers,
  modelEvents,
  visibilityScore,
  type DashboardTab,
} from "@/content/site";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { accentClasses, accentVar } from "../accent";
import { Counter, GlowCard, Orb, Reveal, SectionHeading } from "../primitives";

const W = 600;
const H = 240;
const PAD = { top: 18, bottom: 26, x: 10 };

/** Turns a series into chart points plus a smooth line path. Every series yields the same path shape, so lines can morph. */
function buildChart(series: number[]) {
  const max = Math.max(...series);
  const min = Math.min(...series) * 0.6;
  const range = max - min || 1;
  const step = (W - PAD.x * 2) / Math.max(series.length - 1, 1);
  const points = series.map((v, i) => ({
    x: PAD.x + i * step,
    y: PAD.top + (1 - (v - min) / range) * (H - PAD.top - PAD.bottom),
  }));
  let line = "";
  points.forEach((p, i) => {
    const prev = points[i - 1];
    if (!prev) {
      line = `M${p.x.toFixed(1)},${p.y.toFixed(1)}`;
      return;
    }
    const mid = ((prev.x + p.x) / 2).toFixed(1);
    line += ` C${mid},${prev.y.toFixed(1)} ${mid},${p.y.toFixed(1)} ${p.x.toFixed(1)},${p.y.toFixed(1)}`;
  });
  return { points, line, area: `${line} L${W - PAD.x},${H} L${PAD.x},${H} Z` };
}

function formatValue(tab: DashboardTab, value: number) {
  return `${value.toLocaleString("en-US", { maximumFractionDigits: tab.decimals ?? 0 })}${tab.suffix ?? ""}`;
}

function TrendPanel() {
  const [tabId, setTabId] = useState(dashboardTabs[0]?.id ?? "");
  const [hover, setHover] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const tab = dashboardTabs.find((t) => t.id === tabId) ?? dashboardTabs[0];
  const chart = useMemo(() => buildChart(tab?.series ?? []), [tab]);
  if (!tab) return null;

  const a = accentClasses[tab.accent];
  const color = accentVar[tab.accent];
  const index = hover ?? tab.series.length - 1;
  const point = chart.points[index];
  const value = tab.series[index] ?? 0;

  const onMove = (e: PointerEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    setHover(
      Math.max(0, Math.min(tab.series.length - 1, Math.round(ratio * (tab.series.length - 1)))),
    );
  };

  return (
    <GlowCard
      tilt={false}
      spot={color}
      className="flex flex-col p-5 sm:col-span-2 sm:p-7 lg:col-span-4 lg:row-span-2"
    >
      <div ref={ref} className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="eyebrow text-muted-foreground">{tab.label} · 12 months</p>
          <p className={cn("mt-2 font-display text-4xl font-semibold sm:text-5xl", a.text)}>
            <Counter
              key={tab.id}
              value={tab.total}
              decimals={tab.decimals ?? 0}
              suffix={tab.suffix ?? ""}
            />
          </p>
          <p className="mt-1 inline-flex items-center gap-1 font-mono text-xs text-success">
            <ArrowUp className="size-3.5" /> {tab.delta}
          </p>
        </div>
        <div
          role="group"
          aria-label="Choose a metric"
          className="flex flex-wrap gap-1 rounded-3xl border border-border bg-surface/70 p-1"
        >
          {dashboardTabs.map((t) => {
            const selected = t.id === tab.id;
            return (
              <button
                key={t.id}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setTabId(t.id);
                  setHover(null);
                }}
                className={cn(
                  "relative min-h-9 rounded-full px-3.5 text-xs font-semibold transition-colors sm:text-sm",
                  selected
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId="dash-tab"
                    className="bg-gradient-neon absolute inset-0 rounded-full shadow-glow-cyan"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                <span className="relative">{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative mt-6 min-h-56 grow sm:min-h-72">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          role="img"
          aria-label={`${tab.label} over twelve months, rising from ${formatValue(tab, tab.series[0] ?? 0)} to ${formatValue(tab, tab.total)}`}
          className="absolute inset-0 size-full touch-pan-y"
          onPointerMove={onMove}
          onPointerLeave={() => setHover(null)}
        >
          <defs>
            <linearGradient id="dash-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={color} stopOpacity="0.32" />
              <stop offset="1" stopColor={color} stopOpacity="0" />
            </linearGradient>
          </defs>
          {[0.25, 0.5, 0.75].map((f) => (
            <line
              key={f}
              x1="0"
              x2={W}
              y1={H * f}
              y2={H * f}
              className="stroke-border"
              strokeDasharray="3 7"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          <motion.path
            fill="url(#dash-area)"
            initial={{ d: chart.area, opacity: 0 }}
            animate={{ d: chart.area, opacity: inView ? 1 : 0 }}
            transition={{ d: { duration: 0.9, ease: EASE }, opacity: { duration: 1, delay: 0.5 } }}
          />
          <motion.path
            fill="none"
            stroke={color}
            strokeWidth="3"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={{ d: chart.line, pathLength: 0 }}
            animate={{ d: chart.line, pathLength: inView ? 1 : 0 }}
            transition={{
              d: { duration: 0.9, ease: EASE },
              pathLength: { duration: 1.8, ease: "easeInOut" },
            }}
          />
          {point ? (
            <motion.line
              x1={0}
              x2={0}
              y1={0}
              y2={H}
              stroke={color}
              strokeOpacity="0.5"
              strokeDasharray="4 5"
              vectorEffect="non-scaling-stroke"
              animate={{ x: point.x }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          ) : null}
        </svg>
        {point ? (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0"
            animate={{
              left: `${(point.x / W) * 100}%`,
              top: `${(point.y / H) * 100}%`,
              opacity: inView ? 1 : 0,
            }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <span
              className={cn(
                "absolute -top-1.5 -left-1.5 size-3 rounded-full ring-4 ring-background",
                a.dot,
                a.glow,
              )}
            />
            <span
              className={cn(
                "glass absolute bottom-4 rounded-lg px-2.5 py-1.5 text-xs whitespace-nowrap",
                index > tab.series.length / 2 ? "right-2" : "left-2",
              )}
            >
              <span className="block text-muted-foreground">{dashboardMonths[index]}</span>
              <span className="block font-mono text-sm text-foreground">
                {formatValue(tab, value)}
              </span>
            </span>
          </motion.div>
        ) : null}
      </div>
      <div
        aria-hidden="true"
        className="mt-3 flex justify-between px-1 font-mono text-[0.65rem] text-muted-foreground"
      >
        {dashboardMonths.map((m, i) => (
          <span
            key={m}
            className={cn(i % 2 === 1 && "hidden sm:inline", i === index && "text-foreground")}
          >
            {m}
          </span>
        ))}
      </div>
    </GlowCard>
  );
}

function ScorePanel() {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <GlowCard spot={accentVar.violet} className="flex items-center gap-5 p-6 lg:col-span-2">
      <div className="relative size-28 shrink-0">
        <svg viewBox="0 0 120 120" className="size-full -rotate-90" aria-hidden="true">
          <defs>
            <linearGradient id="dash-score" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="var(--neon-cyan)" />
              <stop offset="1" stopColor="var(--neon-violet)" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r={r} fill="none" strokeWidth="9" className="stroke-secondary" />
          <motion.circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke="url(#dash-score)"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={c}
            initial={{ strokeDashoffset: c }}
            whileInView={{ strokeDashoffset: c * (1 - visibilityScore.value / 100) }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, delay: 0.3, ease: EASE }}
          />
        </svg>
        <p className="absolute inset-0 flex items-center justify-center font-display text-3xl font-semibold">
          <Counter value={visibilityScore.value} />
        </p>
      </div>
      <div className="min-w-0">
        <h3 className="text-base font-semibold">{visibilityScore.label}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          {visibilityScore.note}
        </p>
      </div>
    </GlowCard>
  );
}

function ChannelPanel() {
  const [focus, setFocus] = useState<string | null>(null);
  let offset = 0;
  const segments = channelMix.map((ch) => {
    const start = offset;
    offset += ch.value;
    return { ...ch, start };
  });
  const shown = segments.find((s) => s.label === focus) ?? segments[0];
  return (
    <GlowCard spot={accentVar.blue} className="p-6 lg:col-span-2">
      <h3 className="text-base font-semibold">Where visits come from</h3>
      <div className="mt-4 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-5">
        <div className="relative size-28">
          <svg viewBox="0 0 42 42" className="size-full -rotate-90" aria-hidden="true">
            <circle
              cx="21"
              cy="21"
              r="15.915"
              fill="none"
              strokeWidth="5"
              className="stroke-secondary"
            />
            {segments.map((s, i) => (
              <motion.circle
                key={s.label}
                cx="21"
                cy="21"
                r="15.915"
                fill="none"
                stroke={accentVar[s.accent]}
                strokeWidth={focus === s.label ? 6.5 : 5}
                strokeDashoffset={-s.start}
                initial={{ strokeDasharray: "0 100" }}
                whileInView={{
                  strokeDasharray: `${Math.max(s.value - 1.5, 0)} ${100 - Math.max(s.value - 1.5, 0)}`,
                }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, delay: 0.3 + i * 0.25, ease: EASE }}
                className="transition-[stroke-width,opacity] duration-300"
                opacity={focus && focus !== s.label ? 0.35 : 1}
              />
            ))}
          </svg>
          {shown ? (
            <p
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center font-display text-xl font-semibold"
            >
              {shown.value}%
            </p>
          ) : null}
        </div>
        <ul className="min-w-0 space-y-1">
          {segments.map((s) => (
            <li
              key={s.label}
              onPointerEnter={() => setFocus(s.label)}
              onPointerLeave={() => setFocus(null)}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-secondary/60"
            >
              <span className={cn("size-2 rounded-full", accentClasses[s.accent].dot)} />
              <span className="truncate text-muted-foreground">{s.label}</span>
              <span className="font-mono text-foreground">{s.value}%</span>
            </li>
          ))}
        </ul>
      </div>
    </GlowCard>
  );
}

function MoversPanel() {
  const worst = Math.max(...keywordMovers.map((k) => k.from));
  return (
    <GlowCard spot={accentVar.cyan} className="p-6 lg:col-span-3">
      <h3 className="text-base font-semibold">Biggest ranking climbs</h3>
      <ul className="mt-4 space-y-3.5">
        {keywordMovers.map((k, i) => (
          <li key={k.keyword}>
            <div className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-3 text-sm">
              <span className="truncate text-foreground">{k.keyword}</span>
              <span className="font-mono text-xs text-muted-foreground">
                #{k.from} → <span className="text-sm text-neon-cyan">#{k.to}</span>
              </span>
            </div>
            <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-secondary">
              <motion.div
                className="bg-gradient-neon h-full origin-left rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 - (k.to - 1) / worst }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.2 + i * 0.12, ease: EASE }}
              />
            </div>
          </li>
        ))}
      </ul>
    </GlowCard>
  );
}

const AGES = ["Just now", "2 min ago", "9 min ago", "24 min ago"];

function FeedPanel() {
  const reduced = useReducedMotion();
  const [playing, setPlaying] = useState(false);
  const [head, setHead] = useState(0);

  // The feed starts on its own unless the visitor asked their device for less motion.
  useEffect(() => {
    setPlaying(!reduced);
  }, [reduced]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setHead((h) => h + 1), 2800);
    return () => window.clearInterval(timer);
  }, [playing]);

  const rows = AGES.map((age, i) => {
    const n = head - i + modelEvents.length * 1000;
    return { age, key: head - i, text: modelEvents[n % modelEvents.length] ?? "" };
  });

  return (
    <GlowCard spot={accentVar.violet} className="p-6 lg:col-span-3">
      <div className="flex items-center justify-between gap-3">
        <h3 className="inline-flex min-w-0 items-center gap-2 text-base font-semibold">
          <Radio
            className={cn("size-4 shrink-0 text-neon-violet", playing && "animate-pulse-glow")}
          />
          <span className="truncate">Model activity</span>
        </h3>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="glass inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-foreground transition-colors hover:text-neon-cyan"
        >
          {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          {playing ? "Pause feed" : "Play feed"}
        </button>
      </div>
      <ul className="mt-4 space-y-2">
        <AnimatePresence initial={false} mode="popLayout">
          {rows.map((row, i) => (
            <motion.li
              key={row.key}
              layout
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1 - i * 0.12, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border bg-surface/60 px-3 py-2.5 text-sm"
            >
              <span className="truncate text-foreground">{row.text}</span>
              <span className="font-mono text-[0.7rem] text-muted-foreground">{row.age}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </GlowCard>
  );
}

export function Intelligence() {
  return (
    <section id="platform" className="relative overflow-hidden px-5 py-24 sm:px-8 lg:py-32">
      <Orb className="top-1/3 right-[-12%] size-120 bg-neon-cyan/10" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Live dashboard"
          title={
            <>
              Watch your growth <span className="text-gradient">as it happens</span>
            </>
          }
          description="Every client gets a live view of rankings, traffic and AI visibility. Explore this sample: switch the metric and move across the chart."
        />
        <Reveal className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
          <TrendPanel />
          <ScorePanel />
          <ChannelPanel />
          <MoversPanel />
          <FeedPanel />
        </Reveal>
        <p className="mt-5 text-center text-xs text-muted-foreground">
          Sample data shown for illustration.
        </p>
      </div>
    </section>
  );
}
