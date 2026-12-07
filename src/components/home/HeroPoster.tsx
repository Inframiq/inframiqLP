import { partPath } from "@/lib/iq/geometry";
import { HERO_FRAMES, heroLayout, markBox, type Frame } from "@/lib/hero/streams";

// The hero's art: the iq mark on a soft cobalt wash, placed per reference
// frame by heroLayout(). Server-rendered and static. Two layers per frame:
// "base" (the wash) and "mark".

const f1 = (n: number) => Math.round(n * 10) / 10;

function PosterSvg({ frame, layer, className = "" }: { frame: Frame; layer: "base" | "mark"; className?: string }) {
  const { w, h } = HERO_FRAMES[frame];
  const L = heroLayout(frame);
  const id = `p-${frame}`;
  const svgProps = {
    viewBox: `0 0 ${w} ${h}`,
    preserveAspectRatio: "xMinYMax meet",
    overflow: "visible" as const,
    className,
    "aria-hidden": true,
  };

  if (layer === "mark") {
    return (
      <svg {...svgProps}>
        <g className="text-navy" transform={`translate(${f1(L.mark.x)} ${f1(L.mark.y)}) scale(${L.mark.scale.toFixed(4)})`}>
          <path d={partPath("bowl")} fill="currentColor" />
          <path d={partPath("stem")} fill="currentColor" />
          <path d={partPath("dot")} fill="currentColor" />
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
      </defs>

      <rect x={box.minX - 400} y={box.minY - 400} width={box.maxX - box.minX + 800} height={box.maxY - box.minY + 800} fill={`url(#${id}-wash)`} />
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
