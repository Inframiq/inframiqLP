import HeadlineVariant from "@/components/HeadlineVariant";
import CtaLink from "@/components/CtaLink";
import { DesktopPosters, PosterSvg } from "@/components/home/HeroPoster";
import HeroCanvasLoader from "@/components/home/HeroCanvasLoader";
import { Reveal } from "@/components/ui/Reveal";
import { buttonClass, ButtonArrow } from "@/components/ui/Button";

const LEDE =
  "We build software products, design custom websites for local businesses, and run 24/7 voice and chat support with dedicated teams.";

function Copy() {
  return (
    <>
      <Reveal inView={false} delay={60}>
        <p className="t-eyebrow mb-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-mute lg:hero-gap-1">
          <span className="text-ink">Inframiq Solutions</span>
          <span aria-hidden className="h-px w-6 bg-rule-strong" />
          <span>Products · Websites · Operations</span>
        </p>
      </Reveal>
      <HeadlineVariant group="main" as="h1" className="t-hero max-w-[12.5ch] text-ink" />
      <Reveal inView={false} delay={420}>
        <p className="t-lede mt-7 max-w-[50ch] text-graphite lg:hero-gap-2">{LEDE}</p>
      </Reveal>
      <Reveal inView={false} delay={560}>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center lg:hero-gap-3">
          <CtaLink group="main" className={buttonClass("primary", "w-full sm:w-auto")} icon={<ButtonArrow />} />
          <a href="#lines" className={buttonClass("secondary", "w-full sm:w-auto")}>
            Explore what we do
            <span aria-hidden className="btn-arrow inline-block">↓</span>
          </a>
        </div>
      </Reveal>
    </>
  );
}

export default function Hero() {
  // The copy renders once (one h1, one headline_variant_seen per visit); the
  // art differs by breakpoint: a stage behind the copy at lg, a block above
  // it below lg.
  return (
    <section data-nav-theme="light" aria-label="Introduction" className="relative bg-paper">
      <div className="relative lg:h-[min(100svh,980px)] lg:min-h-[680px] lg:overflow-hidden">
        {/* Desktop: the convergence filling the stage behind the copy. */}
        <div aria-hidden className="frame pointer-events-none absolute inset-0 hidden lg:block">
          <div className="col-guides h-full w-full" />
        </div>
        {/* The stage shares the content frame's 1440px width, so the stream
            labels line up with the copy on any screen. */}
        <div className="hero-stage hero-art absolute inset-y-0 left-1/2 hidden w-full max-w-[1440px] -translate-x-1/2 lg:block">
          <DesktopPosters layer="base" />
          <HeroCanvasLoader variant="desktop" />
          <DesktopPosters layer="mark" />
        </div>

        {/* Below lg: the visual as its own block above the copy. */}
        <div className="pt-[var(--nav-h)] lg:hidden">
          <div className="hero-art relative mx-auto w-full max-w-[560px]">
            <PosterSvg frame="mobile" layer="base" className="block h-auto w-full" />
            <HeroCanvasLoader variant="mobile" />
            <PosterSvg frame="mobile" layer="mark" className="pointer-events-none absolute inset-0 h-full w-full" />
          </div>
        </div>

        <div className="frame relative pb-16 pt-4 lg:flex lg:h-full lg:flex-col lg:justify-center lg:pb-[clamp(128px,18svh,176px)] lg:pt-[calc(var(--nav-h)+16px)]">
          <div className="lg:max-w-[58%]">
            <Copy />
          </div>
        </div>
      </div>
    </section>
  );
}
