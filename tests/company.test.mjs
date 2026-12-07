import { test } from "node:test";
import assert from "node:assert/strict";
import * as company from "../src/lib/company.ts";

const { timeline, roleLine } = company;

function strings(v, out = []) {
  if (typeof v === "string") out.push(v);
  else if (Array.isArray(v)) v.forEach((x) => strings(x, out));
  else if (v && typeof v === "object") Object.values(v).forEach((x) => strings(x, out));
  return out;
}

test("timeline is Founded, First product, Today", () => {
  assert.deepEqual(timeline.map((t) => t.label), ["Founded", "First product", "Today"]);
});

test("no stale product claims", () => {
  const all = strings(Object.values(company).filter((v) => typeof v !== "function"));
  for (const s of all) assert.ok(!/Mail Shield[^.]*first|Simulyn is next|Coming Soon|Career Copilot/i.test(s), s);
  assert.ok(timeline.find((t) => t.label === "Today").event.includes("KripaX"));
});

test("roleLine joins the badge's line breaks", () => {
  assert.equal(roleLine("Director\nBusiness Strategies"), "Director, Business Strategies");
  assert.equal(roleLine("CFO"), "CFO");
});
