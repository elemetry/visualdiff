# @elemetry/visualdiff

Compare two screenshots. Changed pixels keep their lightness and shift to one hue. Everything else is dimmed, so the edit is obvious and the layout stays readable.

```ts
import { smash, visualDiff } from "@elemetry/visualdiff";

const diffPng = visualDiff("before.png", "after.png");
const stripGif = smash("before.png", "after.png");
```

`visualDiff` returns a PNG. `smash` returns one GIF with before, after, and the diff side by side.

Each argument can be a PNG file path, a PNG `Buffer`, or decoded pixels `{ width, height, data }`. The two images must be the same size.

## Options

| Option | Default | What it does |
| --- | --- | --- |
| `hue` | `"red"` | Highlight color: `"red"`, `"purple"`, or `"blue"`. |
| `hueDegrees` | | Hue in degrees, 0–360. Overrides `hue`. |
| `dim` | `0.4` | Unchanged pixels are multiplied by this. Lower is darker. |
| `threshold` | `0` | Per-channel delta still treated as unchanged. Raise it to ignore compression noise. |
| `feather` | `22` | Channel delta at which a change reaches full hue. Smaller deltas fade in, so antialiased edges stay soft. |
| `saturation` | `1` | Saturation of a fully highlighted pixel, from 0 to 1. |

```ts
visualDiff(before, after, { hue: "purple", dim: 0.35, threshold: 8 });
```

## Lower-level helpers

`diffPixels` works on RGBA buffers. `diffPng` and `comparisonGif` take PNG buffers directly.
