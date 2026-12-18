import { describe, expect, it } from "vitest";
import { hslToRgb, rgbToHsl } from "./color";

describe("rgbToHsl", () => {
  it("maps primaries", () => {
    expect(rgbToHsl(255, 0, 0)).toMatchObject({ h: 0, s: 1, l: 0.5 });
    const green = rgbToHsl(0, 255, 0);
    expect(green.h).toBeCloseTo(120);
    expect(green.s).toBeCloseTo(1);
    expect(green.l).toBeCloseTo(0.5);
    const blue = rgbToHsl(0, 0, 255);
    expect(blue.h).toBeCloseTo(240);
    expect(blue.s).toBeCloseTo(1);
    expect(blue.l).toBeCloseTo(0.5);
  });

  it("maps black and white to zero saturation", () => {
    expect(rgbToHsl(0, 0, 0)).toEqual({ h: 0, s: 0, l: 0 });
    expect(rgbToHsl(255, 255, 255)).toEqual({ h: 0, s: 0, l: 1 });
  });
});

describe("hslToRgb", () => {
  it("round-trips saturated colors within one level", () => {
    for (const [r, g, b] of [
      [255, 0, 0],
      [0, 255, 0],
      [0, 0, 255],
      [22, 163, 74],
      [37, 99, 235],
      [128, 64, 200],
    ] as const) {
      const hsl = rgbToHsl(r, g, b);
      const back = hslToRgb(hsl.h, hsl.s, hsl.l);
      expect(Math.abs(back.r - r)).toBeLessThanOrEqual(1);
      expect(Math.abs(back.g - g)).toBeLessThanOrEqual(1);
      expect(Math.abs(back.b - b)).toBeLessThanOrEqual(1);
    }
  });

  it("keeps lightness when saturation is forced to 1", () => {
    const hsl = rgbToHsl(22, 163, 74);
    const forced = hslToRgb(0, 1, hsl.l);
    const back = rgbToHsl(forced.r, forced.g, forced.b);
    expect(Math.abs(back.l - hsl.l)).toBeLessThanOrEqual(0.02);
    expect(back.s).toBeGreaterThan(0.85);
  });
});
