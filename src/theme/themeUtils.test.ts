import test from "node:test";
import assert from "node:assert/strict";
import { palette } from "./palette";
import { getThemeColors, resolveThemeMode } from "./themeUtils";

test("resolveThemeMode follows explicit light and dark modes", () => {
  assert.equal(resolveThemeMode("light", "dark"), "light");
  assert.equal(resolveThemeMode("dark", "light"), "dark");
});

test("resolveThemeMode follows system scheme and defaults to dark when unknown", () => {
  assert.equal(resolveThemeMode("system", "light"), "light");
  assert.equal(resolveThemeMode("system", "dark"), "dark");
  assert.equal(resolveThemeMode("system", null), "dark");
  assert.equal(resolveThemeMode("system", undefined), "dark");
});

test("getThemeColors returns matching palette keys for both themes", () => {
  const darkColors = getThemeColors("dark");
  const lightColors = getThemeColors("light");

  assert.deepEqual(Object.keys(darkColors), Object.keys(lightColors));
  assert.equal(darkColors.background, palette.dark.background);
  assert.equal(lightColors.background, palette.light.background);
});
