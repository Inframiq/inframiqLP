// Hero composition maths: where the iq mark sits, where the three streams
// (one per business line) enter, and the curves that carry them into the
// mark. Computed in two fixed reference frames; the static poster (SVG
// viewBox) and the canvas (via fitTransform) both map a frame onto the
// real hero box the same way, so they always coincide. Pure module.

import { VIEWBOX, partBounds, partOfLine, type P } from "../iq/geometry.ts";

export type Line = "products" | "websites" | "operations";
export type Bezier = [P, P, P, P];
export type Frame = "wide" | "desktop" | "tall" | "mobile";

export const LINES: readonly Line[] = ["products", "websites", "operations"];

// Three desktop frames bracket the hero's real aspect ratios (short laptops
// and wide monitors -> "wide", the common case -> "desktop", small/tall
// windows -> "tall"); the nearest one is drawn with a mild slice. Below the
// lg breakpoint the visual is its own block ("mobile").
export const HERO_FRAMES = {
  wide: { w: 1600, h: 820 },
  desktop: { w: 1440, h: 900 },
  tall: { w: 1180, h: 940 },
  mobile: { w: 390, h: 460 },
} as const;

export const DESKTOP_FRAMES = ["wide", "desktop", "tall"] as const;

/** Aspect-ratio thresholds between neighbouring desktop frames (geometric
 *  means) - mirrored by the poster's container queries. */
export const FRAME_BREAKS = {
  wideMin: Math.sqrt((1600 / 820) * (1440 / 900)),
  tallMax: Math.sqrt((1440 / 900) * (1180 / 940)),
};

export function pickFrame(w: number, h: number): Frame {
  if (w < 1024) return "mobile";
  const r = w / h;
  if (r >= FRAME_BREAKS.wideMin) return "wide";
  if (r < FRAME_BREAKS.tallMax) return "tall";
  return "desktop";
}

/** The mark's top-left (in frame px) for mark coordinate (0,0), and its scale. */
export interface MarkPlacement {
  x: number;
  y: number;
  scale: number;
}

export interface HeroLayout {
  frame: Frame;
  mark: MarkPlacement;
  /** Labels sit at labelX; each stream emerges where its label ends. */
  labelX: number;
  labelEnd: number;
  origins: Record<Line, P>;
  paths: Record<Line, Bezier>;
}

// The mark's tight bounds in its own units.
const B = (() => {
  const all = (["dot", "stem", "bowl"] as const).map(partBounds);
  return {
    minX: Math.min(...all.map((b) => b.minX)),
    minY: Math.min(...all.map((b) => b.minY)),
    maxX: Math.max(...all.map((b) => b.maxX)),
    maxY: Math.max(...all.map((b) => b.maxY)),
  };
})();

export const toFrame = (m: MarkPlacement, p: P): P => ({ x: m.x + p.x * m.scale, y: m.y + p.y * m.scale });

export function markBox(m: MarkPlacement) {
  const a = toFrame(m, { x: B.minX, y: B.minY });
  const b = toFrame(m, { x: B.maxX, y: B.maxY });
  return { minX: a.x, minY: a.y, maxX: b.x, maxY: b.y };
}

/** Where each stream lands: a point well inside its part of the mark. */
function partAnchor(line: Line): P {
  const part = partOfLine[line];
  if (part === "dot") {
    const b = partBounds("dot");
    return { x: (b.minX + b.maxX) / 2, y: (b.minY + b.maxY) / 2 };
  }
  // stem: the bottom of the U; bowl: the top of the arch.
  return part === "stem" ? { x: 70, y: 270 } : { x: 160, y: 104 };
}

function place(frame: Frame): MarkPlacement {
  const { w, h } = HERO_FRAMES[frame];
  const markH = B.maxY - B.minY;
  if (frame !== "mobile") {
    const scale = Math.min(h * 0.62, w * 0.4) / markH;
    const right = w - Math.max(96, w * 0.08);
    const top = h * 0.5 - (markH * scale) / 2 + 8;
    return { scale, x: right - B.maxX * scale, y: top - B.minY * scale };
  }
  const scale = 268 / markH;
  return { scale, x: w - 30 - B.maxX * scale, y: 34 - B.minY * scale };
}

