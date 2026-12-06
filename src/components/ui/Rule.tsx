/** Hairline that draws itself left-to-right when it scrolls into view. */
export default function Rule({ tone = "light", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <div data-reveal className={`h-px w-full ${className}`}>
      <div className={`draw-x h-px w-full ${tone === "dark" ? "bg-white/15" : "bg-rule-strong"}`} />
    </div>
  );
}
