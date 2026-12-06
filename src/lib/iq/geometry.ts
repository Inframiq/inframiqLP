// The iq mark from the Inframiq logo, as data, so every consumer - the SVG mark, the static hero poster and the hero
// canvas - draws exactly the logo's shape. Pure module: no imports, so it is
// unit-tested directly by node --test.

export type Part = "dot" | "stem" | "bowl";
export interface P {
  x: number;
  y: number;
}

/** The PNG's pixel box; all coordinates below are in these units. */
export const VIEWBOX = { w: 245, h: 393 } as const;

// The mark is clean geometry, measured from the logo face (shadow excluded):
// a 56-unit stroke throughout; the stem's U and the bowl's arch are
// concentric annuli (radii 58 / 114); the stem's top and the descender's foot
// are quarter discs of radius 56 - the mark's 180-degree symmetry.
const STROKE = 56;
const R_IN = 58;
const R_OUT = R_IN + STROKE;
const U = { x: 120.5, y: 185 }; // centre of the stem's U
const A = { x: 122.5, y: 187 }; // centre of the bowl's arch
const deg = Math.PI / 180;

function arc(cx: number, cy: number, r: number, from: number, to: number): P[] {
  const steps = Math.max(2, Math.ceil(Math.abs(to - from) / 3));
  const out: P[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = (from + ((to - from) * i) / steps) * deg;
    out.push({ x: cx + r * Math.cos(t), y: cy + r * Math.sin(t) });
  }
  return out;
}

const U_CUT_X = 167; // the U's right arm ends in a vertical cut
const uInnerEnd = Math.acos((U_CUT_X - U.x) / R_IN) / deg;
const uOuterEnd = Math.acos((U_CUT_X - U.x) / R_OUT) / deg;
const ARCH_CUT_OUT = { x: 64.5, y: A.y - Math.sqrt(R_OUT ** 2 - (A.x - 64.5) ** 2) };
const ARCH_CUT_IN = { x: 77, y: A.y - Math.sqrt(R_IN ** 2 - (A.x - 77) ** 2) };
const angleOf = (p: P, c: P) => Math.atan2(p.y - c.y, p.x - c.x) / deg;

export const MARK: Record<Part, P[]> = {
  dot: arc(34, 37.5, 27.5, 0, 360).slice(0, -1),
  stem: [
    ...arc(6.5, 130, STROKE, -90, 0), // top quarter disc
    ...arc(U.x, U.y, R_IN, 180, uInnerEnd), // inside of the U
    ...arc(U.x, U.y, R_OUT, uOuterEnd, 180), // outside of the U, back to the left edge
  ],
  bowl: [
    ...arc(A.x, A.y, R_OUT, angleOf(ARCH_CUT_OUT, A), 0), // over the top of the arch
    { x: A.x + R_OUT, y: 315 + STROKE }, // descender's outer edge to its foot
    ...arc(A.x + R_OUT, 315, STROKE, 90, 180), // the foot's quarter disc
    ...arc(A.x, A.y, R_IN, 0, angleOf(ARCH_CUT_IN, A)), // underside of the arch
  ],
};

/** Which part of the mark stands for which business line (spec 6.4). */
export const partOfLine = { products: "dot", websites: "bowl", operations: "stem" } as const;

export function pointInPolygon(p: P, poly: P[]): boolean {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i];
    const b = poly[j];
    if (a.y > p.y !== b.y > p.y && p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}

export function partBounds(part: Part) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const p of MARK[part]) {
    minX = Math.min(minX, p.x);
    maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y);
    maxY = Math.max(maxY, p.y);
  }
  return { minX, minY, maxX, maxY };
}

/** Small, fast, seedable PRNG (mulberry32). */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** `count` points uniformly inside a part, deterministic for a seed. */
export function samplePart(part: Part, count: number, seed: number): P[] {
  const poly = MARK[part];
  const b = partBounds(part);
  const rand = rng(seed);
  const out: P[] = [];
  while (out.length < count) {
    const p = { x: b.minX + rand() * (b.maxX - b.minX), y: b.minY + rand() * (b.maxY - b.minY) };
    if (pointInPolygon(p, poly)) out.push(p);
  }
  return out;
}

const r1 = (n: number) => Math.round(n * 10) / 10;

/**
 * Closed SVG path through an outline, smoothed with a Catmull-Rom spline
 * unless `smooth` is false. Sharp corners survive because the traced outline
 * keeps dense points there.
 */
export function polygonPath(poly: P[], smooth = true): string {
  const n = poly.length;
  let d = `M${r1(poly[0].x)} ${r1(poly[0].y)}`;
  for (let i = 0; i < n; i++) {
    const p0 = poly[(i - 1 + n) % n];
    const p1 = poly[i];
    const p2 = poly[(i + 1) % n];
    const p3 = poly[(i + 2) % n];
    if (!smooth || n < 4) {
      d += ` L${r1(p2.x)} ${r1(p2.y)}`;
      continue;
    }
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${r1(c1.x)} ${r1(c1.y)} ${r1(c2.x)} ${r1(c2.y)} ${r1(p2.x)} ${r1(p2.y)}`;
  }
  return `${d} Z`;
}

export const partPath = (part: Part) => polygonPath(MARK[part], false);
