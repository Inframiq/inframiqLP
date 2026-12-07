import type { ReactNode } from "react";
import IqMark from "@/components/brand/IqMark";
import CtaLink from "@/components/CtaLink";
import HeadlineVariant from "@/components/HeadlineVariant";
import Section from "@/components/ui/Section";
import StatusDot from "@/components/ui/StatusDot";
import { buttonClass, ButtonArrow } from "@/components/ui/Button";

// Header for a product in development (Mail Shield, Simulyn): the unfinished
// bowl and a hollow status dot, the product's headline experiment as the h1,
// its CTA experiment as the primary action, and "Get notified" (#notify).
// `aside` fills the right-hand side at lg.

export default function DevHero({
  product,
  name,
  lede,
  aside,
  children,
}: {
  product: "mail-shield" | "simulyn";
  name: string;
  lede: string;
  aside: ReactNode;
  children?: ReactNode;
}) {
  return (
    <Section tone="paper" aria-label={name}>
      <div className="frame grid grid-cols-1 gap-14 pb-20 pt-[calc(var(--nav-h)+48px)] md:pb-28 lg:grid-cols-12 lg:items-center lg:gap-6 lg:pt-[calc(var(--nav-h)+72px)]">
        <div className="lg:col-span-5 lg:pr-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <IqMark parts={["bowl"]} mode="unfinished" className="h-7 w-auto text-navy" />
            <span className="text-[17px] font-semibold tracking-[-0.02em] text-ink">{name}</span>
            <StatusDot state="dev" label="In development" className="text-ink" />
          </div>
          <HeadlineVariant group={product} as="h1" className="t-display-head mt-7 max-w-[20ch] text-ink" />
          <p className="t-lede mt-6 max-w-[44ch] text-graphite">{lede}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <CtaLink group={product} className={buttonClass("primary", "w-full sm:w-auto")} icon={<ButtonArrow />} />
            <a href="#notify" className={buttonClass("secondary", "w-full sm:w-auto")}>
              Get notified
              <span aria-hidden className="btn-arrow inline-block">↓</span>
            </a>
          </div>
          {children}
        </div>
        <div className="min-w-0 lg:col-span-7">{aside}</div>
      </div>
    </Section>
  );
}
