import type { ReactNode } from "react";

/** Mono section label, e.g. `01 / PRODUCTS`. */
export default function Eyebrow({
  index,
  children,
  className = "",
  tone = "light",
}: {
  index?: string;
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <p className={`t-eyebrow flex items-center gap-3 ${tone === "dark" ? "text-white/55" : "text-mute"} ${className}`}>
      {index && (
        <>
          <span className={tone === "dark" ? "text-white" : "text-ink"}>{index}</span>
          <span aria-hidden className={`h-px w-6 ${tone === "dark" ? "bg-white/25" : "bg-rule-strong"}`} />
        </>
      )}
      <span>{children}</span>
    </p>
  );
}
