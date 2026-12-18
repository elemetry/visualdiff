import { PNG } from "pngjs";
import { diffPixels, type DiffOptions } from "./diff.js";

export function decodePng(buf: Buffer): { width: number; height: number; data: Uint8ClampedArray } {
  const png = PNG.sync.read(buf);
  return {
    width: png.width,
    height: png.height,
    data: new Uint8ClampedArray(png.data),
  };
}

export function encodePng(width: number, height: number, data: Uint8ClampedArray): Buffer {
  const png = new PNG({ width, height });
  png.data = Buffer.from(data);
  return PNG.sync.write(png);
}

export function diffPng(beforePng: Buffer, afterPng: Buffer, options?: DiffOptions): Buffer {
  const before = decodePng(beforePng);
  const after = decodePng(afterPng);
  if (before.width !== after.width || before.height !== after.height) {
    throw new Error(
      `Size mismatch ${before.width}x${before.height} vs ${after.width}x${after.height}`,
    );
  }
  const diff = diffPixels(before.data, after.data, before.width, before.height, options);
  return encodePng(before.width, before.height, diff);
}
