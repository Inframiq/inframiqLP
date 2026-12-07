import { test } from "node:test";
import assert from "node:assert/strict";
import {
  REVIEW_BASE_SCORE,
  reviewRewrites,
  defaultSelection,
  reviewScore,
  coveredTerms,
} from "../src/lib/kripaxReview.ts";
import { painPointEvent } from "../src/lib/painPoints.ts";
import { buildNotifyMailto } from "../src/lib/mailTemplates.ts";
import { productsFaq, productFeatures } from "../src/lib/productFaq.ts";

const all = (on) => Object.fromEntries(reviewRewrites.map((r) => [r.id, on]));

test("review card opens at the live card's score", () => {
  assert.equal(reviewScore(defaultSelection()), 69);
  assert.equal(69 - REVIEW_BASE_SCORE, 11);
});

test("flagged rewrite starts off", () => {
  assert.equal(defaultSelection().kubernetes, false);
  for (const r of reviewRewrites) if (r.warning) assert.equal(r.defaultOn, false, r.id);
});

test("all on / all off", () => {
  assert.equal(reviewScore(all(true)), 76);
  assert.equal(reviewScore(all(false)), 58);
});

test("covered terms follow the switches", () => {
  assert.deepEqual(coveredTerms(defaultSelection()), ["roadmap prioritisation", "CI/CD pipelines"]);
  assert.deepEqual(coveredTerms(all(false)), []);
});

test("every rewrite contains its term", () => {
  for (const r of reviewRewrites) assert.ok(r.after.includes(r.term), r.id);
});

test("pain point events keep the analytics contract", () => {
  assert.deepEqual(painPointEvent("hovered", "simulyn", "sales-finance-mismatch", 1), [
    "pain_point_card_hovered",
    { product: "simulyn", card: "sales-finance-mismatch", position: 1 },
  ]);
});

test("notify mailto goes to support with a launch subject", () => {
  const href = buildNotifyMailto("Mail Shield");
  assert.ok(href.startsWith("mailto:support@inframiq.com?subject="));
  const subject = decodeURIComponent(href.split("subject=")[1].split("&")[0]);
  assert.equal(subject, "Notify me when Mail Shield launches");
});

test("faq has no stale names", () => {
  for (const { question, answer } of productsFaq) {
    for (const stale of ["Career Copilot", "resumebuilder", "Coming Soon"]) {
      assert.ok(!question.includes(stale) && !answer.includes(stale), `${stale} in: ${question}`);
    }
  }
  assert.equal(productFeatures["mail-shield"].length, 5);
  assert.equal(productFeatures.simulyn.length, 5);
});
