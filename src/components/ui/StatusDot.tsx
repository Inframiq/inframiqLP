/** The mark's dot as a status: filled cobalt = live, hollow ring = in development. */
export default function StatusDot({
  state,
  label,
  tone = "light",
  className = "",
}: {
  state: "live" | "dev";
  label?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const ring = tone === "dark" ? "border-white/70" : "border-ink";
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <span
        aria-hidden
        className={
          state === "live"
            ? "live-pulse inline-block h-2 w-2 rounded-full bg-cobalt"
            : `inline-block h-2 w-2 rounded-full border-[1.5px] ${ring}`
        }
      />
      {label && <span className="t-eyebrow">{label}</span>}
    </span>
  );
}
