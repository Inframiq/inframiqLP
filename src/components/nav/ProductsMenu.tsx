"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import IqMark from "@/components/brand/IqMark";
import StatusDot from "@/components/ui/StatusDot";
import { productList, routes } from "@/lib/site";

/** Products disclosure: hover (fine pointers, 120ms intent delay), click,
 *  Enter/Space. Esc closes and returns focus; outside click and route
 *  changes close it. */
export default function ProductsMenu({ dark }: { dark: boolean }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const panelId = useId();
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const pathname = usePathname();
  const reduce = useReducedMotion();

  const close = useCallback((refocus = false) => {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  }, []);

  // Close on navigation (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(true);
    const onDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open, close]);

  const canHover = () => typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const onEnter = () => {
    if (!canHover()) return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpen(true), 120);
  };
  const onLeave = () => {
    if (!canHover()) return;
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setOpen(false), 160);
  };

  const product = productList[active];
  const text = dark ? "text-white" : "text-ink";
  const subtle = dark ? "text-white/70 hover:text-white" : "text-graphite hover:text-ink";

  return (
    <div ref={wrapRef} className="relative" onPointerEnter={onEnter} onPointerLeave={onLeave}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14.5px] transition-colors ${
          open || pathname.startsWith(routes.products) ? text : subtle
        }`}
      >
        Products
        <svg aria-hidden viewBox="0 0 10 6" className={`h-[6px] w-[10px] transition-transform duration-300 ${open ? "rotate-180" : ""}`}>
          <path d="M1 1l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 4 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-[calc(100%+10px)] w-[600px] overflow-hidden rounded-2xl bg-white text-ink ring-1 ring-rule shadow-[0_30px_60px_-24px_rgba(14,20,36,0.35)]"
          >
            <div className="grid grid-cols-[1fr_220px]">
              <ul className="p-2.5">
                {productList.map((p, i) => {
                  const inner = (
                    <>
                      <span className="flex items-center justify-between gap-3">
                        <span className="text-[15px] font-medium tracking-[-0.01em]">
                          {p.name}
                          {p.external && <span aria-hidden className="ml-1 text-mute">↗</span>}
                        </span>
                        <StatusDot state={p.status} label={p.statusLabel} className="text-mute" />
                      </span>
                      <span className="mt-1 block text-[13px] leading-snug text-graphite">{p.tagline}</span>
                    </>
                  );
                  const cls = `block rounded-xl px-3.5 py-3 transition-colors ${active === i ? "bg-paper" : ""}`;
                  return (
                    <li key={p.key} onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
                      {p.external ? (
                        <a href={p.href} target="_blank" rel="noopener" className={cls}>
                          {inner}
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      ) : (
                        <Link href={p.href} className={cls}>
                          {inner}
                        </Link>
                      )}
                    </li>
                  );
                })}
                <li className="mt-1 border-t border-rule px-3.5 pb-1 pt-3">
                  <Link href={routes.products} className="btn inline-flex items-center gap-1.5 text-[13.5px] font-medium">
                    <span className="u-link">All products</span>
                    <span aria-hidden className="btn-arrow">→</span>
                  </Link>
                </li>
              </ul>
              <div aria-hidden className="relative flex items-center justify-center overflow-hidden border-l border-rule bg-paper p-5">
                {product.key === "kripax" ? (
                  <Image src="/products/kripax/review.webp" alt="" width={1088} height={1231} loading="eager" sizes="150px" className="h-auto w-[150px] drop-shadow-[0_16px_24px_rgba(14,20,36,0.18)]" />
                ) : (
                  <div className="flex flex-col items-center gap-3 text-ink">
                    <IqMark parts={["bowl"]} mode="unfinished" strokeWidth={1.5} className="h-24 w-auto" />
                    <span className="t-eyebrow text-mute">In the workshop</span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
