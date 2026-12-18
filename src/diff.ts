import { hslToRgb, rgbToHsl } from "./color.js";

export type DiffHue = "red" | "purple" | "blue";

export const HUE_DEGREES: Record<DiffHue, number> = {
  red: 0,
  blue: 240,
  purple: 280,
};

export interface DiffOptions {
  hue?: DiffHue;
  /** Multiply unchanged RGB by this. Default 0.4. */
  dim?: number;
  /** Max per-channel delta still treated as unchanged. Default 0. */
  threshold?: number;
  /** Saturation applied to changed pixels. Default 1. */
  saturation?: number;
  /** Channel delta (0-255) at which a change reaches full hue. Default 22. */
  feather?: number;
  /**
   * Hue in degrees, 0-360. When set, this wins over `hue`.
   * Use it for a color outside red, purple, and blue.
   */
  hueDegrees?: number;
}

export function diffPixels(
  before: Uint8ClampedArray,
  after: Uint8ClampedArray,
  width: number,
  height: number,
  options: DiffOptions = {},
): Uint8ClampedArray {
  const expected = width * height * 4;
  if (before.length !== expected || after.length !== expected) {
    throw new Error(
      `Buffer length ${before.length}/${after.length} does not match ${width}x${height}`,
    );
  }
  const hue = options.hueDegrees ?? HUE_DEGREES[options.hue ?? "red"];
  const dim = options.dim ?? 0.4;
  const threshold = options.threshold ?? 0;
  const saturation = options.saturation ?? 1;
  const feather = options.feather ?? 22;
  const out = new Uint8ClampedArray(expected);
  for (let i = 0; i < expected; i += 4) {
    const dr = Math.abs(before[i] - after[i]);
    const dg = Math.abs(before[i + 1] - after[i + 1]);
    const db = Math.abs(before[i + 2] - after[i + 2]);
    const delta = Math.max(dr, dg, db);
    let weight = 0;
    if (delta > threshold) {
      const t = Math.min(1, (delta - threshold) / Math.max(feather, 1));
      weight = t * t * (3 - 2 * t);
    }
    if (weight < 0.2) {
      out[i] = Math.round(after[i] * dim);
      out[i + 1] = Math.round(after[i + 1] * dim);
      out[i + 2] = Math.round(after[i + 2] * dim);
    } else {
      const hsl = rgbToHsl(after[i], after[i + 1], after[i + 2]);
      const rgb = hslToRgb(hue, saturation, hsl.l);
      if (weight >= 0.7) {
        out[i] = rgb.r;
        out[i + 1] = rgb.g;
        out[i + 2] = rgb.b;
      } else {
        const dimR = after[i] * dim;
        const dimG = after[i + 1] * dim;
        const dimB = after[i + 2] * dim;
        out[i] = Math.round(dimR + (rgb.r - dimR) * weight);
        out[i + 1] = Math.round(dimG + (rgb.g - dimG) * weight);
        out[i + 2] = Math.round(dimB + (rgb.b - dimB) * weight);
      }
    }
    out[i + 3] = after[i + 3];
  }
  return out;
}
