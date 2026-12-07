import IqMark from "@/components/brand/IqMark";
import Button from "@/components/ui/Button";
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
        <h2 id="products-title" className="t-display-md max-w-[20ch] text-graphite">
          Software we design and ship ourselves.
        </h2>

        {/* KripaX */}
        <div className="kx grid gap-12 pt-14 md:pt-20 lg:grid-cols-12 lg:gap-6">
          <div className="md:max-w-[620px] lg:col-span-5 lg:max-w-none lg:pr-6" data-reveal>
            <StatusDot state="live" label={`${KRIPAX.statusLabel} · Free to start`} className="text-ink" />
            <h3 className="t-display-xl mt-6 text-ink">
              {KRIPAX.name}
            </h3>
            <p className="t-lede mt-5 max-w-[30ch] text-graphite">
              {KRIPAX.tagline}
            </p>
            <ol className="mt-10 border-t border-rule">
              {CAPABILITIES.map((c, i) => (
                <li
                  key={i}
                  data-cap={i + 1}
                  className="kx-cap flex gap-4 border-b border-rule py-4"
                >
                  <span className={`kx-num mt-[2px] grid h-[20px] w-[20px] shrink-0 place-items-center rounded-full font-mono text-[10.5px] ${c.marker ? "bg-cobalt text-white" : "border border-rule-strong text-mute"}`}>
                    {i + 1}
                  </span>
                  <span className="text-[15px] leading-[1.55] text-graphite">{c.text}</span>
                </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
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
            <figcaption className="t-note mt-4 text-mute">Example review, recreated from the KripaX landing page.</figcaption>
          </figure>
        </div>

        {/* In development */}
        <div className="mt-[clamp(96px,11vw,168px)]">
          <div className="border-t border-rule pt-8">
            <p className="font-display text-[22px] font-semibold tracking-[-0.02em] text-ink">In development</p>
            <p className="mt-1.5 text-[15px] text-mute">Not released yet. The demos below illustrate how each product will work.</p>
          </div>
          <div className="mt-12 grid gap-16 lg:grid-cols-12 lg:gap-6">
            <article className="lg:col-span-7 lg:pr-10" data-reveal>
              <DevHeader name={MAIL_SHIELD.name} tagline={MAIL_SHIELD.tagline} />
              <div className="mt-8">
                <PipelineDemo />
              </div>
              <TextLink href={MAIL_SHIELD.href} className="mt-6 text-ink">
                More on Mail Shield
              </TextLink>
            </article>
            <article className="lg:col-span-5 lg:border-l lg:border-rule lg:pl-10" data-reveal>
              <DevHeader name={SIMULYN.name} tagline={SIMULYN.tagline} />
              <div className="mt-8">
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
      <div className="flex items-center gap-4">
        <IqMark parts={["bowl"]} mode="unfinished" className="h-7 w-auto text-navy" />
        <StatusDot state="dev" label="In development" className="text-ink" />
      </div>
      <h3 className="t-display-md mt-6 text-ink">
        {name}
      </h3>
      <p className="mt-3 max-w-[40ch] text-[16px] leading-[1.55] text-graphite">
        {tagline}
      </p>
    </>
  );
}
