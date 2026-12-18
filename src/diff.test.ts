import { describe, expect, it } from "vitest";
import { rgbToHsl } from "./color";
import { diffPixels, HUE_DEGREES } from "./diff";

function solid(w: number, h: number, r: number, g: number, b: number, a = 255): Uint8ClampedArray {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < data.length; i += 4) {
    data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = a;
  }
  return data;
}

function set(data: Uint8ClampedArray, w: number, x: number, y: number, r: number, g: number, b: number) {
  const i = (y * w + x) * 4;
  data[i] = r; data[i + 1] = g; data[i + 2] = b; data[i + 3] = 255;
}

describe("diffPixels", () => {
  it("dims identical pixels and does not introduce a saturated hue", () => {
    const img = solid(4, 4, 200, 180, 160);
    const out = diffPixels(img, img, 4, 4);
    for (let i = 0; i < out.length; i += 4) {
      expect(out[i]).toBe(Math.round(200 * 0.4));
      expect(out[i + 1]).toBe(Math.round(180 * 0.4));
      expect(out[i + 2]).toBe(Math.round(160 * 0.4));
      const hsl = rgbToHsl(out[i], out[i + 1], out[i + 2]);
      expect(hsl.s).toBeLessThan(0.2);
    }
  });

  it("recolors one changed pixel and dims the rest", () => {
    const before = solid(3, 3, 10, 10, 10);
    const after = solid(3, 3, 10, 10, 10);
    set(after, 3, 1, 1, 22, 163, 74);
    const out = diffPixels(before, after, 3, 3, { hue: "red" });
    const i = (1 * 3 + 1) * 4;
    const hsl = rgbToHsl(out[i], out[i + 1], out[i + 2]);
    const src = rgbToHsl(22, 163, 74);
    expect(hsl.s).toBeGreaterThan(0.85);
    expect(hsl.h).toBeLessThan(15);
    expect(Math.abs(hsl.l - src.l)).toBeLessThanOrEqual(0.05);
    expect(out[0]).toBe(Math.round(10 * 0.4));
  });

  it("uses purple and blue hues without changing lightness handling", () => {
    const before = solid(1, 1, 0, 0, 0);
    const after = solid(1, 1, 40, 80, 200);
    for (const hue of ["purple", "blue"] as const) {
      const out = diffPixels(before, after, 1, 1, { hue });
      const hsl = rgbToHsl(out[0], out[1], out[2]);
      const target = HUE_DEGREES[hue];
      const d = Math.min(Math.abs(hsl.h - target), 360 - Math.abs(hsl.h - target));
      expect(d).toBeLessThanOrEqual(20);
      expect(hsl.s).toBeGreaterThan(0.85);
    }
  });

  it("throws when the buffer length does not match the size", () => {
    expect(() => diffPixels(new Uint8ClampedArray(8), new Uint8ClampedArray(16), 2, 2)).toThrow();
  });

  it("keeps a 2-level edge near the dimmed color instead of full saturation", () => {
    const before = solid(3, 3, 180, 180, 180);
    const after = solid(3, 3, 180, 180, 180);
    set(after, 3, 1, 1, 182, 182, 180);
    const out = diffPixels(before, after, 3, 3, { hue: "red" });
    const i = (1 * 3 + 1) * 4;
    const hsl = rgbToHsl(out[i], out[i + 1], out[i + 2]);
    expect(hsl.s).toBeLessThan(0.5);
    expect(Math.abs(out[i] - Math.round(182 * 0.4))).toBeLessThanOrEqual(2);
    expect(Math.abs(out[i + 1] - Math.round(182 * 0.4))).toBeLessThanOrEqual(2);
    expect(Math.abs(out[i + 2] - Math.round(180 * 0.4))).toBeLessThanOrEqual(2);
    expect(out[0]).toBe(Math.round(180 * 0.4));
  });

  it("fully saturates a 200-level channel change at the target hue", () => {
    const before = solid(2, 2, 10, 20, 30);
    const after = solid(2, 2, 10, 20, 30);
    set(after, 2, 0, 0, 210, 20, 30);
    const out = diffPixels(before, after, 2, 2, { hue: "red" });
    const hsl = rgbToHsl(out[0], out[1], out[2]);
    expect(hsl.s).toBeGreaterThan(0.85);
    expect(hsl.h).toBeLessThan(15);
  });
});
