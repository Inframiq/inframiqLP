import { partBounds, partPath, type Part } from "@/lib/iq/geometry";

const ALL: Part[] = ["dot", "stem", "bowl"];

interface IqMarkProps {
  parts?: Part[];
  /** solid: filled. outline: hairline. unfinished: the bowl drawn ~70% of the
   *  way round - the "in development" motif. */
  mode?: "solid" | "outline" | "unfinished";
  /** Outline/unfinished only: draw the strokes in when scrolled into view. */
  draw?: boolean;
  strokeWidth?: number;
  className?: string;
  title?: string;
  /** Extra padding around the parts, in mark units. */
  pad?: number;
}

/** The iq mark as SVG, built from the measured geometry in lib/iq/geometry. */
export default function IqMark({
  parts = ALL,
  mode = "solid",
  draw = false,
  strokeWidth = 1,
  className = "",
  title,
  pad = 1,
}: IqMarkProps) {
  const b = parts.map(partBounds).reduce((a, c) => ({
    minX: Math.min(a.minX, c.minX),
    minY: Math.min(a.minY, c.minY),
    maxX: Math.max(a.maxX, c.maxX),
    maxY: Math.max(a.maxY, c.maxY),
  }));
  const viewBox = `${b.minX - pad} ${b.minY - pad} ${b.maxX - b.minX + pad * 2} ${b.maxY - b.minY + pad * 2}`;
  const stroked = mode !== "solid";
  return (
    <svg
      viewBox={viewBox}
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...(draw ? { "data-reveal": "" } : {})}
    >
      {title && <title>{title}</title>}
      {parts.map((part, i) => {
        const unfinished = mode === "unfinished" && part === "bowl";
        return (
          <path
            key={part}
            d={partPath(part)}
            pathLength={stroked ? 100 : undefined}
            fill={stroked ? "none" : "currentColor"}
            stroke={stroked ? "currentColor" : undefined}
            strokeWidth={stroked ? strokeWidth : undefined}
            vectorEffect={stroked ? "non-scaling-stroke" : undefined}
            strokeLinecap="round"
            strokeDasharray={unfinished ? "70 100" : undefined}
            className={draw && stroked ? "stroke-draw" : undefined}
            style={draw && stroked ? ({ "--d": `${part === "dot" ? 900 : i * 180}ms` } as React.CSSProperties) : undefined}
          />
        );
      })}
    </svg>
  );
}
