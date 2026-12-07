"use client";

import { useId, useMemo, useState } from "react";
import {
  SEATS_DEFAULT,
  SEATS_MAX,
  SEATS_MIN,
  computeScenario,
  formatCurrency,
} from "@/lib/simulynPricing";

// Simulyn, illustrated: drag seats and watch the revenue curve, margin and
// payback respond. All numbers come from simulynPricing.ts - a hypothetical
// cost structure, labelled as such. "mini" is the homepage card; "full" is
// the Simulyn page's hero instrument (bigger chart, axis labels, profit).

const SIZES = {
  mini: { W: 320, H: 180, pad: { l: 8, r: 8, t: 14, b: 22 } },
  full: { W: 640, H: 300, pad: { l: 12, r: 12, t: 18, b: 30 } },
} as const;

const REV_MAX = computeScenario(SEATS_MAX).revenue;

export default function SimulynSimulator({ variant = "mini" }: { variant?: "mini" | "full" }) {
  const [seats, setSeats] = useState(SEATS_DEFAULT);
  const id = useId();
  const sc = computeScenario(seats);
  const full = variant === "full";
  const { W, H, pad } = SIZES[variant];

  const x = (s: number) => pad.l + ((s - SEATS_MIN) / (SEATS_MAX - SEATS_MIN)) * (W - pad.l - pad.r);
  const y = (r: number) => H - pad.b - (r / REV_MAX) * (H - pad.t - pad.b);

  const curve = useMemo(() => {
    const px = (s: number) => pad.l + ((s - SEATS_MIN) / (SEATS_MAX - SEATS_MIN)) * (W - pad.l - pad.r);
    const py = (r: number) => H - pad.b - (r / REV_MAX) * (H - pad.t - pad.b);
    const pts: string[] = [];
    for (let s = SEATS_MIN; s <= SEATS_MAX; s += 10) pts.push(`${px(s).toFixed(1)} ${py(computeScenario(s).revenue).toFixed(1)}`);
    return `M${pts.join(" L")}`;
  }, [W, H, pad]);
  const r0 = computeScenario(SEATS_MIN).revenue;
  const cx = x(seats);
  const cy = y(sc.revenue);
  const payback = Number.isFinite(sc.breakEvenMonths) ? `${sc.breakEvenMonths} mo` : "—";
  const fs = full ? 11 : 9.5;

  const readouts: [string, string][] = [
    ["Revenue / mo", formatCurrency(sc.revenue)],
    ...(full ? ([["Monthly profit", formatCurrency(sc.monthlyProfit)]] as [string, string][]) : []),
    ["Margin", `${Math.round(sc.marginPct)}%`],
    ["Payback", payback],
  ];

  return (
    <div className="overflow-hidden rounded-[14px] bg-white ring-1 ring-rule">
      <div className={full ? "grid gap-6 p-5 md:p-8" : "grid gap-5 p-5 md:p-6 md:max-lg:grid-cols-2 md:max-lg:gap-x-8"}>
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor={id} className="text-[14px] font-medium text-ink">
              Seats
            </label>
            <output htmlFor={id} className={`font-mono tabular-nums text-ink ${full ? "text-[15px]" : "text-[13px]"}`}>
              {seats}
            </output>
          </div>
          <input
            id={id}
            type="range"
            min={SEATS_MIN}
            max={SEATS_MAX}
            step={5}
            value={seats}
            onChange={(e) => setSeats(Number(e.target.value))}
            aria-valuetext={`${seats} seats: ${formatCurrency(sc.revenue)} monthly revenue, ${Math.round(sc.marginPct)}% margin`}
            className="sim-range mt-3 w-full"
            style={{ "--p": `${((seats - SEATS_MIN) / (SEATS_MAX - SEATS_MIN)) * 100}%` } as React.CSSProperties}
          />
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className={`block h-auto w-full ${full ? "" : "md:max-lg:col-start-2 md:max-lg:row-span-2 md:max-lg:row-start-1 md:max-lg:self-center"}`}
          role="img"
          aria-label="Monthly revenue by seats: an S-curve against a straight reference line"
        >
          {[0.25, 0.5, 0.75].map((f) => (
            <g key={f}>
              <line x1={pad.l} x2={W - pad.r} y1={y(REV_MAX * f)} y2={y(REV_MAX * f)} stroke="var(--rule)" />
              {full && (
                <text x={pad.l} y={y(REV_MAX * f) - 5} fontSize={fs} fill="var(--mute)" fontFamily="var(--font-geist-mono)">
                  {formatCurrency(REV_MAX * f)}
                </text>
              )}
            </g>
          ))}
          <line x1={pad.l} x2={W - pad.r} y1={H - pad.b} y2={H - pad.b} stroke="var(--rule-strong)" />
          <line x1={x(SEATS_MIN)} y1={y(r0)} x2={x(SEATS_MAX)} y2={y(REV_MAX)} stroke="var(--mute)" strokeDasharray="3 4" strokeWidth={1} />
          <path d={`${curve} L${x(SEATS_MAX)} ${H - pad.b} L${x(SEATS_MIN)} ${H - pad.b} Z`} fill="var(--cobalt)" opacity={0.06} />
          <path d={curve} fill="none" stroke="var(--navy)" strokeWidth={full ? 2 : 1.6} />
          <line x1={cx} x2={cx} y1={pad.t - 4} y2={H - pad.b} stroke="var(--cobalt)" strokeWidth={1} />
          <circle cx={cx} cy={cy} r={full ? 6 : 4.5} fill="white" stroke="var(--cobalt)" strokeWidth={2} />
          <text x={pad.l} y={H - (full ? 9 : 6)} fontSize={fs} fill="var(--mute)" fontFamily="var(--font-geist-mono)">
            {SEATS_MIN}
          </text>
          <text x={W - pad.r} y={H - (full ? 9 : 6)} fontSize={fs} fill="var(--mute)" fontFamily="var(--font-geist-mono)" textAnchor="end">
            {SEATS_MAX} seats
          </text>
        </svg>

        <dl className={`grid gap-3 border-t border-rule pt-4 ${full ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3"}`} aria-live="polite">
          {readouts.map(([k, v]) => (
            <div key={k}>
              <dt className="t-eyebrow text-mute">{k}</dt>
              <dd className={`mt-1 font-medium tabular-nums tracking-[-0.02em] text-ink ${full ? "text-[22px]" : "text-[18px]"}`}>{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="t-note border-t border-rule px-5 py-3 text-mute">
        {full ? "Illustrative model with a hypothetical cost structure." : "Illustrative model with a hypothetical cost structure. Simulyn is in development."}
      </p>
    </div>
  );
}
