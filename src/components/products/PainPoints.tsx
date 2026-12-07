"use client";

import { useEffect, useRef } from "react";
import Section from "@/components/ui/Section";
import Eyebrow from "@/components/ui/Eyebrow";
import { painPointEvent, painPoints, type PainPointCard } from "@/lib/painPoints";
import { trackEvent } from "@/lib/posthog";

// The pain points as large pull-quotes, each with its cost and fix. Keeps
// the legacy PainPointSection's analytics contract exactly: viewed once at
// 60% visible, hovered once after a 400ms dwell, clicked every time.

const HOVER_DWELL_MS = 400;
type Product = "mail-shield" | "simulyn";

function Quote({ product, card, position }: { product: Product; card: PainPointCard; position: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);
  const hovered = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        trackEvent(...painPointEvent("viewed", product, card.id, position));
        io.disconnect();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(hoverTimer.current);
    };
  }, [product, card.id, position]);

  const onEnter = () => {
    hoverTimer.current = window.setTimeout(() => {
      if (hovered.current) return;
      hovered.current = true;
      trackEvent(...painPointEvent("hovered", product, card.id, position));
    }, HOVER_DWELL_MS);
  };
  const onLeave = () => window.clearTimeout(hoverTimer.current);
  const onClick = () => trackEvent(...painPointEvent("clicked", product, card.id, position));

  return (
    <li
      ref={ref}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={onClick}
      className="grid gap-6 border-b border-rule py-12 md:py-16 lg:grid-cols-12 lg:gap-6"
    >
      <span className="font-mono text-[11.5px] text-mute lg:col-span-1 lg:pt-3">{`0${position + 1}`}</span>
      <blockquote className="text-[clamp(24px,2.6vw,38px)] font-medium leading-[1.2] tracking-[-0.025em] text-ink lg:col-span-6">
        {card.pain}
      </blockquote>
      <dl className="space-y-5 lg:col-span-5 lg:pl-6 lg:pt-2">
        <div>
          <dt className="t-eyebrow text-mute">The cost</dt>
          <dd className="mt-1.5 text-[16px] leading-[1.6] text-graphite">{card.cost}</dd>
        </div>
        <div>
          <dt className="t-eyebrow text-navy">The fix</dt>
          <dd className="mt-1.5 text-[16px] leading-[1.6] text-ink">{card.fix}</dd>
        </div>
      </dl>
    </li>
  );
}

export default function PainPoints({ product }: { product: Product }) {
  return (
    <Section tone="white" aria-labelledby={`pain-${product}`}>
      <div className="frame py-[clamp(88px,10vw,152px)]">
        <div className="flex flex-col gap-5 border-b border-rule pb-8 md:flex-row md:items-end md:justify-between">
          <Eyebrow>What it solves</Eyebrow>
          <h2 id={`pain-${product}`} className="max-w-[30ch] text-[17px] leading-[1.5] text-graphite md:text-right">
            The problems it&rsquo;s built for, in the words people use for them.
          </h2>
        </div>
        <ol>
          {painPoints[product].map((card, i) => (
            <Quote key={card.id} product={product} card={card} position={i} />
          ))}
        </ol>
      </div>
    </Section>
  );
}
