"use client";

import { ZONES, isNight, nowFraction, utcOffsetHours, zoneClock } from "@/lib/time/zones";
import { useNow } from "@/lib/useNow";

// Live coverage: three customer time zones on one UTC axis, each bar shaded
// by that city's local night and day, with the Inframiq desk running the
// full 24 hours beneath them and a "now" line crossing everything. Renders
// no time on the server (clocks read --:--); bars slide into their real
// offsets after mount.

const HOURS = Array.from({ length: 72 }, (_, i) => i - 24); // local hours -24..47

function Bar({ offset, f, hero }: { offset: number | null; f: number | null; hero: boolean }) {
  // The strip holds three local days (so any offset from -14h to +14h stays
  // covered); local 00:00 sits at UTC (0 - offset). One hour = 1/72 strip.
  const shift = offset === null ? 0 : (-offset * 100) / 72;
  return (
    <div className={`relative overflow-hidden rounded-[3px] ${hero ? "h-10" : "h-7"}`}>
      <div
        className="cov-strip absolute inset-y-0 -left-full flex w-[300%]"
        style={{ transform: `translateX(${shift}%)` }}
      >
        {HOURS.map((L) => {
          const h = ((L % 24) + 24) % 24;
          return (
            <span
              key={L}
              className={`h-full flex-1 border-r border-[#0b1220]/60 ${isNight(h) ? "bg-white/[0.06]" : "bg-white/[0.15]"}`}
            />
          );
        })}
      </div>
      <NowTick f={f} />
    </div>
  );
}

/** Per-bar now marker, for the stacked mobile layout. */
function NowTick({ f }: { f: number | null }) {
  if (f === null) return null;
  return <span className="cov-now absolute inset-y-0 w-px bg-cobalt md:hidden" style={{ left: `${f * 100}%` }} />;
}

type Size = "default" | "hero";

// Hero: larger clocks and bars (the /operations opener). The label column is
// a fixed width so the now line can be positioned over the bar column.
const LAYOUT: Record<Size, { grid: string; nowLeft: string }> = {
  default: { grid: "md:grid-cols-[minmax(180px,240px)_1fr]", nowLeft: "left-[280px]" },
  hero: { grid: "md:grid-cols-[260px_1fr] lg:grid-cols-[320px_1fr]", nowLeft: "md:left-[300px] lg:left-[360px]" },
};

export default function CoverageBand({ size = "default" }: { size?: Size }) {
  const hero = size === "hero";
  const layout = LAYOUT[size];
  const now = useNow(1000);
  const zones = ZONES.map((z) => ({
    ...z,
    clock: now ? zoneClock(now, z.tz) : null,
    offset: now ? utcOffsetHours(now, z.tz) : null,
  }));
  const f = now ? nowFraction(now) : null;

  return (
    <div className="relative">
      <p className="sr-only" aria-live="off">
        {now
          ? `Local time now: ${zones.map((z) => `${z.city} ${z.clock!.label}`).join(", ")}. The Inframiq desk is staffed 24 hours a day.`
          : "The Inframiq desk is staffed 24 hours a day, across New York, London and Singapore time."}
      </p>

      <div aria-hidden className={`grid grid-cols-1 gap-y-6 md:gap-x-10 md:gap-y-0 ${layout.grid}`}>
        {/* Axis */}
        <div className="hidden items-end pb-3 md:flex">
          <span className="t-eyebrow text-white/40">Your customers, right now</span>
        </div>
        <div className="relative hidden h-8 md:block">
          {Array.from({ length: 9 }, (_, i) => i * 3).map((h) => (
            <span key={h} className="absolute bottom-3 -translate-x-1/2 font-mono text-[10.5px] text-white/40" style={{ left: `${(h / 24) * 100}%` }}>
              {h === 24 ? "" : String(h).padStart(2, "0")}
            </span>
          ))}
          <span className="absolute bottom-3 right-0 translate-x-[calc(100%+10px)] font-mono text-[10.5px] text-white/40">UTC</span>
          <span className="absolute inset-x-0 bottom-0 h-px bg-white/15" />
        </div>

        {zones.map((z) => (
          <Row key={z.tz} hero={hero} label={z.city} value={z.clock?.label ?? "--:--"} sub={z.clock ? (isNight(z.clock.h) ? "Night" : "Day") : "Local time"}>
            <Bar offset={z.offset} f={f} hero={hero} />
          </Row>
        ))}

        <Row hero={hero} label="Inframiq desk" value="24/7" sub="Around the clock" accent>
          <div className={`relative rounded-[3px] bg-cobalt/70 ${hero ? "h-10" : "h-7"}`}>
            <span className="absolute inset-y-0 left-3 flex items-center font-mono text-[10.5px] tracking-[0.09em] text-white/90">ALWAYS ON</span>
            <NowTick f={f} />
          </div>
          <div className="relative mt-2 h-4 md:hidden">
            {[0, 6, 12, 18].map((h) => (
              <span key={h} className="absolute font-mono text-[10px] text-white/40" style={{ left: `${(h / 24) * 100}%` }}>
                {String(h).padStart(2, "0")}
              </span>
            ))}
            <span className="absolute right-0 font-mono text-[10px] text-white/40">UTC</span>
          </div>
        </Row>
      </div>

      {/* The now line, across the bar column. */}
      {f !== null && (
        <div aria-hidden className={`pointer-events-none absolute inset-y-0 right-0 hidden md:block ${layout.nowLeft}`}>
          <div className="cov-now absolute bottom-0 top-2" style={{ left: `${f * 100}%` }}>
            <span className="absolute -left-[4px] -top-[4px] h-2 w-2 rounded-full bg-cobalt shadow-[0_0_0_4px_rgba(52,97,240,0.25)]" />
            <span className="absolute bottom-0 left-0 top-0 w-px bg-cobalt" />
          </div>
        </div>
      )}
    </div>
  );
}

function Row({ label, value, sub, accent = false, hero = false, children }: { label: string; value: string; sub: string; accent?: boolean; hero?: boolean; children: React.ReactNode }) {
  return (
    <>
      <div className={`flex items-baseline justify-between gap-4 md:block md:border-t md:py-5 ${accent ? "md:border-white/25" : "md:border-white/10"}`}>
        <span className={`block text-[15px] ${accent ? "text-white" : "text-white/70"}`}>{label}</span>
        <span className={`flex items-baseline gap-3 md:mt-1 ${hero ? "md:flex-col md:gap-1" : ""}`}>
          <span className={`font-light tabular-nums tracking-[-0.03em] text-white ${hero ? "text-[clamp(44px,5.4vw,84px)] leading-none" : "text-[32px] md:text-[40px]"}`}>{value}</span>
          <span className="t-eyebrow text-white/40">{sub}</span>
        </span>
      </div>
      <div className={`md:flex md:items-center md:border-t md:py-5 ${accent ? "md:border-white/25" : "md:border-white/10"}`}>
        <div className="w-full">{children}</div>
      </div>
    </>
  );
}
