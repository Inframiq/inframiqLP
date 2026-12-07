"use client";

import StatusDot from "@/components/ui/StatusDot";
import { TEAM_ZONE, zoneClock } from "@/lib/time/zones";
import { useNow } from "@/lib/useNow";

// "Our team is in India · 14:32 IST" with a live dot. Reads --:-- on the
// server and on the first client render (useNow is null), so hydration
// always matches; the real time appears right after mount.

export default function TeamClock() {
  const now = useNow(30_000);
  const time = now ? zoneClock(now, TEAM_ZONE.tz).label : "--:--";
  return (
    <p className="flex items-center gap-3 text-[15px] text-ink">
      <StatusDot state="live" />
      <span>
        Our team is in India · <span className="tabular-nums">{time}</span> IST
      </span>
    </p>
  );
}
