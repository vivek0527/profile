import { test, expect } from "vitest";
import { featured, registry, rice, roles } from "../app/registry";
import { nearby } from "../app/math";
test("priority and public inventory", () => {
  expect(featured.map((p) => p.slug)).toEqual([
    "digital-campus",
    "travelbuddy",
    "rice-varieties",
    "pancreatic-ct",
  ]);
  expect(new Set(registry.map((p) => p.slug)).size).toBe(7);
});
test("13 distinct role destinations", () =>
  expect(new Set(roles.map((r) => r[0])).size).toBe(13));
test("detours respect the selected radius", () => {
  expect(nearby(1, 5)).toEqual([]);
  expect(nearby(0, 10).map((d) => d.km)).toEqual([3, 10]);
});
test("per-class errors match reported totals", () => {
  for (const i of [1, 2] as const)
    expect(
      rice.reduce((a, r) => a + Math.round(2250 * (1 - r[i] / 100)), 0),
    ).toBe(i === 1 ? 166 : 137);
});
