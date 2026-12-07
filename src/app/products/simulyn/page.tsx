import type { ReactNode } from "react";
import SiteFooter from "@/components/footer/SiteFooter";
import SimulynSimulator from "@/components/demos/SimulynSimulator";
import DevHero from "@/components/products/DevHero";
import NotifyBand from "@/components/products/NotifyBand";
import PainPoints from "@/components/products/PainPoints";
import Eyebrow from "@/components/ui/Eyebrow";
import Section from "@/components/ui/Section";
import { pageMetadata } from "@/lib/pageMetadata";
import { productFeatures } from "@/lib/productFaq";
import { computeScenario, formatCurrency, type PricingScenario } from "@/lib/simulynPricing";

export const metadata = pageMetadata(
  "Simulyn",
  "Simulyn, in development at Inframiq: a pricing simulator. Know your numbers before you set your price.",
  "/products/simulyn",
);

// Simulyn, "the instrument": the simulator is the hero. Then three
// capabilities, each with a small figure computed from the same illustrative
// model (simulynPricing.ts), the pain points, and "Get notified".

const A = computeScenario(100);
const B = computeScenario(300);
const payback = (s: PricingScenario) => (Number.isFinite(s.breakEvenMonths) ? `${s.breakEvenMonths} mo` : "—");
const rows = (s: PricingScenario): [string, string][] => [
  ["Revenue / mo", formatCurrency(s.revenue)],
  ["Margin", `${Math.round(s.marginPct)}%`],
  ["Payback", payback(s)],
];

function Figure({ children }: { children: ReactNode }) {
  return (
    <figure>
      <div className="rounded-[16px] bg-paper p-6 ring-1 ring-rule sm:p-8">{children}</div>
      <figcaption className="t-eyebrow mt-3 text-mute">Illustrative</figcaption>
    </figure>
  );
}

function Readouts({ title, s }: { title: string; s: PricingScenario }) {
  return (
    <div>
      <p className="t-eyebrow text-mute">{title}</p>
      <dl className="mt-3 divide-y divide-rule border-y border-rule">
        {rows(s).map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-4 py-2.5">
            <dt className="text-[14px] text-graphite">{k}</dt>
            <dd className="font-mono text-[14px] tabular-nums text-ink">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const CAPABILITIES: { feature: string; body: string; figure: ReactNode }[] = [
  {
    feature: productFeatures.simulyn[2],
    body: "Model plans, seats and discounts, and put two scenarios next to each other, so sales and finance are looking at the same model.",
    figure: (
      <Figure>
        <div className="grid gap-6 sm:grid-cols-2">
          <Readouts title="Scenario A · 100 seats" s={A} />
          <Readouts title="Scenario B · 300 seats" s={B} />
        </div>
      </Figure>
    ),
  },
  {
    feature: productFeatures.simulyn[3],
    body: "Every scenario can be shared and exported, so stakeholders can see exactly how the numbers were built.",
    figure: (
      <Figure>
        <div className="mx-auto max-w-[360px] rounded-[10px] bg-white p-6 shadow-[0_24px_48px_-28px_rgba(14,20,36,0.35)] ring-1 ring-rule">
          <p className="text-[15px] font-medium text-ink">Pricing scenario · 100 seats</p>
          <p className="mt-1 font-mono text-[11px] text-mute">Shared report</p>
          <div className="mt-5">
            <Readouts title="Summary" s={A} />
          </div>
          <div className="mt-5 space-y-2" aria-hidden>
            {[0.9, 0.7, 0.8].map((w) => (
              <span key={w} className="block h-1.5 rounded-full bg-rule" style={{ width: `${w * 100}%` }} />
            ))}
          </div>
        </div>
      </Figure>
    ),
  },
  {
    feature: productFeatures.simulyn[4],
    body: "Break-even and margin analysis are built in, whichever way you charge.",
    figure: (
      <Figure>
        <ul className="flex flex-wrap gap-3">
          {["Subscription", "Seat-based", "Usage"].map((m) => (
            <li key={m} className="rounded-full border border-rule-strong px-5 py-2.5 text-[clamp(17px,1.6vw,22px)] font-medium tracking-[-0.02em] text-ink">
              {m}
            </li>
          ))}
        </ul>
      </Figure>
    ),
  },
];

export default function SimulynPage() {
  return (
    <main id="main" className="min-h-screen bg-paper">
      <DevHero
        product="simulyn"
        name="Simulyn"
        lede="A pricing simulation tool for founders, finance teams and sales leaders: model plans, seats and discounts, and see the outcome before you commit."
        aside={<SimulynSimulator variant="full" />}
      />

      <Section tone="white" aria-labelledby="sim-cap">
        <div className="frame py-[clamp(88px,10vw,152px)]">
          <div className="flex flex-col gap-5 border-b border-rule pb-8 md:flex-row md:items-end md:justify-between">
            <Eyebrow>What it does</Eyebrow>
            <h2 id="sim-cap" className="max-w-[34ch] text-[17px] leading-[1.5] text-graphite md:text-right">
              {productFeatures.simulyn[0]}, with {productFeatures.simulyn[1].toLowerCase()}.
            </h2>
          </div>
          <ol>
            {CAPABILITIES.map((c, i) => (
              <li key={c.feature} className="grid items-center gap-10 border-b border-rule py-14 md:py-20 lg:grid-cols-12 lg:gap-6">
                <div className={`lg:col-span-5 ${i % 2 ? "lg:order-last lg:col-start-8" : ""}`}>
                  <span className="font-mono text-[11.5px] text-mute">{`0${i + 1}`}</span>
                  <h3 className="t-display-md mt-4 text-ink">{c.feature}</h3>
                  <p className="mt-4 max-w-[44ch] text-[16px] leading-[1.6] text-graphite md:text-[17px]">{c.body}</p>
                </div>
                <div className={`min-w-0 lg:col-span-6 ${i % 2 ? "lg:col-start-1 lg:row-start-1" : "lg:col-start-7"}`}>{c.figure}</div>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <PainPoints product="simulyn" />
      <NotifyBand product="Simulyn" />
      <SiteFooter />
    </main>
  );
}
