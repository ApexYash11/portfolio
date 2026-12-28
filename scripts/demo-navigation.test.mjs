import assert from "node:assert/strict";
import test from "node:test";

import { shouldFocusDemoOnRestore } from "../src/lib/demo-navigation.mjs";

test("demo deep links can restore focus when there is no other fragment", () => {
  assert.equal(shouldFocusDemoOnRestore(""), true);
  assert.equal(shouldFocusDemoOnRestore("#demos"), true);
  assert.equal(shouldFocusDemoOnRestore("#%64emos"), true);
});

test("an explicit different fragment keeps its own scroll and focus target", () => {
  assert.equal(shouldFocusDemoOnRestore("#work"), false);
  assert.equal(shouldFocusDemoOnRestore("#contact"), false);
  assert.equal(shouldFocusDemoOnRestore("#%77ork"), false);
  assert.equal(shouldFocusDemoOnRestore("#%E0%A4%A"), false);
});
