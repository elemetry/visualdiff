import { mkdirSync, writeFileSync } from "node:fs";
import { PNG } from "pngjs";
import { smash, visualDiff } from "@elemetry/visualdiff";

const width = 640;
const height = 360;

function canvas(paint) {
  const image = new PNG({ width, height });
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const [r, g, b] = paint(x, y);
      const i = (y * width + x) * 4;
      image.data[i] = r;
      image.data[i + 1] = g;
      image.data[i + 2] = b;
      image.data[i + 3] = 255;
    }
  }
  return PNG.sync.write(image);
}

function button(x, y, fill, border, borderWidth) {
  return (px, py) => {
    const left = 48;
    const top = 120;
    const w = 180;
    const h = 72;
    const bx = left + x;
    const by = top;
    const inside = px >= bx && px < bx + w && py >= by && py < by + h;
    if (!inside) return [228, 228, 234];
    const edge =
      px < bx + borderWidth ||
      py < by + borderWidth ||
      px >= bx + w - borderWidth ||
      py >= by + h - borderWidth;
    return edge ? border : fill;
  };
}

const before = canvas(button(0, 0, [37, 99, 235], [30, 58, 138], 2));
const after = canvas(button(10, 0, [22, 163, 74], [20, 83, 45], 6));

mkdirSync(new URL("./out", import.meta.url), { recursive: true });
const out = (name) => new URL(`./out/${name}`, import.meta.url);

writeFileSync(out("before.png"), before);
writeFileSync(out("after.png"), after);
writeFileSync(out("diff.png"), visualDiff(before, after));
writeFileSync(out("compare.gif"), smash(before, after));

console.log("Wrote demo/out from @elemetry/visualdiff@0.1.0");
