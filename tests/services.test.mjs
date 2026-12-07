import { test } from "node:test";
import assert from "node:assert/strict";
import * as services from "../src/lib/services.ts";

const { operationsServices, websitePoints, websiteKinds, coverageFacts, operationsFaq, websitesFaq } = services;

/** Every string reachable from a value. */
function strings(v, out = []) {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === "object") Object.values(v).forEach((x) => strings(x, out));
  return out;
}

test("four operations services with three points each", () => {
  assert.deepEqual(operationsServices.map((s) => s.key), ["voice", "chat", "tech", "team"]);
  for (const s of operationsServices) assert.equal(s.points.length, 3, s.key);
});

test("no invented numbers", () => {
  const all = strings([operationsServices, websitePoints, websiteKinds, coverageFacts, operationsFaq, websitesFaq]);
  for (const s of all) {
    const cleaned = s.replace(/24\/7|24 hours/g, "").replace(/tier [12]/gi, "");
    assert.ok(!/\d/.test(cleaned), `number in: ${s}`);
  }
});

test("websites copy names only the real points", () => {
  assert.deepEqual([...websitePoints], ["Designed from scratch for each business", "Booking & enquiry forms built in", "Fast, mobile-first, SEO-ready"]);
  assert.deepEqual(websiteKinds.map((k) => k.kind), ["hotel", "school", "restaurant"]);
});

test("operations FAQ keeps the one-business-day answer verbatim", () => {
  assert.ok(
    operationsFaq.some(
      (q) => q.answer === "We'll reach out within one business day to talk through your support needs - no obligation, no sales pressure.",
    ),
  );
  assert.equal(coverageFacts.length, 4);
});
