import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  primary: "bg-cobalt text-white hover:bg-[#2950d6]",
  secondary: "border border-rule-strong text-ink hover:border-ink",
  "ghost-light": "border border-white/25 text-white hover:border-white",
  ink: "bg-ink text-white hover:bg-navy",
} as const;

export const buttonClass = (variant: keyof typeof variants = "primary", extra = "") =>
  `btn group inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full text-[15px] font-medium tracking-[-0.01em] transition-colors duration-300 ${variants[variant]} ${extra}`;

export function ButtonArrow({ external = false }: { external?: boolean }) {
  return (
    <span aria-hidden className="btn-arrow inline-block">
      {external ? "↗" : "→"}
    </span>
  );
}

export default function Button({
  href,
  variant = "primary",
  external = false,
  children,
  className = "",
  onClick,
}: {
  href: string;
  variant?: keyof typeof variants;
  external?: boolean;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}) {
  const cls = buttonClass(variant, className);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener" className={cls} onClick={onClick}>
        {children}
        <ButtonArrow external />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cls} onClick={onClick}>
      {children}
      <ButtonArrow />
    </Link>
  );
}
