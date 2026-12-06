import Link from "next/link";
import type { ReactNode } from "react";

export default function TextLink({
  href,
  children,
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
  className?: string;
}) {
  const inner = (
    <>
      <span className="u-link pb-0.5">{children}</span>
      <span aria-hidden className="btn-arrow inline-block">{external ? "↗" : "→"}</span>
    </>
  );
  const cls = `btn inline-flex items-center gap-1.5 text-[15px] font-medium ${className}`;
  return external ? (
    <a href={href} target="_blank" rel="noopener" className={cls}>
      {inner}
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}
