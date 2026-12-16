import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { navLinks } from "@/content/site";
import { EASE } from "@/lib/motion";

/** Thin neon bar at the top of the page showing how far the visitor has scrolled. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="bg-gradient-neon fixed inset-x-0 top-0 z-60 h-0.5 origin-left shadow-glow-cyan"
    />
  );
}

/** Glowing ring that trails the pointer. Desktop (mouse) only; the normal cursor stays visible. */
export function CustomCursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 380, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    setEnabled(true);
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target instanceof Element ? e.target : null;
      setActive(Boolean(target?.closest("a, button, input, textarea, [role='button']")));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed top-0 left-0 z-70"
    >
      <motion.div
        animate={{ scale: active ? 1.9 : 1, opacity: active ? 0.9 : 0.55 }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="-mt-4 -ml-4 size-8 rounded-full border border-neon-cyan shadow-glow-cyan"
      />
    </motion.div>
  );
}

/**
 * Opening transition: a neon line draws across the screen, then the page splits open.
 * Pure CSS, so it clears itself even before the page's scripts have loaded.
 */
export function IntroCurtain() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-90">
      <div className="absolute inset-x-0 top-0 h-1/2 animate-intro-top bg-background" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 animate-intro-bottom bg-background" />
      <div className="bg-gradient-neon absolute inset-x-0 top-1/2 h-px origin-left animate-intro-line shadow-glow-cyan" />
    </div>
  );
}

const BARS = [0, 1, 2, 3, 4];
const COVER_MS = 620;

/**
 * Transition between sections: clicking a link to another part of the page sweeps neon bars
 * across the screen, jumps to the section behind them, then sweeps them away.
 * Visitors who prefer reduced motion get a plain jump instead.
 */
export function SectionTransition() {
  const reduced = useReducedMotion();
  const [label, setLabel] = useState<string | null>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (reduced) return;
    let timer = 0;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
        return;
      const link =
        e.target instanceof Element ? e.target.closest<HTMLAnchorElement>('a[href^="#"]') : null;
      const id = link?.getAttribute("href")?.slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!id || !target) return;
      e.preventDefault();
      if (busy.current) return;
      busy.current = true;
      setLabel(navLinks.find((l) => l.id === id)?.label ?? (id === "contact" ? "Contact" : "D4S"));
      timer = window.setTimeout(() => {
        target.scrollIntoView({ behavior: "instant", block: "start" });
        window.history.pushState(null, "", `#${id}`);
        if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
        setLabel(null);
        busy.current = false;
      }, COVER_MS);
    };
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      window.clearTimeout(timer);
      busy.current = false;
    };
  }, [reduced]);

  return (
    <AnimatePresence>
      {label ? (
        <motion.div
          key="curtain"
          aria-hidden="true"
          className="fixed inset-0 z-90 flex"
          exit={{ opacity: 1, transition: { duration: 0.6 } }}
        >
          {BARS.map((i) => (
            <motion.span
              key={i}
              initial={{ scaleY: 0, originY: 1 }}
              animate={{
                scaleY: 1,
                originY: 1,
                transition: { duration: 0.4, delay: i * 0.045, ease: EASE },
              }}
              exit={{
                scaleY: 0,
                originY: 0,
                transition: { duration: 0.45, delay: i * 0.045, ease: EASE },
              }}
              className="relative h-full flex-1 bg-surface"
            >
              <span className="bg-gradient-neon absolute inset-x-0 top-0 h-0.5 shadow-glow-cyan" />
              <span className="bg-gradient-neon absolute inset-x-0 bottom-0 h-0.5 shadow-glow-violet" />
            </motion.span>
          ))}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.35, delay: 0.22, ease: EASE } }}
            exit={{ opacity: 0, y: -24, transition: { duration: 0.2 } }}
            className="text-gradient absolute inset-0 flex items-center justify-center font-display text-4xl font-semibold sm:text-6xl"
          >
            {label}
          </motion.p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