export function heroLayout(frame: Frame): HeroLayout {
  const { w, h } = HERO_FRAMES[frame];
  const mark = place(frame);
  const box = markBox(mark);
  const desktop = frame !== "mobile";
  const labelX = desktop ? 64 : 20;
  // "03  OPERATIONS" in 11px (9.5px mobile) mono plus its glyph.
  const labelEnd = desktop ? labelX + 140 : labelX + 118;
  const originY: Record<Line, number> = desktop
    ? { products: h - 128, websites: h - 96, operations: h - 64 }
    : { products: 372, websites: 398, operations: 424 };
  const origins = {} as Record<Line, P>;
  const paths = {} as Record<Line, Bezier>;
  for (const line of LINES) {
    const o = { x: labelEnd, y: originY[line] };
    const t = toFrame(mark, partAnchor(line));
    origins[line] = o;
    // Travel flat beneath the copy, then rise into the mark from below-left;
    // the curves fan apart as they climb.
    paths[line] = desktop
      ? [o, { x: w * 0.56, y: o.y }, { x: box.minX - 70, y: o.y - (o.y - t.y) * 0.12 }, t]
      : [o, { x: w * 0.62, y: o.y }, { x: box.minX - 24, y: o.y - (o.y - t.y) * 0.18 }, t];
  }
  return { frame, mark, labelX, labelEnd, origins, paths };
}

export function bezierPoint(b: Bezier, t: number): P {
  const u = 1 - t;
  const a = u * u * u;
  const c = 3 * u * u * t;
  const d = 3 * u * t * t;
  const e = t * t * t;
  return { x: a * b[0].x + c * b[1].x + d * b[2].x + e * b[3].x, y: a * b[0].y + c * b[1].y + d * b[2].y + e * b[3].y };
}

export function bezierTangent(b: Bezier, t: number): P {
  const u = 1 - t;
  const x = 3 * u * u * (b[1].x - b[0].x) + 6 * u * t * (b[2].x - b[1].x) + 3 * t * t * (b[3].x - b[2].x);
  const y = 3 * u * u * (b[1].y - b[0].y) + 6 * u * t * (b[2].y - b[1].y) + 3 * t * t * (b[3].y - b[2].y);
  const len = Math.hypot(x, y) || 1;
  return { x: x / len, y: y / len };
}

/** SVG `preserveAspectRatio` "meet" as numbers: the uniform scale and
 *  offset that fit a whole frame into a real box. Desktop anchors
 *  bottom-left (xMinYMax) so the stream labels stay on the copy's left edge;
 *  the mobile block centres (xMidYMid). Nothing is cropped. */
export function fitTransform(frame: { w: number; h: number }, box: { w: number; h: number }, anchor: "bottom-left" | "center" = "bottom-left") {
  const scale = Math.min(box.w / frame.w, box.h / frame.h);
  if (anchor === "center") return { scale, dx: (box.w - frame.w * scale) / 2, dy: (box.h - frame.h * scale) / 2 };
  return { scale, dx: 0, dy: box.h - frame.h * scale };
}

// ---- Stream rendering model (shared by the poster and the canvas) ----------

/** A lane of a stream: offset at the start, converging toward the end,
 *  landing `endSpread` from the anchor (lanes fill the part's stroke). */
export function laneBezier(b: Bezier, offset: number, endSpread: number): Bezier {
  return [
    { x: b[0].x, y: b[0].y + offset },
    { x: b[1].x, y: b[1].y + offset },
    { x: b[2].x, y: b[2].y + offset * 0.45 },
    { x: b[3].x + endSpread * 0.35, y: b[3].y + endSpread },
  ];
}

