import { diffPixels, type DiffHue, type DiffOptions } from "./diff.js";
import { encodeGif } from "./gif.js";
import { decodePng } from "./png.js";

export function stitchHorizontal(
  panels: Uint8ClampedArray[],
  width: number,
  height: number,
): Uint8ClampedArray {
  const expected = width * height * 4;
  for (const panel of panels) {
    if (panel.length !== expected) {
      throw new Error(`Panel length ${panel.length} does not match ${width}x${height}`);
    }
  }
  const outWidth = width * panels.length;
  const out = new Uint8ClampedArray(outWidth * height * 4);
  const rowBytes = width * 4;
  for (let y = 0; y < height; y++) {
    for (let p = 0; p < panels.length; p++) {
      const src = y * rowBytes;
      const dst = (y * outWidth + p * width) * 4;
      out.set(panels[p].subarray(src, src + rowBytes), dst);
    }
  }
  return out;
}

export function comparisonGif(
  beforePng: Buffer,
  afterPng: Buffer,
  options?: DiffOptions & { hues?: DiffHue[] },
): Buffer {
  const before = decodePng(beforePng);
  const after = decodePng(afterPng);
  if (before.width !== after.width || before.height !== after.height) {
    throw new Error(
      `Size mismatch ${before.width}x${before.height} vs ${after.width}x${after.height}`,
    );
  }

  const panels: Uint8ClampedArray[] = [before.data, after.data];
  if (options?.hues) {
    for (const hue of options.hues) {
      panels.push(
        diffPixels(before.data, after.data, before.width, before.height, { ...options, hue }),
      );
    }
  } else {
    panels.push(diffPixels(before.data, after.data, before.width, before.height, options));
  }

  const stitched = stitchHorizontal(panels, before.width, before.height);
  return encodeGif(before.width * panels.length, before.height, stitched);
}
