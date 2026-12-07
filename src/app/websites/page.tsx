import type { CSSProperties } from "react";
import SiteFooter from "@/components/footer/SiteFooter";
import IqMark from "@/components/brand/IqMark";
import PillarGlyph from "@/components/brand/PillarGlyph";
import WebsitePlate from "@/components/home/WebsitePlate";
import Button from "@/components/ui/Button";
import FaqList from "@/components/ui/FaqList";
import Section from "@/components/ui/Section";
import TextLink from "@/components/ui/TextLink";
import { pageMetadata } from "@/lib/pageMetadata";
import { websiteKinds, websitePoints, websitesFaq } from "@/lib/services";

export const metadata = pageMetadata(
  "Websites",
  "Custom websites for hotels, schools, restaurants and other local businesses, designed and developed by Inframiq. Booking and enquiry forms built in; fast, mobile-first and SEO-ready.",
  "/websites",
);

// /websites, "the specimen book": one editorial spread per kind of business,
// each an illustrative layout (labelled: not client work) beside the points
// that matter to it. Then a drawn contrast between a theme and a custom
// layout, the FAQ and a way to start.

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export default function WebsitesPage() {
  return (
    <main id="main" className="min-h-screen bg-paper">
      <Section tone="paper" className="overflow-hidden" aria-label="Websites">
        <IqMark
          parts={["bowl"]}
          mode="outline"
          strokeWidth={1}
          className="pointer-events-none absolute -right-[10vw] top-[calc(var(--nav-h)+8px)] h-[min(52vw,480px)] w-auto text-navy/20"
        />
        <div className="frame relative pb-20 pt-[calc(var(--nav-h)+64px)] md:pb-28 lg:pt-[calc(var(--nav-h)+96px)]" data-reveal>
          <p className="t-eyebrow fade-up flex items-center gap-3 text-mute">
            <PillarGlyph line="websites" mode="outline" className="h-5 w-auto text-navy" />
            Websites
          </p>
          <h1 className="t-display-lg fade-up mt-7 max-w-[17ch] text-ink" style={d(60)}>
            Websites made for the business, not from a template.
          </h1>
          <p className="t-lede fade-up mt-6 max-w-[46ch] text-graphite" style={d(120)}>
            Custom websites for hotels, schools, restaurants and other local businesses, designed and developed by our team.
          </p>
          <div className="fade-up mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8" style={d(180)}>
            <Button href="/#demo" className="w-full sm:w-auto">
              Talk to us about a site
            </Button>
            <TextLink href="#spreads" className="text-ink">
              See the layouts
            </TextLink>
          </div>
        </div>
      </Section>

      <Section tone="white" id="spreads" className="scroll-mt-[var(--nav-h)]" aria-labelledby="spreads-title">
        <div className="frame py-[clamp(88px,10vw,152px)]">
          <h2 id="spreads-title" className="sr-only">
            The kinds of sites we build
          </h2>
          <div className="space-y-[clamp(96px,11vw,168px)]">
            {websiteKinds.map((k, i) => {
              const flip = i % 2 === 1;
              return (
                <article key={k.kind} className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-6" aria-labelledby={`spread-${k.kind}`}>
                  <div className={`min-w-0 lg:col-span-7 ${flip ? "lg:order-2 lg:pl-6" : "lg:pr-6"}`}>
                    <WebsitePlate kind={k.kind} flip={flip} />
                  </div>
                  <div className={`lg:col-span-5 ${flip ? "lg:order-1 lg:pr-10" : "lg:pl-10"}`} data-reveal>
                    <span className="fade-up font-mono text-[11.5px] text-mute">{`0${i + 1}`}</span>
                    <h3 id={`spread-${k.kind}`} className="t-display-md fade-up mt-3 text-ink" style={d(60)}>
                      {k.name}
                    </h3>
                    <p className="fade-up mt-5 max-w-[40ch] text-[17px] leading-[1.6] text-graphite" style={d(120)}>
                      {k.line}
                    </p>
                    <ul className="fade-up mt-8 border-t border-rule" style={d(180)}>
                      {websitePoints.map((p, j) => (
                        <li
                          key={p}
                          className={`flex items-baseline gap-4 border-b border-rule py-4 text-[16px] ${j === k.point ? "font-medium text-ink" : "text-graphite"}`}
                        >
                          <span aria-hidden className={`h-1.5 w-1.5 shrink-0 translate-y-[-2px] rounded-full ${j === k.point ? "bg-navy" : "bg-rule-strong"}`} />
                          {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="t-eyebrow mt-[clamp(72px,8vw,120px)] border-t border-rule pt-4 text-mute">
            Illustrative layouts — examples of the kinds of sites we build, not client work.
          </p>
        </div>
      </Section>

      <Section tone="paper-2" aria-labelledby="template-title">
        <div className="frame py-[clamp(88px,10vw,152px)]">
          <div className="grid gap-6 lg:grid-cols-12" data-reveal>
            <h2 id="template-title" className="t-display-lg fade-up text-ink lg:col-span-6">
              Not from a template.
            </h2>
            <p className="t-lede fade-up max-w-[40ch] text-graphite lg:col-span-5 lg:col-start-8 lg:self-end" style={d(80)}>
              Custom-built for each business, designed and developed by our team.
            </p>
          </div>
          <div className="mt-14 grid gap-10 md:mt-20 md:grid-cols-2 md:gap-6" data-reveal>
            <figure className="fade-up">
              <ThemeGrid />
              <figcaption className="t-eyebrow mt-4 text-mute">A theme</figcaption>
            </figure>
            <figure className="fade-up" style={d(120)}>
              <CustomLayout />
              <figcaption className="t-eyebrow mt-4 text-ink">Made for the business</figcaption>
            </figure>
          </div>
        </div>
      </Section>

      <FaqList items={websitesFaq} heading="About websites" id="websites-faq" tone="white" />

      <Section tone="paper" aria-labelledby="websites-close">
        <div className="frame flex flex-col gap-8 py-[clamp(88px,10vw,152px)] md:flex-row md:items-end md:justify-between" data-reveal>
          <h2 id="websites-close" className="t-display-lg fade-up max-w-[16ch] text-ink">
            Have a business that needs a site?
          </h2>
          <div className="fade-up" style={d(100)}>
            <Button href="/#demo" className="w-full sm:w-auto">
              Talk to us
            </Button>
          </div>
        </div>
      </Section>
      <SiteFooter />
    </main>
  );
}

// ---- The contrast: two pages drawn in hairlines -------------------------

const FRAME = "rounded-[12px] bg-white ring-1 ring-rule";

/** A generic theme: the same three cards, the same hero, any business. */
function ThemeGrid() {
  return (
    <div className={FRAME}>
      <svg viewBox="0 0 400 260" className="block h-auto w-full" fill="none" stroke="var(--rule-strong)" strokeWidth={1} aria-hidden>
        <rect x={20} y={18} width={360} height={14} rx={2} />
        <rect x={20} y={44} width={360} height={80} rx={2} />
        <line x1={150} y1={78} x2={250} y2={78} />
        <line x1={170} y1={90} x2={230} y2={90} />
        {[20, 145, 270].map((x) => (
          <g key={x}>
            <rect x={x} y={140} width={110} height={60} rx={2} />
            <line x1={x + 12} y1={214} x2={x + 98} y2={214} />
            <line x1={x + 12} y1={226} x2={x + 70} y2={226} />
          </g>
        ))}
      </svg>
    </div>
  );
}

/** A layout made for one business: the photograph leads, the headline sits
 *  off the grid, and the booking form is part of the page. */
function CustomLayout() {
  return (
    <div className={FRAME}>
      <svg viewBox="0 0 400 260" className="block h-auto w-full" fill="none" stroke="var(--navy)" strokeWidth={1} aria-hidden>
        <line x1={20} y1={25} x2={70} y2={25} strokeWidth={2} />
        <line x1={300} y1={25} x2={380} y2={25} />
        <rect x={20} y={42} width={240} height={150} rx={2} />
        <g opacity={0.35}>
          {Array.from({ length: 22 }, (_, i) => {
            const o = i * 18 - 150;
            const x1 = Math.max(20, 20 + o);
            const y1 = 42 + Math.max(0, -o);
            const len = Math.min(240 - (x1 - 20), 150 - (y1 - 42));
            return len > 0 ? <line key={i} x1={x1} y1={y1} x2={x1 + len} y2={y1 + len} /> : null;
          })}
        </g>
        <rect x={200} y={150} width={180} height={32} rx={2} fill="white" />
        <line x1={214} y1={166} x2={330} y2={166} strokeWidth={2} />
        <rect x={280} y={50} width={100} height={88} rx={2} />
        <line x1={292} y1={66} x2={340} y2={66} />
        <rect x={292} y={76} width={76} height={12} rx={2} />
        <rect x={292} y={94} width={76} height={12} rx={2} />
        <rect x={292} y={114} width={76} height={14} rx={7} fill="var(--navy)" />
        <line x1={20} y1={214} x2={150} y2={214} />
        <line x1={20} y1={226} x2={110} y2={226} />
        <line x1={200} y1={214} x2={380} y2={214} />
        <line x1={200} y1={226} x2={330} y2={226} />
      </svg>
    </div>
  );
}
