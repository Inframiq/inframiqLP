/** A full-width hairline following the bowl's arch, drawn in on scroll.
 *  Used sparingly: two transitions on the homepage (spec 6.4.5). */
export default function BowlDivider({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <div aria-hidden className={`frame ${className}`}>
      <svg viewBox="0 0 1000 80" preserveAspectRatio="none" className="block h-14 w-full sm:h-20" data-reveal="">
        <path
          d="M0 80 C 0 22, 160 2, 500 2 C 840 2, 1000 22, 1000 80"
          fill="none"
          stroke={tone === "dark" ? "rgba(255,255,255,0.18)" : "rgba(14,20,36,0.2)"}
          strokeWidth={1}
          vectorEffect="non-scaling-stroke"
          pathLength={100}
          className="stroke-draw"
          style={{ "--d": "0ms" } as React.CSSProperties}
        />
      </svg>
    </div>
  );
}
