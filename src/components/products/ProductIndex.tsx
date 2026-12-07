"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import StatusDot from "@/components/ui/StatusDot";

// The product index: one row per product (No. · Product · What it does ·
// Status · →), the whole row a link to the product's page. With a fine
// pointer and motion allowed, hovering a row shows a preview card that
// follows the cursor. Otherwise (touch, reduced motion, no JS) each row has
// a "Preview" disclosure that opens the same preview inline. Which of the
// two applies is CSS (.pi-toggle in globals.css) plus the same media query
// here, so the server HTML is right before hydration.

export interface IndexRow {
  key: string;
  no: string;
  name: string;
  what: string;
  status: "live" | "dev";
  statusLabel: string;
  href: string;
  preview: ReactNode;
}

const FOLLOW_QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
const OFFSET = 24;
const LERP = 0.18;

export default function ProductIndex({ rows }: { rows: IndexRow[] }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  const follower = useRef<HTMLDivElement>(null);
  const target = useRef({ x: 0, y: 0 });
  const pos = useRef({ x: 0, y: 0 });
  const canFollow = useRef(false);

  useEffect(() => {
    const mq = window.matchMedia(FOLLOW_QUERY);
    const set = () => {
      canFollow.current = mq.matches;
      if (!mq.matches) setHovered(null);
    };
    set();
    mq.addEventListener("change", set);
    return () => mq.removeEventListener("change", set);
  }, []);

  // Hide on scroll: the card would otherwise sit over content the cursor left.
  useEffect(() => {
    if (hovered === null) return;
    const hide = () => setHovered(null);
    window.addEventListener("scroll", hide, { passive: true });
    return () => window.removeEventListener("scroll", hide);
  }, [hovered]);

  // Ease the card toward the cursor while it's shown.
  useEffect(() => {
    if (hovered === null) return;
    let raf = 0;
    const tick = () => {
      pos.current.x += (target.current.x - pos.current.x) * LERP;
      pos.current.y += (target.current.y - pos.current.y) * LERP;
      const el = follower.current;
      if (el) {
        el.style.transform = `translate3d(${pos.current.x + OFFSET}px, ${pos.current.y + OFFSET}px, 0)`;
        el.style.opacity = "1"; // starts hidden so it never shows at 0,0
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [hovered]);

  const onMove = (e: React.PointerEvent, i: number) => {
    if (!canFollow.current || e.pointerType !== "mouse") return;
    target.current = { x: e.clientX, y: e.clientY };
    if (hovered !== i) {
      if (hovered === null) pos.current = { ...target.current };
      setHovered(i);
    }
  };

  return (
    <div className="relative">
      <div className="hidden border-b border-rule-strong pb-3 lg:grid lg:grid-cols-12 lg:gap-6">
        {["No.", "Product", "What it does", "Status"].map((h, i) => (
          <span key={h} className={`t-eyebrow text-mute ${["lg:col-span-1", "lg:col-span-3", "lg:col-span-5", "lg:col-span-2"][i]}`}>
            {h}
          </span>
        ))}
      </div>
      <ul onPointerLeave={() => setHovered(null)}>
        {rows.map((r, i) => {
          const panelId = `pi-panel-${r.key}`;
          const expanded = !!open[r.key];
          return (
            <li
              key={r.key}
              id={r.key}
              onPointerMove={(e) => onMove(e, i)}
              className="group relative scroll-mt-[calc(var(--nav-h)+24px)] border-b border-rule"
            >
              <div className="grid grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-3 py-8 transition-colors duration-300 lg:grid-cols-12 lg:gap-6 lg:py-10 lg:group-hover:bg-paper-2/50">
                <span className="font-mono text-[11.5px] text-mute lg:col-span-1">{r.no}</span>
                <h2 className="t-display-md text-ink lg:col-span-3">
                  <Link href={r.href} className="after:absolute after:inset-0 after:content-['']">
                    {r.name}
                  </Link>
                </h2>
                <p className="col-span-2 max-w-[48ch] text-[16px] leading-[1.55] text-graphite lg:col-span-5 md:text-[17px]">{r.what}</p>
                <div className="col-span-2 flex items-center justify-between gap-4 lg:col-span-3">
                  <StatusDot state={r.status} label={r.statusLabel} className="text-ink" />
                  <span className="flex items-center gap-4">
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      onClick={() => setOpen((o) => ({ ...o, [r.key]: !o[r.key] }))}
                      className="pi-toggle relative z-10 rounded-full border border-rule-strong px-3.5 py-1.5 text-[13px] text-ink"
                    >
                      {expanded ? "Hide preview" : "Preview"}
                    </button>
                    <span aria-hidden className="btn-arrow text-[20px] text-ink transition-transform duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </div>
              <div id={panelId} hidden={!expanded} className="pi-panel max-w-[320px] pb-8">
                {r.preview}
              </div>
            </li>
          );
        })}
      </ul>

      {hovered !== null && (
        <div
          ref={follower}
          data-preview-follower
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-40 w-[280px] opacity-0 rounded-[14px] bg-white p-3 shadow-[0_30px_60px_-24px_rgba(14,20,36,0.35)] ring-1 ring-rule"
        >
          {rows[hovered].preview}
        </div>
      )}
    </div>
  );
}
