import { PNG } from "pngjs";
import { describe, expect, it } from "vitest";
import { rgbToHsl } from "./color";
import { decodePng, diffPng, encodePng } from "./png";

function makePng(w: number, h: number, paint: (x: number, y: number) => [number, number, number]): Buffer {
  const png = new PNG({ width: w, height: h });
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const [r, g, b] = paint(x, y);
      const i = (y * w + x) * 4;
      png.data[i] = r; png.data[i + 1] = g; png.data[i + 2] = b; png.data[i + 3] = 255;
    }
  }
  return PNG.sync.write(png);
}

describe("png", () => {
  it("round-trips pixels", () => {
    const buf = makePng(2, 2, (x, y) => [x * 40, y * 50, 10]);
    const decoded = decodePng(buf);
    expect(decoded.width).toBe(2);
    expect(decoded.height).toBe(2);
    const again = decodePng(encodePng(decoded.width, decoded.height, decoded.data));
    expect(Array.from(again.data)).toEqual(Array.from(decoded.data));
  });

  it("diffs two png buffers", () => {
    const before = makePng(2, 1, () => [10, 10, 10]);
    const after = makePng(2, 1, (x) => (x === 1 ? [22, 163, 74] : [10, 10, 10]));
    const out = decodePng(diffPng(before, after, { hue: "red" }));
    expect(out.data[0]).toBe(Math.round(10 * 0.4));
    const hsl = rgbToHsl(out.data[4], out.data[5], out.data[6]);
    expect(hsl.s).toBeGreaterThan(0.85);
  });

  it("throws on size mismatch", () => {
    const a = makePng(1, 1, () => [0, 0, 0]);
    const b = makePng(2, 1, () => [0, 0, 0]);
    expect(() => diffPng(a, b)).toThrow(/Size mismatch/);
  });
});
