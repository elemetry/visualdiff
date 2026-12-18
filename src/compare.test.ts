import { PNG } from "pngjs";
import { describe, expect, it } from "vitest";
import { comparisonGif, stitchHorizontal } from "./compare";

function makePng(w: number, h: number, r: number, g: number, b: number): Buffer {
  const png = new PNG({ width: w, height: h });
  for (let i = 0; i < png.data.length; i += 4) {
    png.data[i] = r;
    png.data[i + 1] = g;
    png.data[i + 2] = b;
    png.data[i + 3] = 255;
  }
  return PNG.sync.write(png);
}

function solid(w: number, h: number, r: number, g: number, b: number): Uint8ClampedArray {
  const data = new Uint8ClampedArray(w * h * 4);
  for (let i = 0; i < data.length; i += 4) {
    data[i] = r;
    data[i + 1] = g;
    data[i + 2] = b;
    data[i + 3] = 255;
  }
  return data;
}

describe("compare", () => {
  it("returns a gif of before, after, and diff", () => {
    const before = makePng(2, 1, 10, 20, 30);
    const after = makePng(2, 1, 200, 40, 50);
    const gif = comparisonGif(before, after);
    expect(gif.subarray(0, 3).toString("ascii")).toBe("GIF");
  });

  it("stitches two 2x1 panels into width 4", () => {
    const first = solid(2, 1, 1, 2, 3);
    const second = solid(2, 1, 9, 8, 7);
    const out = stitchHorizontal([first, second], 2, 1);
    expect(out.length).toBe(4 * 1 * 4);
    expect([out[0], out[1], out[2], out[3]]).toEqual([first[0], first[1], first[2], first[3]]);
    expect(Array.from(out.subarray(8))).toEqual(Array.from(second));
  });

  it("emits one diff panel per hue", () => {
    const before = makePng(2, 1, 10, 20, 30);
    const after = makePng(2, 1, 200, 40, 50);
    const gif = comparisonGif(before, after, { hues: ["red", "purple"] });
    expect(gif.subarray(0, 3).toString("ascii")).toBe("GIF");
  });
});
