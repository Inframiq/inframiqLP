import { test } from "node:test";
import assert from "node:assert/strict";
import { PRIVACY_UPDATED, privacySections } from "../src/lib/privacy.ts";

const text = privacySections.map((s) => [s.heading, ...s.body].join("\n")).join("\n");

test("names every service the code uses", () => {
  for (const name of ["Vercel", "PostHog", "Resend", "support@inframiq.com"]) assert.ok(text.includes(name), name);
});

test("survey section says no email address is sent", () => {
  const survey = privacySections.find((s) => s.id === "feedback-survey");
  assert.ok(survey, "feedback-survey section");
  const body = survey.body.join(" ");
  assert.doesNotMatch(body, /email address you entered/);
  assert.match(body, /without your name or email address/);
});

test("no claims the code can't back", () => {
  assert.doesNotMatch(text, /GDPR|CCPA|never sell|retain(ed)? for|session record/i);
});

test("PRIVACY_UPDATED is an ISO date", () => {
  assert.match(PRIVACY_UPDATED, /^\d{4}-\d{2}-\d{2}$/);
});
