import { PNG } from "pngjs";
import { describe, expect, it } from "vitest";
import { smash, visualDiff } from "./api";

function png(w: number, h: number, r: number, g: number, b: number): Buffer {
  const image = new PNG({ width: w, height: h });
  for (let i = 0; i < image.data.length; i += 4) {
    image.data[i] = r;
    image.data[i + 1] = g;
    image.data[i + 2] = b;
    image.data[i + 3] = 255;
  }
  return PNG.sync.write(image);
}

describe("visualDiff", () => {
  it("returns a PNG diff of two images", () => {
    const out = visualDiff(png(2, 2, 10, 10, 10), png(2, 2, 22, 163, 74));
    expect(out.subarray(0, 8)).toEqual(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
    const decoded = PNG.sync.read(out);
    expect(decoded.width).toBe(2);
    expect(decoded.height).toBe(2);
  });

  it("accepts raw pixels", () => {
    const pixel = (r: number, g: number, b: number) => {
      const data = new Uint8ClampedArray(4);
      data[0] = r;
      data[1] = g;
      data[2] = b;
      data[3] = 255;
      return { width: 1, height: 1, data };
    };
    const out = PNG.sync.read(visualDiff(pixel(0, 0, 0), pixel(200, 40, 40), { hue: "blue" }));
    expect(out.width).toBe(1);
  });

  it("throws when the sizes differ", () => {
    expect(() => visualDiff(png(1, 1, 0, 0, 0), png(2, 1, 0, 0, 0))).toThrow(/Size mismatch/);
  });
});

describe("smash", () => {
  it("returns a GIF of before, after, and the diff", () => {
    const out = smash(png(2, 1, 10, 20, 30), png(2, 1, 200, 30, 30));
    expect(out.subarray(0, 3).toString()).toBe("GIF");
  });
});
