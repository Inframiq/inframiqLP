import { test } from "node:test";
import assert from "node:assert/strict";
import { mailJourneys, checkpointStatus } from "../src/lib/mailShieldJourneys.ts";

const byId = (id) => mailJourneys.find((j) => j.id === id);

test("a clean email passes every stage", () => {
  const j = byId("partner");
  assert.deepEqual(j.checkpoints.map((_, i) => checkpointStatus(j, i)), ["pass", "pass", "pass", "pass", "pass"]);
});

test("a phishing email fails where it stopped; later stages are never run", () => {
  const j = byId("fakebank");
  assert.deepEqual(j.checkpoints.map((_, i) => checkpointStatus(j, i)), ["fail", "pending", "pending", "pending", "pending"]);
});

test("a flagged stage reads as a flag, not a failure", () => {
  const j = byId("docusign");
  assert.equal(checkpointStatus(j, 3), "flag");
  assert.equal(checkpointStatus(j, 4), "pending");
  assert.equal(checkpointStatus(byId("acmecorp"), 4), "flag");
});
