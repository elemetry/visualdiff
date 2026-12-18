import { rgbToHsl } from "../src/color";

export type Rgba = { r: number; g: number; b: number; a: number };

export function pixelAt(data: Uint8ClampedArray, width: number, x: number, y: number): Rgba {
  const i = (y * width + x) * 4;
  return { r: data[i], g: data[i + 1], b: data[i + 2], a: data[i + 3] };
}

export function hueDistance(a: number, b: number): number {
  const d = Math.abs(a - b) % 360;
  return d > 180 ? 360 - d : d;
}

/** Changed pixel: saturated target hue, lightness close to the after pixel. */
export function isHighlighted(diff: Rgba, hue: number, after: Rgba): boolean {
  const dh = rgbToHsl(diff.r, diff.g, diff.b);
  const ah = rgbToHsl(after.r, after.g, after.b);
  return dh.s > 0.85 && hueDistance(dh.h, hue) <= 20 && Math.abs(dh.l - ah.l) <= 0.05;
}

/** Unchanged pixel: RGB scaled by dim (default 0.4), within 2 levels. */
export function isDimmed(diff: Rgba, after: Rgba, dim = 0.4): boolean {
  const close = (got: number, exp: number) => Math.abs(got - Math.round(exp * dim)) <= 2;
  return close(diff.r, after.r) && close(diff.g, after.g) && close(diff.b, after.b);
}

/** Extreme lightness change: hue cannot show, so the pixel stays near the after color and is brighter than a dimmed pixel. */
export function isUndimmed(diff: Rgba, after: Rgba, dim = 0.4): boolean {
  const near = (got: number, exp: number) => Math.abs(got - exp) <= 2;
  const stays = near(diff.r, after.r) && near(diff.g, after.g) && near(diff.b, after.b);
  const dimSum = Math.round(after.r * dim) + Math.round(after.g * dim) + Math.round(after.b * dim);
  return stays && diff.r + diff.g + diff.b > dimSum + 2;
}
