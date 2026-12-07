import HeadlineVariant from "@/components/HeadlineVariant";
import CtaLink from "@/components/CtaLink";
import IqMark from "@/components/brand/IqMark";
import { DesktopPosters } from "@/components/home/HeroPoster";
import { Reveal } from "@/components/ui/Reveal";
import { buttonClass, ButtonArrow } from "@/components/ui/Button";

const LEDE =
  "We build our own software: KripaX is in public beta, and Mail Shield and Simulyn are in development. For businesses, we also design websites and run 24/7 voice and chat support.";

function Copy() {
  return (
    <>
      <HeadlineVariant group="main" as="h1" className="t-hero max-w-[12.5ch] text-ink" />
      <Reveal inView={false} delay={420}>
        <p className="t-lede mt-7 max-w-[50ch] text-graphite lg:hero-gap-2">{LEDE}</p>
      </Reveal>
      <Reveal inView={false} delay={560}>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center lg:hero-gap-3">
          <CtaLink group="main" className={buttonClass("primary", "w-full sm:w-auto")} icon={<ButtonArrow />} />
          <a href="#lines" className={buttonClass("secondary", "w-full sm:w-auto")}>
            See what we make
            <span aria-hidden className="btn-arrow inline-block">↓</span>
          </a>
        </div>
      </Reveal>
    </>
  );
}

export default function Hero() {
  // The copy renders once (one h1, one headline_variant_seen per visit); the
  // mark differs by breakpoint: on a stage beside the copy at lg, a smaller
  // mark above it below lg.
  return (
    <section data-nav-theme="light" aria-label="Introduction" className="relative bg-paper">
      <div className="relative lg:h-[min(100svh,980px)] lg:min-h-[680px] lg:overflow-hidden">
        {/* Desktop: column guides behind the copy. */}
        <div aria-hidden className="frame pointer-events-none absolute inset-0 hidden lg:block">
          <div className="col-guides h-full w-full" />
        </div>
        {/* The stage shares the content frame's 1440px width, so the mark
            sits in the same place relative to the copy on any screen. */}
        <div className="hero-stage absolute inset-y-0 left-1/2 hidden w-full max-w-[1440px] -translate-x-1/2 lg:block">
          <DesktopPosters layer="base" />
          <DesktopPosters layer="mark" />
        </div>

        {/* Below lg: a smaller mark above the copy, aligned with it. */}
        <div className="frame pt-[calc(var(--nav-h)+32px)] md:pt-[calc(var(--nav-h)+56px)] lg:hidden">
          <IqMark className="h-[96px] w-auto text-navy md:h-[150px]" />
        </div>

        <div className="frame relative pb-16 pt-10 md:pt-12 lg:flex lg:h-full lg:flex-col lg:justify-center lg:pb-[clamp(128px,18svh,176px)] lg:pt-[calc(var(--nav-h)+16px)]">
          <div className="lg:max-w-[58%]">
            <Copy />
          </div>
        </div>
      </div>
    </section>
  );
}
