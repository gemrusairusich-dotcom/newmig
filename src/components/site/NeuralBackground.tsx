import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface Node3 {
  x: number;
  y: number;
  z: number;
  r: number;
  c: number;
}

interface Pulse {
  edge: number;
  t: number;
  speed: number;
}

const FOCAL = 2.6;
const POINTER_DISTANCE = 170;

/**
 * 3D neural network on a canvas: a cloud of nodes that slowly rotates in depth, steered by the
 * pointer, with light signals travelling along the links. Pauses when off screen and draws a
 * single still frame for visitors who prefer reduced motion.
 */
export function NeuralBackground({
  className,
  density = 1,
}: {
  className?: string;
  density?: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const styles = getComputedStyle(document.documentElement);
    const colors = ["--neon-cyan", "--neon-blue", "--neon-violet"].map((name) =>
      styles.getPropertyValue(name).trim(),
    );
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999, active: false };
    let width = 0;
    let height = 0;
    let nodes: Node3[] = [];
    let edges: [number, number][] = [];
    let pulses: Pulse[] = [];
    let projected: { x: number; y: number; s: number; depth: number }[] = [];
    let spin = 0.6;
    let yaw = 0;
    let pitch = 0.18;
    let raf = 0;
    let visible = true;

    const build = () => {
      const count = Math.max(34, Math.min(120, Math.round(((width * height) / 11000) * density)));
      nodes = Array.from({ length: count }, () => {
        // Random direction, radius biased outward so the cloud reads as a hollow globe.
        const u = Math.random() * 2 - 1;
        const theta = Math.random() * Math.PI * 2;
        const radius = 0.45 + Math.random() * 0.55;
        const ring = Math.sqrt(1 - u * u);
        return {
          x: Math.cos(theta) * ring * radius,
          y: u * radius,
          z: Math.sin(theta) * ring * radius,
          r: 1.1 + Math.random() * 1.7,
          c: Math.floor(Math.random() * colors.length),
        };
      });
      // Link every node to its three nearest neighbours. The cloud is rigid, so this runs once.
      const seen = new Set<string>();
      edges = [];
      nodes.forEach((a, i) => {
        const nearest = nodes
          .map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) }))
          .filter((n) => n.j !== i && n.d < 0.62)
          .sort((m, n) => m.d - n.d)
          .slice(0, 3);
        for (const n of nearest) {
          const key = i < n.j ? `${i}-${n.j}` : `${n.j}-${i}`;
          if (!seen.has(key)) {
            seen.add(key);
            edges.push([i, n.j]);
          }
        }
      });
      pulses = Array.from({ length: Math.min(edges.length, Math.round(count / 5)) }, () => ({
        edge: Math.floor(Math.random() * edges.length),
        t: Math.random(),
        speed: 0.006 + Math.random() * 0.01,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height * 0.46;
      const rx = Math.max(width * 0.6, 320);
      const ry = Math.max(height * 0.52, 260);

      if (!reduced) {
        spin += 0.0016;
        const targetYaw = pointer.active ? (pointer.x / width - 0.5) * 0.9 : 0;
        const targetPitch = pointer.active ? 0.18 + (pointer.y / height - 0.5) * 0.5 : 0.18;
        yaw += (targetYaw - yaw) * 0.04;
        pitch += (targetPitch - pitch) * 0.04;
      }
      const angle = spin + yaw;
      const cosY = Math.cos(angle);
      const sinY = Math.sin(angle);
      const cosX = Math.cos(pitch);
      const sinX = Math.sin(pitch);

      projected = nodes.map((n) => {
        const x1 = n.x * cosY + n.z * sinY;
        const z1 = n.z * cosY - n.x * sinY;
        const y2 = n.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.y * sinX;
        const s = FOCAL / (FOCAL + z2);
        // depth: 1 = nearest to the viewer, 0 = farthest.
        return { x: cx + x1 * s * rx, y: cy + y2 * s * ry, s, depth: (1 - z2) / 2 };
      });

      ctx.lineWidth = 1;
      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        const node = nodes[i];
        if (!a || !b || !node) continue;
        ctx.globalAlpha = 0.07 + ((a.depth + b.depth) / 2) * 0.3;
        ctx.strokeStyle = colors[node.c] ?? "";
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Signals travelling along the links.
      for (const pulse of pulses) {
        if (!reduced) {
          pulse.t += pulse.speed;
          if (pulse.t > 1) {
            pulse.t = 0;
            pulse.edge = Math.floor(Math.random() * edges.length);
          }
        }
        const edge = edges[pulse.edge];
        if (!edge) continue;
        const a = projected[edge[0]];
        const b = projected[edge[1]];
        if (!a || !b) continue;
        const px = a.x + (b.x - a.x) * pulse.t;
        const py = a.y + (b.y - a.y) * pulse.t;
        const depth = a.depth + (b.depth - a.depth) * pulse.t;
        ctx.globalAlpha = 0.35 + depth * 0.6;
        ctx.fillStyle = colors[0] ?? "";
        ctx.beginPath();
        ctx.arc(px, py, 1.2 + depth * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }

      projected.forEach((p, i) => {
        const node = nodes[i];
        if (!node) return;
        const pd = Math.hypot(p.x - pointer.x, p.y - pointer.y);
        const near = pd < POINTER_DISTANCE ? 1 - pd / POINTER_DISTANCE : 0;
        if (near > 0) {
          ctx.globalAlpha = near * 0.7;
          ctx.strokeStyle = colors[0] ?? "";
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
        const radius = node.r * p.s * (1 + near * 0.9);
        ctx.fillStyle = colors[node.c] ?? "";
        ctx.globalAlpha = 0.05 + p.depth * 0.16;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius * 3.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.25 + p.depth * 0.75;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      draw();
      if (visible && !reduced) raf = requestAnimationFrame(loop);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
      if (reduced) draw();
    };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active =
        e.pointerType === "mouse" && pointer.y > -100 && pointer.y < rect.height + 100;
    };

    const observer = new IntersectionObserver(([entry]) => {
      const now = entry?.isIntersecting ?? true;
      if (now && !visible && !reduced) {
        visible = true;
        raf = requestAnimationFrame(loop);
      }
      visible = now;
    });

    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    if (!reduced) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [density]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={cn("pointer-events-none size-full", className)}
    />
  );
}
