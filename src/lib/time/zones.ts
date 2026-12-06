// Time zones for the Operations coverage band and the Contact page's team
// clock. Pure (Intl only), so it is unit-tested directly. Nothing here runs
// during server rendering: callers render time only after mount (useNow).

export const ZONES = [
  { city: "New York", tz: "America/New_York" },
  { city: "London", tz: "Europe/London" },
  { city: "Singapore", tz: "Asia/Singapore" },
] as const;

/** Where the Inframiq team works (shown on the Contact page). */
export const TEAM_ZONE = { city: "India (our team)", tz: "Asia/Kolkata" } as const;

const formatters = new Map<string, Intl.DateTimeFormat>();
function fmt(tz: string) {
  let f = formatters.get(tz);
  if (!f) {
    f = new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
    formatters.set(tz, f);
  }
  return f;
}

export function zoneClock(now: Date, tz: string): { h: number; m: number; label: string } {
  const parts = fmt(tz).formatToParts(now);
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0) % 24;
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return { h, m, label: `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}` };
}

/** The zone's offset from UTC at `now`, in hours (e.g. -5, 5.5). */
export function utcOffsetHours(now: Date, tz: string): number {
  const { h, m } = zoneClock(now, tz);
  let diff = h * 60 + m - (now.getUTCHours() * 60 + now.getUTCMinutes());
  if (diff > 14 * 60) diff -= 1440;
  if (diff < -12 * 60) diff += 1440;
  return diff / 60;
}

export function isNight(h: number): boolean {
  return h >= 22 || h < 6;
}

/** Fraction of the UTC day elapsed at `now` (0..1). */
export function nowFraction(now: Date): number {
  return (now.getUTCHours() * 60 + now.getUTCMinutes() + now.getUTCSeconds() / 60) / 1440;
}
