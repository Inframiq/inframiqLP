import Image from "next/image";
import { checkpointStatus, mailJourneys } from "@/lib/mailShieldJourneys";
import { SEATS_MAX, SEATS_MIN, computeScenario } from "@/lib/simulynPricing";

// The small preview shown for a row of the product index: KripaX's real
// example card, and coded thumbnails of the two illustrative demos.

const GLYPH = { pass: "✓", fail: "✕", flag: "!", pending: "" } as const;

function MailShieldThumb() {
  const j = mailJourneys.find((m) => m.id === "fakebank") ?? mailJourneys[0];
  return (
    <div className="rounded-[10px] bg-white p-4 ring-1 ring-rule">
      <p className="truncate font-mono text-[10.5px] text-mute">{j.from}</p>
      <p className="truncate text-[13px] text-ink">{j.subject}</p>
      <ul className="mt-3 space-y-1.5">
        {j.checkpoints.map((c, i) => {
          const s = checkpointStatus(j, i);
          return (
            <li key={c.key} className="flex items-center gap-2 text-[12px]">
              <span
                className={`grid h-3.5 w-3.5 place-items-center rounded-full text-[8px] font-semibold ${
                  s === "fail" ? "bg-[#c4352b] text-white" : s === "pending" ? "border border-rule-strong" : "bg-navy text-white"
                }`}
              >
                {GLYPH[s]}
              </span>
              <span className={s === "pending" ? "text-mute" : "text-ink"}>{c.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function SimulynThumb() {
  const W = 200;
  const H = 110;
  const max = computeScenario(SEATS_MAX).revenue;
  const pts: string[] = [];
  for (let s = SEATS_MIN; s <= SEATS_MAX; s += 20) {
    const x = 6 + ((s - SEATS_MIN) / (SEATS_MAX - SEATS_MIN)) * (W - 12);
    const y = H - 10 - (computeScenario(s).revenue / max) * (H - 20);
    pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  return (
    <div className="rounded-[10px] bg-white p-4 ring-1 ring-rule">
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" aria-hidden>
        <line x1={6} x2={W - 6} y1={H - 10} y2={H - 10} stroke="var(--rule-strong)" />
        <line x1={6} y1={H - 14} x2={W - 6} y2={10} stroke="var(--mute)" strokeDasharray="3 4" />
        <path d={`M${pts.join(" L")}`} fill="none" stroke="var(--navy)" strokeWidth={1.8} />
      </svg>
      <p className="mt-2 text-[12px] text-graphite">Revenue by seats, against a straight line</p>
    </div>
  );
}

export default function ProductPreview({ product }: { product: "kripax" | "mail-shield" | "simulyn" }) {
  return (
    <figure className="w-full">
      {product === "kripax" ? (
        <Image src="/products/kripax/review.webp" alt="" width={1088} height={1231} sizes="280px" className="h-auto w-full rounded-[8px]" />
      ) : product === "mail-shield" ? (
        <MailShieldThumb />
      ) : (
        <SimulynThumb />
      )}
      <figcaption className="t-eyebrow mt-2 text-mute">{product === "kripax" ? "Example" : "Illustrative"}</figcaption>
    </figure>
  );
}
