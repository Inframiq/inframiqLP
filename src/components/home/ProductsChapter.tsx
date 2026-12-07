import IqMark from "@/components/brand/IqMark";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Parallax from "@/components/ui/Parallax";
import StatusDot from "@/components/ui/StatusDot";
import TextLink from "@/components/ui/TextLink";
import PipelineDemo from "@/components/demos/PipelineDemo";
import ReviewDemo from "@/components/demos/ReviewDemo";
import SimulynSimulator from "@/components/demos/SimulynSimulator";
import { productList, routes } from "@/lib/site";

// Chapter 01 - Products. KripaX gets the stage: its example review card,
// recreated from the KripaX landing page and working (the switches move the
// score), with numbered markers tying what it does to where you can see it. Then the two products in development, each with
// a working, clearly-labelled illustration.

const KRIPAX = productList[0];
const MAIL_SHIELD = productList[1];
const SIMULYN = productList[2];

// Facts from the live KripaX page. `marker`: the capability has a numbered
// marker on the review card (ReviewDemo places markers 1-3).
const CAPABILITIES: { text: string; marker?: boolean }[] = [
  {
    text: "Finds the tools, methods and phrases an ATS is likely to screen for, and shows which ones your résumé is missing.",
    marker: true,
  },
  {
    text: "Every rewrite has its own switch and shows the points it adds; your match score rises as you accept changes.",
    marker: true,
  },
  {
    text: "Holds back numbers you didn’t write, reasons you never gave and skills that aren’t on your résumé until you switch them on.",
    marker: true,
  },
  { text: "Interview questions grounded in the posting and your résumé, gaps included, and a clean PDF saved per job." },
];

export default function ProductsChapter() {
  return (
    <section id="products" data-nav-theme="light" className="relative scroll-mt-[var(--nav-h)] overflow-x-clip bg-white" aria-labelledby="products-title">
      <div className="frame pb-[clamp(96px,12vw,176px)] pt-[clamp(88px,10vw,152px)]">
        <div className="flex flex-col gap-5 border-b border-rule pb-8 md:flex-row md:items-end md:justify-between" data-reveal>
          <Eyebrow index="01" className="fade-up">
            Products
          </Eyebrow>
          <h2 id="products-title" className="fade-up max-w-[24ch] text-[17px] leading-[1.5] text-graphite md:text-right" style={{ "--d": "80ms" } as React.CSSProperties}>
            Software we design and ship ourselves.
          </h2>
        </div>

        {/* KripaX */}
        <div className="kx grid gap-12 pt-14 md:pt-20 lg:grid-cols-12 lg:gap-6">
          <div className="md:max-w-[620px] lg:col-span-5 lg:max-w-none lg:pr-6" data-reveal>
            <StatusDot state="live" label={`${KRIPAX.statusLabel} · Free to start`} className="fade-up text-ink" />
            <h3 className="t-display-xl fade-up mt-6 text-ink" style={{ "--d": "60ms" } as React.CSSProperties}>
              {KRIPAX.name}
            </h3>
            <p className="t-lede fade-up mt-5 max-w-[30ch] text-graphite" style={{ "--d": "120ms" } as React.CSSProperties}>
              {KRIPAX.tagline}
            </p>
            <ol className="mt-10 border-t border-rule">
              {CAPABILITIES.map((c, i) => (
                <li
                  key={i}
                  data-cap={i + 1}
                  className="kx-cap fade-up flex gap-4 border-b border-rule py-4"
                  style={{ "--d": `${180 + i * 60}ms` } as React.CSSProperties}
                >
                  <span className={`kx-num mt-[2px] grid h-[20px] w-[20px] shrink-0 place-items-center rounded-full font-mono text-[10.5px] ${c.marker ? "bg-cobalt text-white" : "border border-rule-strong text-mute"}`}>
                    {i + 1}
                  </span>
                  <span className="text-[15px] leading-[1.55] text-graphite">{c.text}</span>
                </li>
              ))}
            </ol>
            <div className="fade-up mt-10 flex flex-wrap items-center gap-x-6 gap-y-3" style={{ "--d": "420ms" } as React.CSSProperties}>
              <Button href={routes.kripax} external>
                Try KripaX
              </Button>
              <TextLink href={routes.kripaxPage} className="text-ink">
                About KripaX
              </TextLink>
            </div>
          </div>

          <figure className="relative lg:col-span-7" data-reveal>
            <div className="kx-stage fade-in relative overflow-hidden rounded-[18px] bg-paper-2 px-[6%] py-[7%] bleed-r-lg lg:rounded-r-none">
              <div aria-hidden className="dot-grid-fine absolute inset-0" />
              <Parallax className="relative mx-auto max-w-[600px]">
                <ReviewDemo markers />
              </Parallax>
            </div>
            <figcaption className="t-eyebrow mt-4 text-mute">Example review, recreated from the KripaX landing page</figcaption>
          </figure>
        </div>

        {/* In development */}
        <div className="mt-[clamp(96px,11vw,168px)]">
          <div className="flex flex-col gap-3 border-t border-rule pt-8 md:flex-row md:items-baseline md:justify-between" data-reveal>
            <Eyebrow className="fade-up">In development</Eyebrow>
            <p className="fade-up text-[15px] text-mute" style={{ "--d": "80ms" } as React.CSSProperties}>
              Not released yet. The demos below are illustrations, not the products.
            </p>
          </div>
          <div className="mt-12 grid gap-16 lg:grid-cols-12 lg:gap-6">
            <article className="lg:col-span-7 lg:pr-10" data-reveal>
              <DevHeader name={MAIL_SHIELD.name} tagline={MAIL_SHIELD.tagline} />
              <div className="fade-up mt-8" style={{ "--d": "140ms" } as React.CSSProperties}>
                <PipelineDemo />
              </div>
              <TextLink href={MAIL_SHIELD.href} className="mt-6 text-ink">
                More on Mail Shield
              </TextLink>
            </article>
            <article className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-10" data-reveal>
              <DevHeader name={SIMULYN.name} tagline={SIMULYN.tagline} />
              <div className="fade-up mt-8" style={{ "--d": "140ms" } as React.CSSProperties}>
                <SimulynSimulator />
              </div>
              <TextLink href={SIMULYN.href} className="mt-6 text-ink">
                More on Simulyn
              </TextLink>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function DevHeader({ name, tagline }: { name: string; tagline: string }) {
  return (
    <>
      <div className="fade-up flex items-center gap-4">
        <IqMark parts={["bowl"]} mode="unfinished" className="h-7 w-auto text-navy" />
        <StatusDot state="dev" label="In development" className="text-ink" />
      </div>
      <h3 className="t-display-md fade-up mt-6 text-ink" style={{ "--d": "60ms" } as React.CSSProperties}>
        {name}
      </h3>
      <p className="fade-up mt-3 max-w-[40ch] text-[16px] leading-[1.55] text-graphite" style={{ "--d": "100ms" } as React.CSSProperties}>
        {tagline}
      </p>
    </>
  );
}
