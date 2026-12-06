"use client";

import { useEffect, useRef } from "react";
import {
  HERO_FRAMES,
  INTRO,
  LINES,
  arcLut,
  builtParts,
  displace,
  fitTransform,
  heroLayout,
  introProgress,
  laneBezier,
  lanes,
  pickFrame,
  streamDensity,
  waveOffset,
  type Bezier,
  type Frame,
  type Line,
  type Lut,
} from "@/lib/hero/streams";
import { STREAM_STYLE } from "@/components/home/HeroPoster";

/*
 * The convergence, animated. Draws the poster's own three streams so static
 * and animated compositions are identical:
 *   intro  - each stream draws itself from its label into the mark; the
 *            mark part it feeds fills in as it arrives (data-built on the
 *            stage drives the SVG mark layer above this canvas)
 *   after  - dots keep flowing toward the dot, a pulse travels the website
 *            lanes, the operations signal moves; the pointer parts the lines
 * Performance: everything is precomputed per resize (lookup tables in px);
 * the frame loop only walks arrays. Pauses off-screen and in hidden tabs,
 * caps DPR at 2, and drops to a lighter sampling if frames run long.
 */

type Px = { x: number; y: number };
interface LaneRt {
  lut: Lut;
}
interface Scene {
  frame: Frame;
  scale: number;
  lanes: Record<Line, LaneRt[]>;
  gradient: CanvasGradient;
  st: (typeof STREAM_STYLE)["desktop"] | (typeof STREAM_STYLE)["mobile"];
}

const WAVE_SPEED = 36; // px/s along the operations line
const DOT_SPEED = 26; // px/s for the product particles
const PULSE_SPEED = 170; // px/s for the website pulse
const POINTER_R = 120;
const POINTER_K = 18;

