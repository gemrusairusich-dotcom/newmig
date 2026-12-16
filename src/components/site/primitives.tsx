import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type HTMLMotionProps,
  type MotionStyle,
  type MotionValue,
} from "framer-motion";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { EASE, fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

/** Section wrapper that reveals its children one after another when scrolled into view. */
export function Reveal({
  className,
  children,
  step = 0.09,
  ...props
}: HTMLMotionProps<"div"> & { step?: number }) {
  return (
    <motion.div
      variants={stagger(step)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "center" | "left";
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <motion.p variants={fadeUp} className="eyebrow inline-flex items-center gap-2 text-neon-cyan">
        <span className="size-1.5 rounded-full bg-neon-cyan shadow-glow-cyan" />
        {eyebrow}
      </motion.p>
      <motion.h2
        variants={fadeUp}
        className="mt-4 text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl"
      >
        {title}
      </motion.h2>
      {description ? (
        <motion.p
          variants={fadeUp}
          className="mt-5 text-base text-pretty text-muted-foreground sm:text-lg"
        >
          {description}
        </motion.p>
      ) : null}
    </Reveal>
  );
}

/**
 * Glass card with a neon gradient border, a spotlight that follows the pointer (it also lights
 * the nearest stretch of border) and a slight 3D lean toward the pointer.
 */
export function GlowCard({
  className,
  children,
  style,
  tilt = true,
  spot,
  ...props
}: HTMLMotionProps<"div"> & { tilt?: boolean; spot?: string }) {
  const reduced = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 180, damping: 18, mass: 0.5 });
  const rotateY = useSpring(ry, { stiffness: 180, damping: 18, mass: 0.5 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    e.currentTarget.style.setProperty("--mx", `${x}px`);
    e.currentTarget.style.setProperty("--my", `${y}px`);
    if (!tilt || reduced || e.pointerType !== "mouse") return;
    // Lean less on large cards so the edges never travel far.
    const max = Math.min(6, 1800 / Math.max(rect.width, rect.height));
    ry.set((x / rect.width - 0.5) * 2 * max);
    rx.set(-(y / rect.height - 0.5) * 2 * max);
  };

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 260, damping: 22 }}
      onPointerMove={onMove}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1100,
        ...(spot ? ({ "--spot": spot } as MotionStyle) : {}),
        ...style,
      }}
      className={cn("glass neon-border spotlight relative rounded-2xl", className)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * Holographic tilt: the content turns in 3D toward the pointer. Children can sit at different
 * depths with translate-z-* classes, and a `holo-sheen` layer inside follows --hx / --hy.
 */
export function Tilt({
  children,
  className,
  max = 9,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const reduced = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 120, damping: 16, mass: 0.6 });
  const rotateY = useSpring(ry, { stiffness: 120, damping: 16, mass: 0.6 });

  return (
    <div
      className={cn("perspective-[1200px]", className)}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        ry.set((px - 0.5) * 2 * max);
        rx.set(-(py - 0.5) * 2 * max);
        e.currentTarget.style.setProperty("--hx", `${(100 - px * 100).toFixed(1)}%`);
        e.currentTarget.style.setProperty("--hy", `${(100 - py * 100).toFixed(1)}%`);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      <motion.div style={{ rotateX, rotateY }} className="relative transform-3d">
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Image that is unveiled the first time it scrolls into view: a neon curtain sweeps across
 * while the picture settles from a zoomed-in state. Give the wrapper an aspect-* class.
 */
export function ImageReveal({
  src,
  alt,
  width,
  height,
  className,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      className={cn("relative overflow-hidden", className)}
    >
      <motion.img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        variants={{
          hidden: { opacity: 0, scale: 1.35 },
          show: {
            opacity: 1,
            scale: 1,
            transition: {
              opacity: { duration: 0.01, delay: 0.5 },
              scale: { duration: 1.7, ease: EASE },
            },
          },
        }}
        className="size-full object-cover"
      />
      <motion.span
        aria-hidden="true"
        variants={{
          hidden: { x: "-101%" },
          show: {
            x: ["-101%", "0%", "101%"],
            transition: { duration: 1.15, times: [0, 0.45, 1], ease: EASE },
          },
        }}
        className="bg-gradient-neon absolute inset-0"
      />
    </motion.div>
  );
}

/**
 * Holographic core: three orbit rings turning in 3D around a glowing sphere. Pass a 0–1 motion
 * value as `turn` to rotate the whole thing with scroll.
 */
export function HoloCore({
  turn,
  children,
  className,
}: {
  turn: MotionValue<number>;
  children?: ReactNode;
  className?: string;
}) {
  const rotateY = useTransform(turn, [0, 1], [-30, 300]);
  const rotateX = useTransform(turn, [0, 1], [18, -12]);
  return (
    <div className={cn("relative aspect-square perspective-[900px]", className)}>
      <div
        aria-hidden="true"
        className="absolute inset-[12%] rounded-full bg-neon-blue/20 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        style={{ rotateX, rotateY }}
        className="absolute inset-0 transform-3d"
      >
        <span className="absolute inset-0 animate-holo-ring rounded-full border border-neon-cyan/60 shadow-glow-cyan [--tilt:rotateX(72deg)]">
          <span className="absolute -top-1.5 left-1/2 size-3 rounded-full bg-neon-cyan shadow-glow-cyan" />
        </span>
        <span className="absolute inset-[9%] animate-holo-ring-reverse rounded-full border border-neon-violet/60 shadow-glow-violet [--tilt:rotateY(70deg)]">
          <span className="absolute top-1/2 -left-1.5 size-3 rounded-full bg-neon-violet shadow-glow-violet" />
        </span>
        <span className="absolute inset-[18%] animate-holo-ring rounded-full border border-dashed border-neon-blue/60 [--tilt:rotateX(48deg)_rotateY(42deg)]">
          <span className="absolute -bottom-1 left-1/2 size-2 rounded-full bg-neon-blue shadow-glow-blue" />
        </span>
        <span className="glass absolute top-[14%] right-[6%] h-10 w-16 translate-z-24 rounded-lg border-neon-cyan/40 opacity-70" />
        <span className="glass absolute bottom-[16%] left-[4%] h-12 w-20 -translate-z-20 rounded-lg border-neon-violet/40 opacity-60" />
      </motion.div>
      <div className="holo-core absolute inset-[31%] flex animate-float-slow items-center justify-center rounded-full text-foreground">
        {children}
      </div>
    </div>
  );
}

/** Pulls its child gently toward the pointer. Inactive on touch and for reduced motion. */
export function Magnetic({
  children,
  className,
  strength = 0.3,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  return (
    <motion.span
      className={cn("inline-flex", className)}
      style={{ x: sx, y: sy }}
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
        y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.span>
  );
}

/** Counts up to `value` the first time it scrolls into view. */
export function Counter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  className,
}: {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduced = useReducedMotion();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setCurrent(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setCurrent,
    });
    return () => controls.stop();
  }, [inView, reduced, value]);

  const format = (n: number) =>
    n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      <span aria-hidden="true">
        {prefix}
        {format(current)}
        {suffix}
      </span>
      <span className="sr-only">
        {prefix}
        {format(value)}
        {suffix}
      </span>
    </span>
  );
}

/** Soft blurred light used behind sections. */
export function Orb({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute rounded-full blur-3xl", className)}
    />
  );
}

/** Small line chart drawn from a list of numbers; the line draws itself when in view. */
export function Sparkline({ data, color, id }: { data: number[]; color: string; id: string }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const step = 200 / Math.max(data.length - 1, 1);
  const points = data.map(
    (v, i) => `${(i * step).toFixed(1)},${(56 - ((v - min) / range) * 48).toFixed(1)}`,
  );
  const line = `M${points.join(" L")}`;
  return (
    <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="h-16 w-full" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0.35" />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={`${line} L200,60 L0,60 Z`}
        fill={`url(#${id})`}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.6 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.6, ease: "easeOut" }}
      />
    </svg>
  );
}
