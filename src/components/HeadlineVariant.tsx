"use client";

import { Suspense } from "react";
import { RevealText } from "@/components/ui/Reveal";
import { headlineGroups, resolveVariant, type HeadlineGroupKey } from "@/lib/headlineVariants";
import { useHeadlineVariant } from "@/lib/useHeadlineVariant";

interface HeadlineVariantProps {
  group: HeadlineGroupKey;
  as?: "h1" | "h2" | "h3" | "span";
  className?: string;
  /** true (default): words rise at first paint. false: they wait until the
   *  headline scrolls into view. */
  play?: boolean;
}

function Inner({ group, as, className, play }: Required<HeadlineVariantProps>) {
  const variant = useHeadlineVariant(group);
  return <RevealText as={as} text={variant.headline} className={className} inView={!play} />;
}

// The fallback renders the group's default copy - identical to what
// Inner would render for a visitor with no ?<group>= param - so there's no
// blank flash while useSearchParams resolves after hydration, only a swap
// on the rare request that asks for a non-control variant.
export default function HeadlineVariant({ group, as = "span", className = "", play = true }: HeadlineVariantProps) {
  const fallbackText = resolveVariant(headlineGroups[group], null).headline;
  return (
    <Suspense fallback={<RevealText as={as} text={fallbackText} className={className} inView={!play} />}>
      <Inner group={group} as={as} className={className} play={play} />
    </Suspense>
  );
}
