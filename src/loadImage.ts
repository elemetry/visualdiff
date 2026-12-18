import { readFileSync } from "node:fs";
import { decodePng } from "./png.js";

export interface RawImage {
  width: number;
  height: number;
  data: Uint8ClampedArray;
}

/** A PNG buffer, a path to a PNG file, or decoded RGBA pixels. */
export type ImageInput = Buffer | Uint8Array | string | RawImage;

export function loadImage(input: ImageInput): RawImage {
  if (typeof input === "string") {
    return decodePng(readFileSync(input));
  }
  if (isRawImage(input)) {
    const data =
      input.data instanceof Uint8ClampedArray ? input.data : new Uint8ClampedArray(input.data);
    const expected = input.width * input.height * 4;
    if (data.length !== expected) {
      throw new Error(`Buffer length ${data.length} does not match ${input.width}x${input.height}`);
    }
    return { width: input.width, height: input.height, data };
  }
  return decodePng(Buffer.from(input));
}

function isRawImage(input: ImageInput): input is RawImage {
  return typeof input === "object" && input !== null && "width" in input && "height" in input && "data" in input;
}
