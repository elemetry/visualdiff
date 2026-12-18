import { diffPixels, HUE_DEGREES, type DiffOptions } from "./diff.js";
import { encodeGif } from "./gif.js";
import { loadImage, type ImageInput } from "./loadImage.js";
import { encodePng } from "./png.js";
import { stitchHorizontal } from "./compare.js";

export interface VisualDiffOptions extends DiffOptions {}

/** Defaults that match the look used by the example gallery. */
export const visualDiffDefaults = {
  hue: "red",
  dim: 0.4,
  threshold: 0,
  saturation: 1,
  feather: 22,
} as const satisfies Required<Omit<VisualDiffOptions, "hueDegrees">>;

/**
 * Compare two images and return a PNG of the diff.
 *
 * Changed pixels keep the after image's lightness and shift to one hue.
 * Unchanged pixels are dimmed. Small edge deltas fade in instead of
 * snapping to full saturation.
 *
 * Accepts a PNG buffer, a path to a PNG file, or `{ width, height, data }`.
 * Both images must be the same size.
 */
export function visualDiff(before: ImageInput, after: ImageInput, options?: VisualDiffOptions): Buffer {
  const a = loadImage(before);
  const b = loadImage(after);
  assertSameSize(a.width, a.height, b.width, b.height);
  const diff = diffPixels(a.data, b.data, a.width, a.height, options);
  return encodePng(a.width, a.height, diff);
}

/**
 * Place before, after, and the diff side by side and return one GIF.
 */
export function smash(before: ImageInput, after: ImageInput, options?: VisualDiffOptions): Buffer {
  const a = loadImage(before);
  const b = loadImage(after);
  assertSameSize(a.width, a.height, b.width, b.height);
  const diff = diffPixels(a.data, b.data, a.width, a.height, options);
  const stitched = stitchHorizontal([a.data, b.data, diff], a.width, a.height);
  return encodeGif(a.width * 3, a.height, stitched);
}

function assertSameSize(aw: number, ah: number, bw: number, bh: number) {
  if (aw !== bw || ah !== bh) {
    throw new Error(`Size mismatch ${aw}x${ah} vs ${bw}x${bh}`);
  }
}

export { HUE_DEGREES };
