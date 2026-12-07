import type { ReactNode } from "react";

/** Mono section label, e.g. `PRODUCTS`. Labels only: no counters (01, 02…) unless the order means something. */
export default function Eyebrow({
  children,
  className = "",
  tone = "light",
}: {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <p className={`t-eyebrow flex items-center gap-3 ${tone === "dark" ? "text-white/55" : "text-mute"} ${className}`}>
      <span>{children}</span>
    </p>
  );
}
