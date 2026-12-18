import test from "node:test";
import assert from "node:assert/strict";
import { estimate, inr, MIN_MONTHLY } from "./pricing.js";

test("1,000 school learners on Professional = ₹25,000/month", () => {
  const e = estimate({ institution: "school", plan: "professional", learners: 1000 });
  assert.deepEqual(e.monthly, [25000, 25000]);
  assert.deepEqual(e.yearly, [300000, 300000]);
  assert.equal(e.minimumApplied, false);
});

test("small institutions are billed at the monthly minimum", () => {
  const e = estimate({ institution: "school", plan: "professional", learners: 80 });
  assert.deepEqual(e.raw, [2000, 2000]);
  assert.deepEqual(e.monthly, [MIN_MONTHLY, MIN_MONTHLY]);
  assert.equal(e.minimumApplied, true);
});

test("college Enterprise returns a price range", () => {
  const e = estimate({ institution: "college", plan: "enterprise", learners: 2000 });
  assert.equal(e.isRange, true);
  assert.deepEqual(e.monthly, [100000, 120000]);
});

test("zero learners costs nothing and never applies the minimum", () => {
  const e = estimate({ institution: "coaching", plan: "core", learners: 0 });
  assert.deepEqual(e.monthly, [0, 0]);
  assert.equal(e.minimumApplied, false);
});

test("bad input is rejected or coerced safely", () => {
  assert.throws(() => estimate({ institution: "zoo", plan: "core", learners: 10 }));
  assert.throws(() => estimate({ institution: "school", plan: "ultra", learners: 10 }));
  assert.equal(estimate({ institution: "school", plan: "core", learners: -5 }).monthly[0], 0);
  assert.equal(estimate({ institution: "school", plan: "core", learners: "abc" }).monthly[0], 0);
});

test("inr uses Indian digit grouping", () => {
  assert.equal(inr(300000), "3,00,000");
  assert.equal(inr(25000), "25,000");
});
