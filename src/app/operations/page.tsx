import SiteFooter from "@/components/footer/SiteFooter";
import IqMark from "@/components/brand/IqMark";
import PillarGlyph from "@/components/brand/PillarGlyph";
import CtaLink from "@/components/CtaLink";
import HeadlineVariant from "@/components/HeadlineVariant";
import CoverageBand from "@/components/home/CoverageBand";
import OpsMock from "@/components/operations/OpsMock";
import { buttonClass, ButtonArrow } from "@/components/ui/Button";
import FaqList from "@/components/ui/FaqList";
import Section from "@/components/ui/Section";
import TextLink from "@/components/ui/TextLink";
import { pageMetadata } from "@/lib/pageMetadata";
import { coverageFacts, operationsFaq, operationsServices } from "@/lib/services";

export const metadata = pageMetadata(
  "Operations",
  "Inframiq runs voice, live chat and technical support 24/7 with dedicated, trained agents assigned to your business.",
  "/operations",
);

// /operations, "night shift": the whole page is dark. It opens on the live
// coverage band (clocks render after mount), then the four services, each
// beside a mockup of how the work is routed (no figures), the account facts,
// the FAQ and the services headline/CTA experiments.


export default function OperationsPage() {
  return (
    <main id="main" className="min-h-screen bg-navy-deep text-white">
      <Section tone="night" className="overflow-hidden" aria-label="Operations">
        <div aria-hidden className="night-grid pointer-events-none absolute inset-0" />
        <IqMark
          parts={["stem"]}
          mode="outline"
          strokeWidth={1}
          className="pointer-events-none absolute -right-[4vw] top-[calc(var(--nav-h)+8px)] h-[min(70vw,640px)] w-auto text-white/10"
        />
        <div className="frame relative flex min-h-[100svh] flex-col justify-center gap-16 pb-20 pt-[calc(var(--nav-h)+56px)] md:gap-20 lg:pt-[calc(var(--nav-h)+72px)]">
          <div>
            <PillarGlyph line="operations" mode="outline" className="h-6 w-auto text-white" />
            <HeadlineVariant group="services" as="h1" className="t-display-lg mt-7 max-w-[18ch] text-white" />
            <p className="t-lede mt-6 max-w-[46ch] text-white/65">
              Real people on voice, live chat and technical support: a dedicated team assigned to your business, around the clock.
            </p>
            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
              <CtaLink group="services" className={buttonClass("primary", "w-full sm:w-auto")} icon={<ButtonArrow />} />
              <TextLink href="#services" className="text-white">
                How it works
              </TextLink>
            </div>
          </div>
          <figure>
            <CoverageBand size="hero" />
            <figcaption className="mt-8 border-t border-white/10 pt-5 text-[clamp(19px,1.6vw,24px)] font-medium tracking-[-0.02em] text-white">
              Someone&rsquo;s on. In every timezone.
            </figcaption>
          </figure>
        </div>
      </Section>

      <Section tone="night" id="services" className="scroll-mt-[var(--nav-h)]" aria-labelledby="ops-services">
        <div className="frame py-[clamp(88px,10vw,152px)]">
          <div className="border-b border-white/10 pb-8 md:pb-10">
            <h2 id="ops-services" className="t-display-md max-w-[22ch] text-white">
              Four services, one team on your account.
            </h2>
          </div>
          {operationsServices.map((s) => (
            <article key={s.key} className="grid grid-cols-1 gap-10 border-b border-white/10 py-14 md:py-20 lg:grid-cols-12 lg:gap-6" aria-labelledby={`svc-${s.key}`}>
              <div className="lg:col-span-5 lg:pr-10">
                <h3 id={`svc-${s.key}`} className="t-display-md text-white">
                  {s.name}
                </h3>
                <p className="mt-5 max-w-[44ch] text-[17px] leading-[1.6] text-white/65">
                  {s.body}
                </p>
                <ul className="mt-8 space-y-2">
                  {s.points.map((p) => (
                    <li key={p} className="font-mono text-[11.5px] uppercase leading-[1.5] tracking-[0.06em] text-white/55">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="min-w-0 lg:col-span-7 lg:self-center">
                <div>
                  <OpsMock kind={s.key} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section tone="night" aria-labelledby="ops-facts">
        <div className="frame pb-[clamp(88px,10vw,152px)]">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-6">
            <h2 id="ops-facts" className="t-display-lg text-white lg:col-span-5">
              The account, in four lines.
            </h2>
            <dl className="border-t border-white/10 lg:col-span-7">
              {coverageFacts.map((f) => (
                <div key={f.label} className="grid gap-2 border-b border-white/10 py-6 sm:grid-cols-[140px_1fr] sm:items-baseline sm:gap-6">
                  <dt className="font-mono text-[11.5px] uppercase tracking-[0.08em] text-white/55">{f.label}</dt>
                  <dd className="text-[clamp(22px,2.2vw,32px)] font-medium leading-[1.2] tracking-[-0.025em] text-white">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <FaqList items={operationsFaq} heading="Questions about operations" id="operations-faq" tone="night" />

      <Section tone="night" aria-labelledby="ops-close">
        <div className="frame grid gap-8 pb-[clamp(88px,10vw,152px)] lg:grid-cols-12 lg:items-end lg:gap-6">
          <div className="lg:col-span-8">
            <h2 id="ops-close" className="t-display-lg max-w-[18ch] text-white">
              Need a team behind your support line?
            </h2>
            <p className="t-lede mt-6 max-w-[52ch] text-white/65">
              Tell us about your call and chat volume, and we&rsquo;ll tell you honestly what coverage you need and whether we&rsquo;re the right fit.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <CtaLink group="services" className={buttonClass("primary", "w-full sm:w-auto")} icon={<ButtonArrow />} />
          </div>
        </div>
      </Section>
      <SiteFooter />
    </main>
  );
}
