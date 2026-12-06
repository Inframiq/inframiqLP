import type { CSSProperties, ElementType, ReactNode } from "react";

type Css = CSSProperties & Record<`--${string}`, string | number>;

/**
 * Words rise from a clipped mask, staggered 55ms. Server component: the
 * motion is CSS (globals.css "reveal system"). With `inView`, it waits for
 * RevealObserver; without, it plays at first paint (hero).
 */
export function RevealText({
  text,
  as: Tag = "span",
  className = "",
  delay = 0,
  inView = true,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  inView?: boolean;
}) {
  const words = text.split(" ");
  return (
    <Tag className={className} {...(inView ? { "data-reveal": "" } : {})} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="rw">
          <span style={{ "--i": i, "--d": `${delay}ms` } as Css}>{w}</span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/** Block fade + rise on view (or at first paint with inView={false}). */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
  inView = true,
  kind = "fade-up",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
  inView?: boolean;
  kind?: "fade-up" | "fade-in";
}) {
  return (
    <Tag
      className={`${kind} ${className}`}
      style={{ "--d": `${delay}ms` } as Css}
      {...(inView ? { "data-reveal": "" } : {})}
    >
      {children}
    </Tag>
  );
}
