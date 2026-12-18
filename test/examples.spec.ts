import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { comparisonGif } from "../src/compare";
import { diffPixels, HUE_DEGREES, type DiffHue } from "../src/diff";
import { decodePng } from "../src/png";
import { isDimmed, isHighlighted, isUndimmed, pixelAt } from "./sampleDiff";

type Sample =
  | { kind: "hue"; x: number; y: number }
  | { kind: "dimmed"; x: number; y: number }
  | { kind: "undimmed"; x: number; y: number };

function isFile(path: string): boolean {
  try {
    return statSync(path).isFile();
  } catch {
    return false;
  }
}

function listExamples(): string[] {
  const found: string[] = [];

  const simpleRoot = join("examples", "simple");
  if (existsSync(simpleRoot)) {
    for (const scope of readdirSync(simpleRoot)) {
      const scopeDir = join(simpleRoot, scope);
      if (!statSync(scopeDir).isDirectory()) continue;
      for (const slug of readdirSync(scopeDir)) {
        const dir = join(scopeDir, slug);
        if (!statSync(dir).isDirectory()) continue;
        if (!isFile(join(dir, "expect.ts"))) continue;
        found.push(`simple/${scope}/${slug}`);
      }
    }
  }

  const pagesRoot = join("examples", "pages");
  if (existsSync(pagesRoot)) {
    for (const slug of readdirSync(pagesRoot)) {
      const dir = join(pagesRoot, slug);
      if (!statSync(dir).isDirectory()) continue;
      if (!isFile(join(dir, "expect.ts"))) continue;
      found.push(`pages/${slug}`);
    }
  }

  found.sort((a, b) => a.localeCompare(b));
  return found;
}

function loadExpect(source: string): {
  hue: DiffHue;
  hues?: DiffHue[];
  width: number;
  height: number;
  samples: Sample[];
} {
  const hueMatch = source.match(/export const hue = "(red|purple|blue)"/);
  if (!hueMatch) throw new Error("missing hue export");
  const hue = hueMatch[1] as DiffHue;
  const huesBlock = source.match(/export const hues = \[([\s\S]*?)\] as const/);
  const hues = huesBlock
    ? [...huesBlock[1].matchAll(/"(red|purple|blue)"/g)].map((match) => match[1] as DiffHue)
    : undefined;
  const widthMatch = source.match(/export const width = (\d+)/);
  const heightMatch = source.match(/export const height = (\d+)/);
  const width = widthMatch ? Number(widthMatch[1]) : 640;
  const height = heightMatch ? Number(heightMatch[1]) : 360;
  const samples: Sample[] = [];
  const sampleRe = /\{ kind: "(hue|dimmed|undimmed)" as const, x: (\d+), y: (\d+) \}/g;
  for (const match of source.matchAll(sampleRe)) {
    samples.push({
      kind: match[1] as Sample["kind"],
      x: Number(match[2]),
      y: Number(match[3]),
    });
  }
  if (samples.length === 0) throw new Error("no samples");
  return { hue, hues, width, height, samples };
}

test.describe.configure({ mode: "serial" });

for (const id of listExamples()) {
  test(id, async ({ page }) => {
    const spec = loadExpect(readFileSync(join("examples", id, "expect.ts"), "utf8"));
    const hues = spec.hues?.length ? spec.hues : [spec.hue];

    await page.setViewportSize({ width: spec.width, height: spec.height });
    await page.goto(`/?example=${id}&side=before`);
    const beforeBuf = await page.locator("[data-testid=stage]").screenshot();
    await page.goto(`/?example=${id}&side=after`);
    const afterBuf = await page.locator("[data-testid=stage]").screenshot();

    const outDir = join("output", "examples", id);
    mkdirSync(outDir, { recursive: true });
    const gif = comparisonGif(beforeBuf, afterBuf, { hues });
    writeFileSync(join(outDir, "compare.gif"), gif);
    expect(gif.slice(0, 3).toString()).toBe("GIF");

    const before = decodePng(beforeBuf);
    const after = decodePng(afterBuf);
    expect(before.width, `${id} before width`).toBe(spec.width);
    expect(before.height, `${id} before height`).toBe(spec.height);
    expect(after.width, `${id} after width`).toBe(spec.width);
    expect(after.height, `${id} after height`).toBe(spec.height);

    for (const hueName of hues) {
      const diff = diffPixels(before.data, after.data, before.width, before.height, { hue: hueName });
      const hue = HUE_DEGREES[hueName];
      for (const sample of spec.samples) {
        const got = pixelAt(diff, before.width, sample.x, sample.y);
        const ref = pixelAt(after.data, after.width, sample.x, sample.y);
        const label = `${id} ${hueName} ${sample.kind} (${sample.x},${sample.y})`;
        if (sample.kind === "hue") {
          const highlighted = isHighlighted(got, hue, ref);
          const ok = id.endsWith("/channel-delta-1") ? highlighted || isDimmed(got, ref) : highlighted;
          expect(ok, label).toBe(true);
        } else if (sample.kind === "dimmed") {
          expect(isDimmed(got, ref), label).toBe(true);
        } else {
          expect(isUndimmed(got, ref), label).toBe(true);
        }
      }
    }
  });
}