export default function HeroCanvas({ variant }: { variant: "desktop" | "mobile" }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const stage = canvas?.parentElement;
    if (!canvas || !stage) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stage.setAttribute("data-built", "dot stem bowl");
      return;
    }

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let light = !fine || window.innerWidth < 768;
    let scene: Scene | null = null;
    let w = 0;
    let h = 0;
    const dpr = Math.min(2, window.devicePixelRatio || 1);

    const build = () => {
      const rect = stage.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      if (w < 2 || h < 2) return;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const frame: Frame = variant === "mobile" ? "mobile" : pickFrame(w, h);
      const fr = HERO_FRAMES[frame];
      const t = fitTransform(fr, { w, h }, frame === "mobile" ? "center" : "bottom-left");
      const L = heroLayout(frame);
      const dens = streamDensity(light);
      const toPx = (b: Bezier): Bezier => b.map((p) => ({ x: t.dx + p.x * t.scale, y: t.dy + p.y * t.scale })) as Bezier;
      const mobile = frame === "mobile";
      const laneMap = {} as Record<Line, LaneRt[]>;
      for (const line of LINES) {
        const n = line === "operations" ? dens.waveSamples : dens.laneSamples;
        laneMap[line] = lanes(line, mobile, L.mark.scale).map((ln) => ({
          lut: arcLut(toPx(laneBezier(L.paths[line], ln.offset, ln.spread)), n),
        }));
      }
      const gx0 = t.dx + L.labelEnd * t.scale;
      const gx1 = t.dx + fr.w * t.scale;
      const g = ctx.createLinearGradient(gx0, 0, gx1, 0);
      g.addColorStop(0, "rgba(14,20,36,0.22)");
      g.addColorStop(0.12, "rgba(14,20,36,0.42)");
      g.addColorStop(0.6, "rgba(14,20,36,0.5)");
      g.addColorStop(1, "rgba(28,42,71,0.62)");
      scene = { frame, scale: t.scale, lanes: laneMap, gradient: g, st: STREAM_STYLE[mobile ? "mobile" : "desktop"] };
    };

    // Pointer, eased toward the real position; strength fades in and out.
    const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, k: 0, target: 0 };
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      pointer.tx = e.clientX - r.left;
      pointer.ty = e.clientY - r.top;
      pointer.target = pointer.tx >= 0 && pointer.ty >= 0 && pointer.tx <= r.width && pointer.ty <= r.height ? 1 : 0;
      if (pointer.x < -9000) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
    };
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });

    const push = (p: Px): Px => {
      if (pointer.k < 0.01) return p;
      const d = displace(p, pointer, POINTER_R, POINTER_K * pointer.k);
      return { x: p.x + d.x, y: p.y + d.y };
    };

    const drawPartial = (lut: Lut, visible: number, offsetFn?: (i: number) => number) => {
      const { pts, normals, cum } = lut;
      ctx.beginPath();
      for (let i = 0; i < pts.length; i++) {
        let p = pts[i];
        let len = cum[i];
        if (len > visible) {
          // interpolate the last segment so the head moves smoothly
          const a = pts[i - 1] ?? p;
          const f = (visible - cum[i - 1]) / (len - cum[i - 1] || 1);
          p = { x: a.x + (p.x - a.x) * f, y: a.y + (p.y - a.y) * f };
          len = visible;
        }
        const o = offsetFn ? offsetFn(i) : 0;
        const q = push({ x: p.x + normals[i].x * o, y: p.y + normals[i].y * o });
        if (i === 0) ctx.moveTo(q.x, q.y);
        else ctx.lineTo(q.x, q.y);
        if (len >= visible) break;
      }
      ctx.stroke();
    };

    let start = 0;
    let lastBuilt = "";
    let running = false;
    let raf = 0;
    let frames = 0;
    let slowSum = 0;
    let degraded = false;

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (!scene) return;
      const t0 = performance.now();
      if (!start) start = now;
      const ms = now - start;
      const sc = scene;

      pointer.target = pointer.target && fine ? 1 : 0;
      pointer.k += (pointer.target - pointer.k) * 0.08;
      pointer.x += (pointer.tx - pointer.x) * 0.15;
      pointer.y += (pointer.ty - pointer.y) * 0.15;

      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = sc.gradient;
      ctx.fillStyle = sc.gradient;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      const s = sc.scale;
      const after = Math.max(0, ms - INTRO.total);

      // Websites: structured lanes + a travelling pulse.
      const pw = introProgress("websites", ms);
      ctx.lineWidth = sc.st.lane * s;
      for (const ln of sc.lanes.websites) drawPartial(ln.lut, ln.lut.length * pw);
      if (after > 0) {
        ctx.save();
        ctx.strokeStyle = "rgba(28,42,71,0.85)";
        ctx.lineWidth = sc.st.lane * s * 1.5;
        sc.lanes.websites.forEach((ln, i) => {
          const span = ln.lut.length + 600;
          const head = ((after / 1000) * PULSE_SPEED * s + i * 110) % span - 300;
          if (head < 0 || head - 70 * s > ln.lut.length) return;
          const { pts, cum } = ln.lut;
          ctx.beginPath();
          let started = false;
          for (let k = 0; k < pts.length; k++) {
            if (cum[k] < head - 70 * s) continue;
            if (cum[k] > head) break;
            const q = push(pts[k]);
            if (!started) {
              ctx.moveTo(q.x, q.y);
              started = true;
            } else ctx.lineTo(q.x, q.y);
          }
          ctx.stroke();
        });
        ctx.restore();
      }

      // Operations: the moving signal (two strands).
      const po = introProgress("operations", ms);
      const phase = ((ms / 1000) * WAVE_SPEED * 2 * Math.PI) / (sc.st.wave[1] * s);
      const strands: [readonly number[], number][] = [
        [sc.st.wave, 1],
        [sc.st.wave2, 0.6],
      ];
      for (const [cfg, alpha] of strands) {
        const lut = sc.lanes.operations[0].lut;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = cfg[2] * s;
        const base = alpha === 1 ? 0 : Math.PI;
        drawPartial(lut, lut.length * po, (i) => waveOffset(lut.cum[i], lut.length, cfg[0] * s, cfg[1] * s, base - phase));
      }
      ctx.globalAlpha = 1;

      // Products: particles flowing toward the dot.
      const pp = introProgress("products", ms);
      const gap = sc.st.dotGap * s;
      const size = sc.st.dot * s * 0.82;
      const flow = ((ms / 1000) * DOT_SPEED * s) % gap;
      for (const ln of sc.lanes.products) {
        const { pts, cum, length } = ln.lut;
        const visible = length * pp;
        let k = 1;
        for (let d = flow; d <= visible; d += gap) {
          while (k < cum.length - 1 && cum[k] < d) k++;
          const a = pts[k - 1];
          const b = pts[k];
          const f = (d - cum[k - 1]) / (cum[k] - cum[k - 1] || 1);
          const q = push({ x: a.x + (b.x - a.x) * f, y: a.y + (b.y - a.y) * f });
          ctx.fillRect(q.x - size / 2, q.y - size / 2, size, size);
        }
      }

      // Hand the mark's parts over as their streams arrive.
      const built = builtParts(ms).join(" ");
      if (built !== lastBuilt) {
        lastBuilt = built;
        if (built) stage.setAttribute("data-built", built);
      }

      // Budget guard: if frames run long, sample more coarsely (once).
      if (!degraded) {
        frames++;
        slowSum += performance.now() - t0;
        if (frames === 30) {
          if (slowSum / frames > 8) {
            degraded = true;
            light = true;
            build();
          }
          frames = 0;
          slowSum = 0;
        }
      }
    };

    const play = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };
    const pause = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    build();
    stage.setAttribute("data-canvas", "");
    canvas.setAttribute("data-on", "");
    play();

    const ro = new ResizeObserver(() => build());
    ro.observe(stage);
    let onScreen = true;
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen && !document.hidden) play();
      else pause();
    });
    io.observe(stage);
    const onVis = () => (document.hidden || !onScreen ? pause() : play());
    document.addEventListener("visibilitychange", onVis);

    return () => {
      pause();
      // If the canvas goes away (e.g. resized below the desktop stage), hand
      // the streams back to the poster.
      stage.removeAttribute("data-canvas");
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
    };
  }, [variant]);

  return <canvas ref={ref} aria-hidden className="hero-canvas pointer-events-none absolute inset-0" />;
}
