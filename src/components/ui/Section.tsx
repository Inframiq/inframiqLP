import type { ReactNode } from "react";

const tones = {
  paper: "bg-paper text-ink",
  "paper-2": "bg-paper-2 text-ink",
  white: "bg-white text-ink",
  night: "bg-navy-deep text-white",
  none: "",
} as const;

interface SectionProps {
  id?: string;
  tone?: keyof typeof tones;
  /** Which nav colour scheme applies while this section sits under the nav. */
  navTheme?: "light" | "dark";
  className?: string;
  children: ReactNode;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

export default function Section({ id, tone = "paper", navTheme, className = "", children, ...rest }: SectionProps) {
  return (
    <section
      id={id}
      data-nav-theme={navTheme ?? (tone === "night" ? "dark" : "light")}
      className={`relative ${tones[tone]} ${className}`}
      {...rest}
    >
      {children}
    </section>
  );
}
