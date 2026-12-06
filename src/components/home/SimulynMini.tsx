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
// cost structure, labelled as such.

const W = 320;
const H = 180;
const PAD = { l: 8, r: 8, t: 14, b: 22 };

const x = (s: number) =>
  PAD.l + ((s - SEATS_MIN) / (SEATS_MAX - SEATS_MIN)) * (W - PAD.l - PAD.r);
const REV_MAX = computeScenario(SEATS_MAX).revenue;
const y = (r: number) => H - PAD.b - (r / REV_MAX) * (H - PAD.t - PAD.b);

export default function SimulynMini() {
  const [seats, setSeats] = useState(SEATS_DEFAULT);
  const id = useId();
  const sc = computeScenario(seats);

  const curve = useMemo(() => {
    const pts: string[] = [];
    for (let s = SEATS_MIN; s <= SEATS_MAX; s += 10)
      pts.push(
        `${x(s).toFixed(1)} ${y(computeScenario(s).revenue).toFixed(1)}`,
      );
    return `M${pts.join(" L")}`;
  }, []);
  const r0 = computeScenario(SEATS_MIN).revenue;
  const cx = x(seats);
  const cy = y(sc.revenue);
  const payback = Number.isFinite(sc.breakEvenMonths)
    ? `${sc.breakEvenMonths} mo`
    : "—";

  return (
    <div className="overflow-hidden rounded-[14px] bg-white ring-1 ring-rule">
      <div className="grid gap-5 p-5 md:p-6 md:max-lg:grid-cols-2 md:max-lg:gap-x-8">
        <div>
          <div className="flex items-baseline justify-between gap-4">
            <label htmlFor={id} className="text-[14px] font-medium text-ink">
              Seats
            </label>
            <output
              htmlFor={id}
              className="font-mono text-[13px] tabular-nums text-ink"
            >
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
            style={
              {
                "--p": `${((seats - SEATS_MIN) / (SEATS_MAX - SEATS_MIN)) * 100}%`,
              } as React.CSSProperties
            }
          />
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block h-auto w-full md:max-lg:col-start-2 md:max-lg:row-span-2 md:max-lg:row-start-1 md:max-lg:self-center"
          role="img"
          aria-label="Monthly revenue by seats: an S-curve against a straight reference line"
        >
          {[0.25, 0.5, 0.75].map((f) => (
            <line
              key={f}
              x1={PAD.l}
              x2={W - PAD.r}
              y1={y(REV_MAX * f)}
              y2={y(REV_MAX * f)}
              stroke="var(--rule)"
            />
          ))}
          <line
            x1={PAD.l}
            x2={W - PAD.r}
            y1={H - PAD.b}
            y2={H - PAD.b}
            stroke="var(--rule-strong)"
          />
          <line
            x1={x(SEATS_MIN)}
            y1={y(r0)}
            x2={x(SEATS_MAX)}
            y2={y(REV_MAX)}
            stroke="var(--mute)"
            strokeDasharray="3 4"
            strokeWidth={1}
          />
          <path
            d={`${curve} L${x(SEATS_MAX)} ${H - PAD.b} L${x(SEATS_MIN)} ${H - PAD.b} Z`}
            fill="var(--cobalt)"
            opacity={0.06}
          />
          <path d={curve} fill="none" stroke="var(--navy)" strokeWidth={1.6} />
          <line
            x1={cx}
            x2={cx}
            y1={PAD.t - 4}
            y2={H - PAD.b}
            stroke="var(--cobalt)"
            strokeWidth={1}
          />
          <circle
            cx={cx}
            cy={cy}
            r={4.5}
            fill="white"
            stroke="var(--cobalt)"
            strokeWidth={2}
          />
          <text
            x={PAD.l}
            y={H - 6}
            fontSize={9.5}
            fill="var(--mute)"
            fontFamily="var(--font-geist-mono)"
          >
            {SEATS_MIN}
          </text>
          <text
            x={W - PAD.r}
            y={H - 6}
            fontSize={9.5}
            fill="var(--mute)"
            fontFamily="var(--font-geist-mono)"
            textAnchor="end"
          >
            {SEATS_MAX} seats
          </text>
        </svg>

        <dl
          className="grid grid-cols-3 gap-3 border-t border-rule pt-4"
          aria-live="polite"
        >
          {[
            ["Revenue / mo", formatCurrency(sc.revenue)],
            ["Margin", `${Math.round(sc.marginPct)}%`],
            ["Payback", payback],
          ].map(([k, v]) => (
            <div key={k}>
              <dt className="t-eyebrow text-mute">{k}</dt>
              <dd className="mt-1 text-[18px] font-medium tabular-nums tracking-[-0.02em] text-ink">
                {v}
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="t-eyebrow border-t border-rule px-5 py-3 text-mute">
        Illustrative model — hypothetical cost structure. Simulyn is in
        development.
      </p>
    </div>
  );
}
