import SiteFooter from "@/components/footer/SiteFooter";
import PipelineDemo from "@/components/demos/PipelineDemo";
import DevHero from "@/components/products/DevHero";
import NotifyBand from "@/components/products/NotifyBand";
import PainPoints from "@/components/products/PainPoints";
import Eyebrow from "@/components/ui/Eyebrow";
import Section from "@/components/ui/Section";
import { STAGE_LABELS } from "@/lib/mailShieldJourneys";
import { pageMetadata } from "@/lib/pageMetadata";
import { productFeatures } from "@/lib/productFaq";

export const metadata = pageMetadata(
  "Mail Shield",
  "Mail Shield, in development at Inframiq: scans links, attachments and content the moment an email is opened in Gmail.",
  "/products/mail-shield",
);

// Mail Shield, "the pipeline": the five checks down the right of the hero,
// then the five sample emails running through them (illustrative), the
// features, the pain points, where it works, and "Get notified".

function Pipeline() {
  return (
    <ol aria-label="Mail Shield's checks, in order" className="relative mx-auto max-w-[460px] rounded-[18px] bg-white p-8 ring-1 ring-rule sm:p-10">
      {[...STAGE_LABELS, "Inbox"].map((label, i, all) => {
        const last = i === all.length - 1;
        return (
          <li key={label} className="relative flex items-center gap-5 py-3.5">
            {!last && <span aria-hidden className="absolute left-[9px] top-1/2 h-full border-l-2 border-dotted border-navy/35" />}
            <span
              aria-hidden
              className={`relative z-10 h-[20px] w-[20px] shrink-0 rounded-full ${last ? "bg-navy" : "border-[1.5px] border-navy bg-white"}`}
            />
            <span className="w-5 font-mono text-[11.5px] text-mute">{last ? "→" : `0${i + 1}`}</span>
            <span className={`text-[clamp(17px,1.5vw,21px)] tracking-[-0.015em] ${last ? "font-medium text-ink" : "text-ink"}`}>{label}</span>
          </li>
        );
      })}
      <li className="t-eyebrow mt-4 list-none border-t border-rule pt-4 text-mute">Checked the moment an email is opened</li>
    </ol>
  );
}

export default function MailShieldPage() {
  return (
    <main id="main" className="min-h-screen bg-paper">
      <DevHero
        product="mail-shield"
        name="Mail Shield"
        lede="Mail Shield integrates directly into Gmail and analyzes each email the moment it's opened, without the noise of traditional rule-based filters."
        aside={<Pipeline />}
      />

      <Section id="journeys" tone="white" aria-labelledby="ms-journeys">
        <div className="frame py-[clamp(88px,10vw,152px)]">
          <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div>
              <Eyebrow>Five sample emails</Eyebrow>
              <h2 id="ms-journeys" className="t-display-lg mt-6 max-w-[18ch] text-ink">
                Pick one and watch where it stops.
              </h2>
            </div>
            <p className="t-eyebrow text-mute md:text-right">Illustrative demonstration · sample emails, not real traffic</p>
          </div>
          <PipelineDemo />
        </div>
      </Section>

      <Section tone="paper" aria-labelledby="ms-features">
        <div className="frame grid gap-10 py-[clamp(88px,10vw,152px)] lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-5">
            <Eyebrow>What it does</Eyebrow>
            <h2 id="ms-features" className="t-display-lg mt-6 max-w-[14ch] text-ink">
              Checked on open, not after the click.
            </h2>
          </div>
          <ul className="border-t border-rule-strong/60 lg:col-span-7">
            {productFeatures["mail-shield"].map((f) => (
              <li key={f} className="flex items-baseline gap-4 border-b border-rule-strong/60 py-5">
                <span aria-hidden className="h-[5px] w-[5px] shrink-0 translate-y-[-4px] rounded-full bg-navy" />
                <span className="text-[clamp(18px,1.5vw,22px)] font-medium tracking-[-0.02em] text-ink">{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <PainPoints product="mail-shield" />

      <Section tone="paper" aria-labelledby="ms-works">
        <div className="frame flex flex-col gap-6 border-t border-rule py-16 md:flex-row md:items-baseline md:justify-between md:py-20">
          <h2 id="ms-works" className="t-eyebrow text-mute">
            Works with
          </h2>
          <p className="text-[clamp(24px,3vw,44px)] font-medium tracking-[-0.03em] text-ink">
            Gmail / Google Workspace <span className="text-mute">·</span> Microsoft 365
          </p>
        </div>
      </Section>

      <NotifyBand product="Mail Shield" />
      <SiteFooter />
    </main>
  );
}
