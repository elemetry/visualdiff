import { mkdirSync, writeFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { comparisonGif } from "../src/compare";
import { diffPixels, HUE_DEGREES } from "../src/diff";
import { decodePng } from "../src/png";
import { isDimmed, isHighlighted, pixelAt } from "./sampleDiff";

test("button story visual diff", async ({ page }) => {
  mkdirSync("output", { recursive: true });

  await page.goto("/?story=before");
  const beforeBuf = await page.locator("[data-testid=stage]").screenshot();

  await page.goto("/?story=after");
  const afterBuf = await page.locator("[data-testid=stage]").screenshot();

  const gif = comparisonGif(beforeBuf, afterBuf, { hue: "red" });
  writeFileSync("output/button.gif", gif);
  expect(gif.slice(0, 3).toString()).toBe("GIF");

  const before = decodePng(beforeBuf);
  const after = decodePng(afterBuf);
  expect(before.width).toBe(640);
  expect(before.height).toBe(360);
  expect(after.width).toBe(640);
  expect(after.height).toBe(360);

  const diff = diffPixels(before.data, after.data, before.width, before.height, { hue: "red" });
  const hue = HUE_DEGREES.red;
  const samples = [
    { x: 80, y: 100 },
    { x: 52, y: 110 },
    { x: 230, y: 110 },
  ];
  for (const point of samples) {
    expect(
      isHighlighted(
        pixelAt(diff, before.width, point.x, point.y),
        hue,
        pixelAt(after.data, after.width, point.x, point.y),
      ),
    ).toBe(true);
  }

  expect(
    isDimmed(
      pixelAt(diff, before.width, 600, 20),
      pixelAt(after.data, after.width, 600, 20),
    ),
  ).toBe(true);
});
