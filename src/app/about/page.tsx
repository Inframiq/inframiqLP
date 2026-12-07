import type { CSSProperties } from "react";
import SiteFooter from "@/components/footer/SiteFooter";
import IqMark from "@/components/brand/IqMark";
import Button from "@/components/ui/Button";
import Section from "@/components/ui/Section";
import { aboutHeadline, mission, roleLine, story, timeline, vision } from "@/lib/company";
import { pageMetadata } from "@/lib/pageMetadata";
import { routes } from "@/lib/site";
import { team } from "@/lib/team";
import { values } from "@/lib/values";

const SITE_URL = "https://www.inframiq.com";

export const metadata = pageMetadata(
  "About",
  "Inframiq is an early-stage company building intelligent products and services - security systems, business tools, and everyday software - with the same uncompromising engineering standard across every product.",
  "/about",
);

// ItemList of Person entries - a page-scoped structured-data block (on top
// of the site-wide Organization/employee data in layout.tsx) tying each name
// on the crew ledger to Inframiq.
const teamJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: team.map((member, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Person",
      name: member.name,
      jobTitle: roleLine(member.role),
      worksFor: { "@type": "Organization", name: "Inframiq", url: SITE_URL },
      url: `${SITE_URL}/about`,
    },
  })),
};

// /about, "the magazine": the story as a drop-cap lede under the whole mark,
// vision and mission, the timeline on a hairline, the values as quotations,
// and the crew as a masthead ledger (names, roles, IDs; no photos).

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function AboutPage() {
  return (
    <main id="main" className="min-h-screen bg-paper">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(teamJsonLd) }} />

      <Section tone="paper" className="overflow-hidden" aria-label="About Inframiq">
        <IqMark
          mode="outline"
          strokeWidth={1}
          className="pointer-events-none absolute -right-[14vw] top-[calc(var(--nav-h)+16px)] h-[min(90vw,760px)] w-auto text-navy/15 lg:-right-[6vw]"
        />
        <div className="frame relative pb-[clamp(88px,10vw,152px)] pt-[calc(var(--nav-h)+64px)] lg:pt-[calc(var(--nav-h)+104px)]" data-reveal>
          <p className="t-eyebrow fade-up text-mute">About Inframiq</p>
          <h1 className="t-display-xl fade-up mt-7 max-w-[14ch] text-ink" style={d(60)}>
            {aboutHeadline}
          </h1>
          <p className="dropcap t-lede fade-up mt-12 max-w-[52ch] text-graphite md:mt-16" style={d(140)}>
            {story}
          </p>
        </div>
      </Section>

      <Section tone="white" aria-label="Vision and mission">
        <div className="frame grid gap-14 py-[clamp(88px,10vw,152px)] lg:grid-cols-12 lg:gap-6">
          {[
            ["Vision", vision],
            ["Mission", mission],
          ].map(([tag, text], i) => (
            <div key={tag} className={`border-t border-ink pt-6 lg:col-span-5 ${i === 1 ? "lg:col-start-7" : ""}`} data-reveal>
              <p className="t-eyebrow fade-up text-mute">{tag}</p>
              <p className="fade-up mt-6 text-[clamp(19px,1.6vw,23px)] leading-[1.5] tracking-[-0.01em] text-ink" style={d(80)}>
                {text}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="white" aria-labelledby="timeline-title">
        <div className="frame pb-[clamp(88px,10vw,152px)]">
          <h2 id="timeline-title" className="t-display-lg text-ink">
            Where we are.
          </h2>
          <ol className="relative mt-14 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-6">
            <span aria-hidden className="absolute bottom-2 left-[5px] top-2 w-px bg-rule-strong md:bottom-auto md:left-0 md:right-0 md:top-[5px] md:h-px md:w-auto" />
            {timeline.map((t, i) => {
              const now = i === timeline.length - 1;
              return (
                <li key={t.label} className="relative pl-9 md:pl-0 md:pr-8 md:pt-10" data-reveal>
                  <span
                    aria-hidden
                    className={`absolute left-0 top-1 h-[11px] w-[11px] rounded-full md:top-0 ${now ? "bg-navy" : "border border-navy bg-white"}`}
                  />
                  <p className="t-eyebrow fade-up text-mute">{t.label}</p>
                  <p className="fade-up mt-3 max-w-[36ch] text-[17px] leading-[1.6] text-ink" style={d(80)}>
                    {t.event}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </Section>

      <Section tone="paper-2" aria-labelledby="values-title">
        <div className="frame py-[clamp(88px,10vw,152px)]">
          <h2 id="values-title" className="t-display-lg text-ink">
            How we work.
          </h2>
          <div className="mt-14 grid border-t border-rule-strong md:mt-20 md:grid-cols-2">
            {values.map((v, i) => (
              <blockquote
                key={v.tag}
                className={`border-b border-rule-strong py-10 md:py-14 ${i % 2 === 0 ? "md:border-r md:pr-12" : "md:pl-12"}`}
                data-reveal
              >
                <p className="fade-up font-mono text-[11.5px] uppercase tracking-[0.1em] text-mute">{v.tag}</p>
                <p className="t-display-md fade-up mt-5 text-ink" style={d(60)}>
                  &ldquo;{v.title}.&rdquo;
                </p>
                <p className="fade-up mt-5 max-w-[48ch] text-[16px] leading-[1.65] text-graphite" style={d(120)}>
                  {v.description}
                </p>
              </blockquote>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="paper" aria-labelledby="crew-title">
        <div className="frame py-[clamp(88px,10vw,152px)]">
          <div className="flex flex-col gap-5 border-b border-ink pb-8 md:flex-row md:items-end md:justify-between">
            <h2 id="crew-title" className="t-display-lg text-ink">
              The crew.
            </h2>
            <p className="font-mono text-[11.5px] uppercase tracking-[0.1em] text-mute">Name · Role · ID</p>
          </div>
          <ul className="lg:columns-2 lg:gap-x-16">
            {team.map((m) => (
              <li key={m.employeeId} className="grid break-inside-avoid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-b border-rule py-5">
                <span className="text-[clamp(18px,1.4vw,20px)] font-medium tracking-[-0.015em] text-ink">{m.name}</span>
                <span className="row-span-2 self-center font-mono text-[11.5px] tabular-nums text-mute">{m.employeeId}</span>
                <span className="text-[15px] text-graphite">{roleLine(m.role)}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="paper" aria-labelledby="about-close">
        <div className="frame flex flex-col gap-8 border-t border-rule pb-[clamp(88px,10vw,152px)] pt-[clamp(64px,7vw,104px)] md:flex-row md:items-end md:justify-between" data-reveal>
          <h2 id="about-close" className="t-display-lg fade-up max-w-[16ch] text-ink">
            Want to work with us?
          </h2>
          <div className="fade-up" style={d(100)}>
            <Button href={routes.contact} className="w-full sm:w-auto">
              Talk to us
            </Button>
          </div>
        </div>
      </Section>
      <SiteFooter />
    </main>
  );
}
