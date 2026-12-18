// Node resolves gifenc's CJS entry, which has no static named exports.
import { GIFEncoder, applyPalette, quantize } from "gifenc/dist/gifenc.esm.js";

/** Quantize with Floyd–Steinberg so flat UI colors survive the 256-color GIF palette. */
export function encodeGif(width: number, height: number, rgba: Uint8ClampedArray): Buffer {
  const pixels = new Uint8ClampedArray(rgba);
  const gif = GIFEncoder();
  const palette = quantize(pixels, 256);
  const index = applyPalette(pixels, palette);
  gif.writeFrame(index, width, height, { palette });
  gif.finish();
  return Buffer.from(gif.bytes());
}
