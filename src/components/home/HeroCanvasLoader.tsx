"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const HeroCanvas = dynamic(() => import("@/components/home/HeroCanvas"), { ssr: false });

const QUERY = { desktop: "(min-width: 1024px)", mobile: "(max-width: 1023.98px)" } as const;

/** Mounts the hero canvas after first paint (idle time), and only for the
 *  stage that is actually visible at this breakpoint - never under reduced
 *  motion, where the static poster is the hero. */
export default function HeroCanvasLoader({ variant }: { variant: "desktop" | "mobile" }) {
  const [ready, setReady] = useState(false);
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(QUERY[variant]);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMatches(mq.matches && !still.matches);
    update();
    mq.addEventListener("change", update);
    still.addEventListener("change", update);
    const idle = window.requestIdleCallback
      ? window.requestIdleCallback(() => setReady(true), { timeout: 300 })
      : window.setTimeout(() => setReady(true), 120);
    return () => {
      mq.removeEventListener("change", update);
      still.removeEventListener("change", update);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle as number);
      else window.clearTimeout(idle as number);
    };
  }, [variant]);

  return ready && matches ? <HeroCanvas variant={variant} /> : null;
}
