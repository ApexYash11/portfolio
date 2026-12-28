import assert from "node:assert/strict";
import test from "node:test";

import { shouldFocusDemoOnRestore } from "../src/lib/demo-navigation.mjs";

test("demo deep links can restore focus when there is no other fragment", () => {
  assert.equal(shouldFocusDemoOnRestore(""), true);
  assert.equal(shouldFocusDemoOnRestore("#demos"), true);
});

test("an explicit different fragment keeps its own scroll and focus target", () => {
  assert.equal(shouldFocusDemoOnRestore("#work"), false);
  assert.equal(shouldFocusDemoOnRestore("#contact"), false);
});
