"use client";

import { useState } from "react";
import {
  REVIEW_BASE_SCORE,
  REVIEW_ROLE,
  coveredTerms,
  defaultSelection,
  reviewRewrites,
  reviewScore,
  type ReviewRewrite,
  type ReviewSelection,
} from "@/lib/kripaxReview";

// KripaX's example review, recreated from the hero card on the KripaX
// landing page: switch a rewrite on or off and the ATS score, the "+N with
// your picks" line and the covered job terms follow. Data and maths live in
// kripaxReview.ts. `markers` adds the homepage's numbered markers (1 terms,
// 2 first switch, 3 warning), positioned on the elements themselves so they
// stay put at every width; ProductsChapter's .kx hover rules light them up.

const R = 40;
const C = 2 * Math.PI * R;
const EASE = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

function Marker({ n, className }: { n: 1 | 2 | 3; className: string }) {
  return (
    <span
      aria-hidden
      data-cap={n}
      className={`kx-marker absolute z-10 grid h-[26px] w-[26px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-cobalt font-mono text-[11px] text-white ring-[5px] ring-white/80 ${className}`}
    >
      {n}
    </span>
  );
}

function Highlighted({ text, term }: { text: string; term: string }) {
  const i = text.indexOf(term);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded-[4px] bg-cobalt-soft px-1 text-navy">{term}</mark>
      {text.slice(i + term.length)}
    </>
  );
}

function Rewrite({ r, on, toggle, markSwitch, markWarning }: { r: ReviewRewrite; on: boolean; toggle: () => void; markSwitch?: boolean; markWarning?: boolean }) {
  const adds = r.kind === "adds-term";
  return (
    <li className={`rounded-[12px] border p-4 transition-colors ${EASE} ${on ? "border-rule-strong bg-white" : "border-rule bg-paper"}`}>
      <div className="flex items-center justify-between gap-3">
        <span className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium ${
              adds ? "bg-[rgb(201_138_22/0.12)] text-[#8a5a06]" : "bg-paper-2 text-navy"
            }`}
          >
            <span aria-hidden>{adds ? "⚠" : "✓"}</span>
            {adds ? "Adds a JD term" : "Reworded"}
          </span>
          <span className={`font-mono text-[12px] ${on ? "text-navy" : "text-mute"}`}>+{r.points} pts</span>
        </span>
        <span className="relative">
          <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-label={`Use rewrite: ${r.after}`}
            onClick={toggle}
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${EASE} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cobalt ${
              on ? "bg-navy" : "bg-rule-strong"
            }`}
          >
            <span
              aria-hidden
              className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${EASE} ${on ? "translate-x-5" : ""}`}
            />
          </button>
          {markSwitch && <Marker n={2} className="left-full top-0" />}
        </span>
      </div>
      <p className={`mt-3 text-[15px] leading-[1.5] ${on ? "text-ink" : "text-graphite"}`}>
        <Highlighted text={r.after} term={r.term} />
      </p>
      <p className="mt-2 text-[13px] leading-[1.45] text-mute line-through decoration-mute/60">{r.before}</p>
      {r.warning && (
        <p className="relative mt-3 flex gap-2 rounded-[8px] bg-[rgb(201_138_22/0.10)] px-3 py-2 text-[13px] leading-[1.45] text-[#8a5a06]">
          <span aria-hidden>⚠</span>
          {r.warning}
          {markWarning && <Marker n={3} className="left-0 top-1/2" />}
        </p>
      )}
    </li>
  );
}

export default function ReviewDemo({ markers = false, className = "" }: { markers?: boolean; className?: string }) {
  const [on, setOn] = useState<ReviewSelection>(defaultSelection);
  const score = reviewScore(on);
  const covered = coveredTerms(on);
  const gain = score - REVIEW_BASE_SCORE;

  return (
    <figure className={`overflow-hidden rounded-[18px] bg-white ring-1 ring-rule shadow-[0_40px_80px_-40px_rgba(14,20,36,0.35),0_12px_24px_-16px_rgba(14,20,36,0.18)] ${className}`}>
      <div className="flex h-10 items-center gap-3 border-b border-rule px-4">
        <span aria-hidden className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="h-2.5 w-2.5 rounded-full bg-rule-strong" />
          ))}
        </span>
        <span className="truncate text-[13px] text-graphite">Review · {REVIEW_ROLE}</span>
        <span className="t-eyebrow ml-auto text-mute">Example</span>
      </div>

      <div className="grid gap-5 p-4 sm:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)] sm:gap-6 sm:p-6">
        <div className="flex items-start gap-5 sm:block">
          <div className="shrink-0">
            <div className="relative h-[104px] w-[104px]">
              <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90" aria-hidden>
                <circle cx="50" cy="50" r={R} fill="none" stroke="var(--rule)" strokeWidth="7" />
                <circle
                  cx="50"
                  cy="50"
                  r={R}
                  fill="none"
                  stroke="var(--navy)"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={C}
                  strokeDashoffset={C * (1 - score / 100)}
                  className={`transition-[stroke-dashoffset] ${EASE}`}
                />
              </svg>
              <span className="absolute inset-0 grid place-content-center text-center">
                <span className="text-[30px] font-semibold leading-none tabular-nums tracking-[-0.03em] text-ink">{score}</span>
                <span className="mt-1 font-mono text-[9px] tracking-[0.12em] text-mute">ATS SCORE</span>
              </span>
            </div>
            <p className="mt-3 text-[13px] text-graphite">
              Was <span className="font-medium text-ink">{REVIEW_BASE_SCORE}</span>
            </p>
            <p className="text-[14px] font-medium text-navy">
              {gain > 0 ? `+${gain}` : gain} with your picks
            </p>
            <p className="sr-only" aria-live="polite">
              ATS score {score}
            </p>
          </div>

          <div className="relative min-w-0 sm:mt-5 sm:border-t sm:border-rule sm:pt-4">
            {markers && <Marker n={1} className="-left-3 top-1/2 sm:-left-5" />}
            <p className="t-eyebrow text-mute">Job terms</p>
            <ul className="mt-2 space-y-1.5">
              {reviewRewrites.map((r) => {
                const hit = covered.includes(r.term);
                return (
                  <li key={r.id} className={`flex items-center gap-2 text-[13px] ${hit ? "text-ink" : "text-mute"}`}>
                    <span
                      aria-hidden
                      className={`grid h-4 w-4 shrink-0 place-items-center rounded-full text-[9px] transition-colors ${EASE} ${
                        hit ? "bg-navy text-white" : "border border-rule-strong"
                      }`}
                    >
                      {hit ? "✓" : ""}
                    </span>
                    {r.term}
                    <span className="sr-only">{hit ? "(covered)" : "(missing)"}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <ul className="space-y-3">
          {reviewRewrites.map((r, i) => (
            <Rewrite
              key={r.id}
              r={r}
              on={on[r.id]}
              toggle={() => setOn((s) => ({ ...s, [r.id]: !s[r.id] }))}
              markSwitch={markers && i === 0}
              markWarning={markers}
            />
          ))}
        </ul>
      </div>
      <figcaption className="border-t border-rule px-4 py-3 text-[12.5px] text-mute sm:px-6">
        Try the switches. The score follows your choices, like the real review.
      </figcaption>
    </figure>
  );
}
