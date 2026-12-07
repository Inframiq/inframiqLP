"use client";

import { useEffect, useRef, useState } from "react";
import {
  checkpointStatus,
  mailJourneys,
  type CheckpointStatus,
} from "@/lib/mailShieldJourneys";

// Mail Shield, illustrated: pick a sample email and watch it travel the five
// checks, stopping where the real design would stop it. Data and status
// logic come from mailShieldJourneys.ts. ARIA tablist; plays the first email
// once when scrolled into view.

const STEP_MS = 350;

const MARK: Record<
  CheckpointStatus,
  { glyph: string; cls: string; label: string }
> = {
  pass: { glyph: "✓", cls: "bg-navy text-white", label: "passed" },
  fail: { glyph: "✕", cls: "bg-[#c4352b] text-white", label: "failed" },
  flag: { glyph: "!", cls: "bg-[#c98a16] text-white", label: "flagged" },
  pending: {
    glyph: "",
    cls: "border border-rule-strong bg-white",
    label: "not evaluated",
  },
};

const VERDICT_CLS: Record<string, string> = {
  Clean: "text-navy",
  Phishing: "text-[#c4352b]",
  Spoofing: "text-[#a8700c]",
  Suspicious: "text-[#a8700c]",
};

export default function PipelineDemo() {
  const [active, setActive] = useState(0);
  // How many stages have been reached in the current run (0..stoppedAt+1).
  const [reached, setReached] = useState(0);
  const [runId, setRunId] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const journey = mailJourneys[active];
  const done = reached > journey.stoppedAt;

  // Step the marker down the stages for the current run.
  useEffect(() => {
    if (runId === 0) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const end = mailJourneys[active].stoppedAt + 1;
    if (still) {
      const t = window.setTimeout(() => setReached(end), 0);
      return () => window.clearTimeout(t);
    }
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setReached(n);
      if (n >= end) window.clearInterval(id);
    }, STEP_MS);
    return () => window.clearInterval(id);
  }, [runId, active]);

  // Auto-play the first email once, when the block scrolls into view.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setRunId((r) => (r === 0 ? 1 : r));
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const select = (i: number) => {
    setActive(i);
    setReached(0);
    setRunId((r) => r + 1);
  };

  const onKey = (e: React.KeyboardEvent, i: number) => {
    const n = mailJourneys.length;
    const to =
      e.key === "ArrowDown" || e.key === "ArrowRight"
        ? (i + 1) % n
        : e.key === "ArrowUp" || e.key === "ArrowLeft"
          ? (i - 1 + n) % n
          : e.key === "Home"
            ? 0
            : e.key === "End"
              ? n - 1
              : -1;
    if (to < 0) return;
    e.preventDefault();
    tabs.current[to]?.focus();
    select(to);
  };

  return (
    <div
      ref={root}
      className="overflow-hidden rounded-[14px] bg-white ring-1 ring-rule"
    >
      <div className="grid md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
        <div
          role="tablist"
          aria-label="Sample emails"
          className="flex overflow-x-auto border-b border-rule [scrollbar-width:none] md:block md:overflow-visible md:border-b-0 md:border-r"
        >
          {mailJourneys.map((j, i) => {
            const on = i === active;
            return (
              <button
                key={j.id}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                role="tab"
                id={`ms-tab-${j.id}`}
                aria-selected={on}
                aria-controls="ms-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => select(i)}
                onKeyDown={(e) => onKey(e, i)}
                className={`relative block w-[220px] shrink-0 border-r border-rule px-4 py-3 text-left transition-colors last:border-r-0 md:w-full md:border-b md:border-r-0 md:last:border-b-0 ${on ? "bg-paper" : "hover:bg-paper/60"}`}
              >
                {on && (
                  <span
                    aria-hidden
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-cobalt md:inset-x-auto md:inset-y-0 md:left-0 md:h-auto md:w-[2px]"
                  />
                )}
                <span className="block truncate font-mono text-[11px] text-mute">
                  {j.from}
                </span>
                <span
                  className={`mt-0.5 block truncate text-[14px] ${on ? "text-ink" : "text-graphite"}`}
                >
                  {j.subject}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id="ms-panel"
          role="tabpanel"
          aria-labelledby={`ms-tab-${journey.id}`}
          className="p-5 md:p-6"
        >
          <ol className="relative">
            <span
              aria-hidden
              className="absolute bottom-3 left-[9px] top-3 w-px bg-rule"
            />
            {journey.checkpoints.map((cp, i) => {
              const shown = i < reached;
              const status: CheckpointStatus = shown
                ? checkpointStatus(journey, i)
                : "pending";
              const m = MARK[status];
              const current = !done && i === reached;
              return (
                <li
                  key={cp.key}
                  className="relative flex gap-3 pb-3.5 last:pb-0"
                >
                  <span
                    aria-hidden
                    className={`relative z-10 mt-[1px] grid h-[19px] w-[19px] shrink-0 place-items-center rounded-full text-[10px] font-semibold transition-colors duration-300 ${m.cls} ${current ? "ring-4 ring-cobalt/15" : ""}`}
                  >
                    {m.glyph}
                  </span>
                  <span className="min-w-0">
                    <span
                      className={`block text-[14px] font-medium ${shown ? "text-ink" : "text-mute"}`}
                    >
                      {cp.label}
                      <span className="sr-only">
                        : {shown ? m.label : done ? "not evaluated" : "waiting"}
                      </span>
                    </span>
                    {shown && (
                      <span className="ms-detail block text-[13px] leading-[1.5] text-graphite">
                        {cp.detail}
                      </span>
                    )}
                  </span>
                </li>
              );
            })}
          </ol>
          <div className="mt-5 border-t border-rule pt-4" aria-live="polite">
            {done ? (
              <p className="text-[14px] leading-[1.5]">
                <span
                  className={`font-mono text-[11px] uppercase tracking-[0.09em] ${VERDICT_CLS[journey.verdict]}`}
                >
                  {journey.verdict}
                </span>
                <span className="mt-1 block text-graphite">
                  {journey.verdictDetail}
                </span>
              </p>
            ) : (
              <p className="font-mono text-[11px] uppercase tracking-[0.09em] text-mute">
                {runId === 0 ? "Pick an email" : "Checking…"}
              </p>
            )}
          </div>
        </div>
      </div>
      <p className="t-eyebrow border-t border-rule px-5 py-3 text-mute">
        Illustrative — sample emails showing how Mail Shield is designed to
        check each message.
      </p>
    </div>
  );
}