/** Lane offsets (start) and landing spreads per line, in frame px at scale 1. */
export function lanes(line: Line, mobile: boolean, markScale: number): { offset: number; spread: number }[] {
  const s = mobile ? 0.55 : 1;
  if (line === "products") return [-1, 0, 1].map((k) => ({ offset: k * 7 * s, spread: k * 6 * s }));
  if (line === "websites") return [-2, -1, 0, 1, 2].map((k) => ({ offset: k * 4 * s, spread: k * 13 * markScale }));
  return [{ offset: 0, spread: 0 }];
}

/** The operations waveform's normal offset at arc length `len` (of `total`). */
export function waveOffset(len: number, total: number, amp: number, wavelength: number, phase: number): number {
  const t = total > 0 ? len / total : 0;
  const a = amp * Math.pow(1 - t, 1.4) * Math.min(1, t * 6);
  return Math.sin((len / wavelength) * Math.PI * 2 + phase) * a;
}

export interface Lut {
  pts: P[];
  normals: P[];
  cum: number[];
  length: number;
}

/** n+1 samples along a curve with cumulative arc length and unit normals. */
export function arcLut(b: Bezier, n: number): Lut {
  const pts: P[] = [];
  const normals: P[] = [];
  const cum: number[] = [];
  let len = 0;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const p = bezierPoint(b, t);
    if (i > 0) len += Math.hypot(p.x - pts[i - 1].x, p.y - pts[i - 1].y);
    const tan = bezierTangent(b, t);
    pts.push(p);
    normals.push({ x: -tan.y, y: tan.x });
    cum.push(len);
  }
  return { pts, normals, cum, length: len };
}

export function pointAtLength(lut: Lut, s: number): P {
  if (s <= 0) return lut.pts[0];
  if (s >= lut.length) return lut.pts[lut.pts.length - 1];
  let lo = 0;
  let hi = lut.cum.length - 1;
  while (hi - lo > 1) {
    const mid = (lo + hi) >> 1;
    if (lut.cum[mid] < s) lo = mid;
    else hi = mid;
  }
  const f = (s - lut.cum[lo]) / (lut.cum[hi] - lut.cum[lo] || 1);
  return { x: lut.pts[lo].x + (lut.pts[hi].x - lut.pts[lo].x) * f, y: lut.pts[lo].y + (lut.pts[hi].y - lut.pts[lo].y) * f };
}

/** Intro choreography (ms): each stream draws from its label into the mark;
 *  its part of the mark fills as it arrives. */
export const INTRO = {
  start: { websites: 0, operations: 160, products: 320 } as Record<Line, number>,
  duration: 1200,
  total: 320 + 1200,
};

const easeOut = (t: number) => {
  // cubic-bezier(0.22, 1, 0.36, 1) is close to easeOutQuint
  const u = 1 - Math.min(1, Math.max(0, t));
  return 1 - u * u * u * u * u;
};

export function introProgress(line: Line, ms: number): number {
  return easeOut((ms - INTRO.start[line]) / INTRO.duration);
}

export function builtParts(ms: number): ("dot" | "stem" | "bowl")[] {
  return LINES.filter((l) => ms >= INTRO.start[l] + INTRO.duration * 0.9).map((l) => partOfLine[l]);
}

/** Cursor field: offset pushing p away from c, falling off to 0 at radius r. */
export function displace(p: P, c: P, r: number, strength: number): P {
  const dx = p.x - c.x;
  const dy = p.y - c.y;
  const d = Math.hypot(dx, dy);
  if (d >= r || d === 0) return { x: 0, y: 0 };
  const k = (1 - d / r) ** 2 * strength;
  return { x: (dx / d) * k, y: (dy / d) * k };
}

/** How finely streams are sampled; lighter on touch / narrow screens. */
export function streamDensity(light: boolean) {
  return light ? { laneSamples: 70, waveSamples: 150, dotSpacing: 7 } : { laneSamples: 120, waveSamples: 260, dotSpacing: 7 };
}

export { VIEWBOX };
