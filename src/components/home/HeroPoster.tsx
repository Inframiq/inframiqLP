import { partPath } from "@/lib/iq/geometry";
import {
  HERO_FRAMES,
  LINES,
  arcLut,
  heroLayout,
  laneBezier,
  lanes,
  markBox,
  waveOffset,
  type Bezier,
  type Frame,
  type Line,
} from "@/lib/hero/streams";

// The hero's static composition: the three streams - each in its own line
// character - flowing in and building the iq mark. Server-rendered, so it IS
// the hero for no-JS and reduced-motion visitors, and it has to look finished
// on its own (the user's benchmark). Two layers per frame: "base" (wash,
// streams, labels) sits under the canvas; "mark" sits above it, so stream
// ends always tuck under the mark.

const f1 = (n: number) => Math.round(n * 10) / 10;
const pathD = (b: Bezier) =>
  `M${f1(b[0].x)} ${f1(b[0].y)} C${f1(b[1].x)} ${f1(b[1].y)} ${f1(b[2].x)} ${f1(b[2].y)} ${f1(b[3].x)} ${f1(b[3].y)}`;

function waveD(b: Bezier, amp: number, wavelength: number, phase: number) {
  const lut = arcLut(b, 220);
  return `M${lut.pts
    .map((p, i) => {
      const o = waveOffset(lut.cum[i], lut.length, amp, wavelength, phase);
      return `${f1(p.x + lut.normals[i].x * o)} ${f1(p.y + lut.normals[i].y * o)}`;
    })
    .join(" L")}`;
}

const LABELS: Record<Line, string> = { products: "Products", websites: "Websites", operations: "Operations" };

/** Stream styling, shared with the canvas so both draw the same strokes. */
export const STREAM_STYLE = {
  desktop: { dot: 2.2, dotGap: 7, lane: 0.8, wave: [8, 30, 1.3], wave2: [5.5, 30, 0.8] },
  mobile: { dot: 1.8, dotGap: 5.5, lane: 0.6, wave: [5, 20, 1], wave2: [3.5, 20, 0.6] },
} as const;

function Glyph({ line, x, y }: { line: Line; x: number; y: number }) {
  if (line === "products") return <circle cx={x + 3} cy={y - 3.5} r={2.6} fill="currentColor" />;
  if (line === "websites")
    return (
      <g stroke="currentColor" strokeWidth={1}>
        <line x1={x} x2={x + 9} y1={y - 5} y2={y - 5} />
        <line x1={x} x2={x + 9} y1={y - 2} y2={y - 2} />
      </g>
    );
  return <path d={`M${x} ${y - 3.5} q2.25 -4 4.5 0 t4.5 0`} fill="none" stroke="currentColor" strokeWidth={1.1} />;
}

export function PosterSvg({ frame, layer, className = "" }: { frame: Frame; layer: "base" | "mark"; className?: string }) {
  const { w, h } = HERO_FRAMES[frame];
  const L = heroLayout(frame);
  const mobile = frame === "mobile";
  const st = STREAM_STYLE[mobile ? "mobile" : "desktop"];
  const id = `p-${frame}`;
  const svgProps = {
    viewBox: `0 0 ${w} ${h}`,
    preserveAspectRatio: mobile ? "xMidYMid meet" : "xMinYMax meet",
    overflow: "visible" as const,
    className,
    "aria-hidden": true,
  };

  if (layer === "mark") {
    return (
      <svg {...svgProps}>
        <g className="text-navy" transform={`translate(${f1(L.mark.x)} ${f1(L.mark.y)}) scale(${L.mark.scale.toFixed(4)})`}>
          <path d={partPath("bowl")} fill="currentColor" className="mark-part mark-bowl" />
          <path d={partPath("stem")} fill="currentColor" className="mark-part mark-stem" />
          <path d={partPath("dot")} fill="currentColor" className="mark-part mark-dot" />
        </g>
      </svg>
    );
  }

  const box = markBox(L.mark);
  const cx = (box.minX + box.maxX) / 2;
  const cy = (box.minY + box.maxY) / 2;
  return (
    <svg {...svgProps}>
      <defs>
        <radialGradient id={`${id}-wash`} cx={cx} cy={cy} r={(box.maxY - box.minY) * 0.85} gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3461F0" stopOpacity="0.085" />
          <stop offset="0.45" stopColor="#3461F0" stopOpacity="0.035" />
          <stop offset="0.8" stopColor="#3461F0" stopOpacity="0.008" />
          <stop offset="1" stopColor="#3461F0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-fade`} x1={L.labelEnd} x2={w} y1="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#0E1424" stopOpacity="0.22" />
          <stop offset="0.12" stopColor="#0E1424" stopOpacity="0.42" />
          <stop offset="0.6" stopColor="#0E1424" stopOpacity="0.5" />
          <stop offset="1" stopColor="#1C2A47" stopOpacity="0.62" />
        </linearGradient>
      </defs>

      <rect x={box.minX - 400} y={box.minY - 400} width={box.maxX - box.minX + 800} height={box.maxY - box.minY + 800} fill={`url(#${id}-wash)`} />

      <g className="hero-streams" fill="none" stroke={`url(#${id}-fade)`} strokeLinecap="round">
        {/* Products: a particle stream - dotted lanes converging on the dot. */}
        {lanes("products", mobile, L.mark.scale).map((ln) => (
          <path key={`p${ln.offset}`} d={pathD(laneBezier(L.paths.products, ln.offset, ln.spread))} strokeWidth={st.dot} strokeDasharray={`0 ${st.dotGap}`} />
        ))}
        {/* Websites: structured parallel lines, filling the bowl's stroke. */}
        {lanes("websites", mobile, L.mark.scale).map((ln) => (
          <path key={`w${ln.offset}`} d={pathD(laneBezier(L.paths.websites, ln.offset, ln.spread))} strokeWidth={st.lane} />
        ))}
        {/* Operations: one continuous signal, settling as it reaches the stem. */}
        <path d={waveD(L.paths.operations, st.wave[0], st.wave[1], 0)} strokeWidth={st.wave[2]} />
        <path d={waveD(L.paths.operations, st.wave2[0], st.wave2[1], Math.PI)} strokeWidth={st.wave2[2]} opacity={0.6} />
      </g>

      <g className="text-mute" fontFamily="var(--font-geist-mono), ui-monospace, monospace" fontSize={mobile ? 9.5 : 11} letterSpacing={mobile ? 0.9 : 1.1}>
        {LINES.map((l, i) => (
          <g key={l} fill="currentColor">
            <Glyph line={l} x={L.labelX} y={L.origins[l].y + 3.5} />
            <text x={L.labelX + 16} y={L.origins[l].y + 3.8}>
              <tspan className="fill-ink">{`0${i + 1}`}</tspan>
              {`  ${LABELS[l].toUpperCase()}`}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

const DESKTOP: Frame[] = ["wide", "desktop", "tall"];

/** Desktop posters, one per frame, shown by container queries on the stage's
 *  aspect ratio (see .hero-stage in globals.css). */
export function DesktopPosters({ layer }: { layer: "base" | "mark" }) {
  return (
    <>
      {DESKTOP.map((f) => (
        <PosterSvg key={f} frame={f} layer={layer} className={`poster poster-${f} pointer-events-none absolute inset-0 h-full w-full`} />
      ))}
    </>
  );
}
