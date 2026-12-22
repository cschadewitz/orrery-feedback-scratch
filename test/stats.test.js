import { test } from "node:test";
import assert from "node:assert/strict";
import { sum } from "../src/stats.js";

test("sum adds numbers", () => {
  assert.equal(sum([1, 2, 3]), 6);
});

test("sum of nothing is 0", () => {
  assert.equal(sum([]), 0);
});

import { average } from "../src/stats.js";

test("average of numbers", () => {
  assert.equal(average([2, 4, 6]), 4);
});

test("average throws a RangeError for an empty array", () => {
  assert.throws(() => average([]), RangeError);
});
