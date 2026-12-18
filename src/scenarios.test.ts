import { describe, expect, it } from "vitest";
import { rgbToHsl } from "./color";
import { diffPixels } from "./diff";

function blank(w: number, h: number, r = 232, g = 232, b = 238): Uint8ClampedArray {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < data.length; i += 4) {
    data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = 255;
  }
  return data;
}

function fill(
  data: Uint8ClampedArray,
  w: number,
  x0: number,
  y0: number,
  rw: number,
  rh: number,
  r: number,
  g: number,
  b: number,
) {
  for (let y = y0; y < y0 + rh; y++) {
    for (let x = x0; x < x0 + rw; x++) {
      const i = (y * w + x) * 4;
      data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = 255;
    }
  }
}

function highlighted(out: Uint8ClampedArray, w: number, x: number, y: number, afterR: number, afterG: number, afterB: number) {
  const i = (y * w + x) * 4;
  const hsl = rgbToHsl(out[i], out[i + 1], out[i + 2]);
  const src = rgbToHsl(afterR, afterG, afterB);
  expect(hsl.s).toBeGreaterThan(0.85);
  expect(hsl.h < 20 || hsl.h > 340).toBe(true);
  expect(Math.abs(hsl.l - src.l)).toBeLessThanOrEqual(0.05);
}

describe("scenarios", () => {
  it("highlights both strips when a rectangle moves 10px right", () => {
    const w = 80;
    const h = 40;
    const before = blank(w, h);
    const after = blank(w, h);
    fill(before, w, 10, 10, 30, 16, 37, 99, 235);
    fill(after, w, 20, 10, 30, 16, 37, 99, 235);
    const out = diffPixels(before, after, w, h);
    highlighted(out, w, 12, 18, 232, 232, 238);
    highlighted(out, w, 45, 18, 37, 99, 235);
    const overlap = (18 * w + 25) * 4;
    expect(out[overlap]).toBe(Math.round(37 * 0.4));
  });

  it("highlights a recolored square", () => {
    const w = 20;
    const h = 20;
    const before = blank(w, h);
    const after = blank(w, h);
    fill(before, w, 4, 4, 10, 10, 37, 99, 235);
    fill(after, w, 4, 4, 10, 10, 22, 163, 74);
    const out = diffPixels(before, after, w, h);
    highlighted(out, w, 8, 8, 22, 163, 74);
    const outside = (1 * w + 1) * 4;
    expect(out[outside]).toBe(Math.round(232 * 0.4));
  });

  it("highlights the extra ring when a border thickens", () => {
    const w = 40;
    const h = 40;
    const before = blank(w, h);
    const after = blank(w, h);
    fill(before, w, 10, 10, 16, 16, 20, 83, 45);
    fill(before, w, 11, 11, 14, 14, 22, 163, 74);
    fill(after, w, 8, 8, 20, 20, 20, 83, 45);
    fill(after, w, 12, 12, 12, 12, 22, 163, 74);
    const out = diffPixels(before, after, w, h);
    highlighted(out, w, 9, 18, 20, 83, 45);
    const inner = (18 * w + 18) * 4;
    expect(out[inner]).toBe(Math.round(22 * 0.4));
  });
});
