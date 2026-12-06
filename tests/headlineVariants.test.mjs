import { test } from "node:test";
import assert from "node:assert/strict";
import { headlineGroups, resolveVariant } from "../src/lib/headlineVariants.ts";

const main = headlineGroups.main;

test("main group serves the new three-lines headline when no variant is requested", () => {
  const v = resolveVariant(main, null);
  assert.equal(v.id, "e");
  assert.equal(v.headline, "Products, websites, and the people who answer.");
});

test("existing main variants a-d still resolve to their original copy", () => {
  assert.equal(resolveVariant(main, "a").headline, "We don't describe our software. We open it.");
  assert.equal(resolveVariant(main, "b").headline, "Real people, running a real shift. Software built to the same standard.");
  assert.equal(resolveVariant(main, "c").headline, "24/7 support, built by the same team that engineers your security software.");
  assert.equal(resolveVariant(main, "d").headline, "An early-stage company built like it isn't.");
});

test("an unknown requested id falls back to the group default", () => {
  assert.equal(resolveVariant(main, "zzz").id, "e");
});

test("groups without a defaultId fall back to their first variant", () => {
  for (const key of ["mail-shield", "simulyn", "services"]) {
    assert.equal(resolveVariant(headlineGroups[key], null).id, "a");
  }
});
