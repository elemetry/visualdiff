export { visualDiff as default, smash, visualDiff, visualDiffDefaults } from "./api.js";
export type { VisualDiffOptions } from "./api.js";
export type { ImageInput, RawImage } from "./loadImage.js";
export { hslToRgb, rgbToHsl, type HSL, type RGB } from "./color.js";
export { diffPixels, HUE_DEGREES, type DiffHue, type DiffOptions } from "./diff.js";
export { decodePng, diffPng, encodePng } from "./png.js";
export { encodeGif } from "./gif.js";
export { comparisonGif, stitchHorizontal } from "./compare.js";
