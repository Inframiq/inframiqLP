"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import IqMark from "@/components/brand/IqMark";
import StatusDot from "@/components/ui/StatusDot";
import { buttonClass, ButtonArrow } from "@/components/ui/Button";
import { navLinks } from "@/components/nav/SiteNav";
import { productList, routes } from "@/lib/site";

export default function MobileSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const opener = document.activeElement as HTMLElement | null;
    sheetRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab" || !sheetRef.current) return;
      const items = sheetRef.current.querySelectorAll<HTMLElement>("a,button");
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      opener?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={sheetRef}
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[70] flex flex-col bg-paper text-ink lg:hidden"
        >
          <div className="frame flex h-[var(--nav-h)] items-center justify-between">
            <Link href={routes.home} onClick={onClose} className="flex items-center gap-2.5" aria-label="Inframiq home">
              <IqMark className="h-[22px] w-auto" />
              <span className="text-[17px] font-semibold tracking-[-0.02em]">Inframiq</span>
            </Link>
            <button type="button" onClick={onClose} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center rounded-full">
              <svg aria-hidden viewBox="0 0 14 14" className="h-3.5 w-3.5">
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </button>
          </div>

          <div className="frame flex-1 overflow-y-auto pb-8 pt-6">
            <p className="t-eyebrow mb-3 text-mute">Products</p>
            <ul className="mb-8 border-t border-rule">
              {productList.map((p) => (
                <li key={p.key} className="border-b border-rule">
                  <a
                    href={p.href}
                    {...(p.external ? { target: "_blank", rel: "noopener" } : {})}
                    onClick={onClose}
                    className="flex items-center justify-between py-4"
                  >
                    <span className="text-[22px] font-medium tracking-[-0.02em]">
                      {p.name}
                      {p.external && <span aria-hidden className="ml-1.5 text-[16px] text-mute">↗</span>}
                    </span>
                    <StatusDot state={p.status} label={p.statusLabel} className="text-mute" />
                  </a>
                </li>
              ))}
            </ul>
            <ul className="space-y-1">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} onClick={onClose} className="block py-1.5 text-[34px] font-medium leading-tight tracking-[-0.03em]">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={routes.products} onClick={onClose} className="block py-1.5 text-[34px] font-medium leading-tight tracking-[-0.03em]">
                  All products
                </Link>
              </li>
            </ul>
          </div>

          <div className="frame border-t border-rule py-4">
            <Link href={routes.contact} onClick={onClose} className={buttonClass("primary", "w-full")}>
              Talk to us
              <ButtonArrow />
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
