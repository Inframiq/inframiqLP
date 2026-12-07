import { test } from "node:test";
import assert from "node:assert/strict";
import { surveyPayload } from "../src/lib/feedback.ts";

const answers = { attention: "The review card.", confusion: "", intent: "", missing: "" };

test("survey payload carries the context and answers only", () => {
  assert.deepEqual(surveyPayload("Mail Shield", answers), { context: "Mail Shield", ...answers });
});

test("survey payload never carries an email, even if one is passed in", () => {
  const p = surveyPayload("general", { ...answers, email: "someone@example.com" });
  assert.equal("email" in p, false);
});
