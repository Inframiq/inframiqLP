"use client";

import { useEffect, useState } from "react";

/** The current time, ticking every `intervalMs`. `null` on the server and on
 *  the first client render, so server HTML never contains a time and
 *  hydration always matches; real time appears right after mount. */
export function useNow(intervalMs = 1000): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = window.setTimeout(tick, 0);
    const id = window.setInterval(tick, intervalMs);
    return () => {
      window.clearTimeout(first);
      window.clearInterval(id);
    };
  }, [intervalMs]);
  return now;
}
