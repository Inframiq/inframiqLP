import { test } from "node:test";
import assert from "node:assert/strict";
import { ZONES, TEAM_ZONE, zoneClock, utcOffsetHours, isNight, nowFraction } from "../src/lib/time/zones.ts";

const jan = new Date("2026-01-15T12:00:00Z");
const jul = new Date("2026-07-15T12:00:00Z");

test("zones are New York, London, Singapore; the team is in India", () => {
  assert.deepEqual(ZONES.map((z) => z.tz), ["America/New_York", "Europe/London", "Asia/Singapore"]);
  assert.equal(TEAM_ZONE.tz, "Asia/Kolkata");
});

test("zoneClock gives 24h HH:MM local time, including DST", () => {
  assert.equal(zoneClock(jan, "America/New_York").label, "07:00");
  assert.equal(zoneClock(jul, "America/New_York").label, "08:00");
  assert.equal(zoneClock(jan, "Europe/London").label, "12:00");
  assert.equal(zoneClock(jul, "Europe/London").label, "13:00");
  assert.equal(zoneClock(jan, "Asia/Singapore").label, "20:00");
  assert.equal(zoneClock(jul, "Asia/Singapore").label, "20:00");
  assert.deepEqual(zoneClock(jan, "Asia/Kolkata"), { h: 17, m: 30, label: "17:30" });
});

test("midnight reads 00, not 24", () => {
  assert.equal(zoneClock(new Date("2026-01-15T05:00:00Z"), "America/New_York").label, "00:00");
});

test("utcOffsetHours follows the DST change in New York", () => {
  assert.equal(utcOffsetHours(new Date("2026-03-08T06:59:00Z"), "America/New_York"), -5);
  assert.equal(utcOffsetHours(new Date("2026-03-08T07:01:00Z"), "America/New_York"), -4);
  assert.equal(utcOffsetHours(jan, "Asia/Kolkata"), 5.5);
});

test("night is 22:00 to 06:00", () => {
  assert.ok(isNight(22) && isNight(5) && isNight(0));
  assert.ok(!isNight(6) && !isNight(21));
});

test("nowFraction is the UTC day elapsed", () => {
  assert.equal(nowFraction(new Date("2026-01-01T06:00:00Z")), 0.25);
  assert.equal(nowFraction(new Date("2026-01-01T00:00:00Z")), 0);
});
