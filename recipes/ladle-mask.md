# Mask a changing timestamp in Ladle

This [Ladle story](../ladle/recipes/status-clock.stories.jsx) shows a status badge next to the UTC
time. Its `visualtests.mask` metadata targets `[data-clock]`, so the capture paints over just the
timestamp. The badge and its styling remain visible.

Follow the [Ladle browser setup](../README.md#capture-and-preview), then build just this recipe and
preview it as a separate suite.

```sh
pnpm exec ladle build --stories 'ladle/recipes/**/*.stories.jsx' --outDir artifacts/ladle-clock-build
pnpm exec visualtests-capture ladle artifacts/ladle-clock-build --out artifacts/ladle-clock \
  --viewport=desktop=1280x800 --viewport=mobile=390x844
pnpm exec visualtests upload artifacts/ladle-clock --suite ladle-clock --require-sidecars --dry-run --json
```

Open the two PNGs under `artifacts/ladle-clock/stories/`. Both show the badge and a solid block over
the time. Take a second capture a few seconds later and expect the same images. Change the badge
color in the recipe story from `#c8edcf` to `#83b5f4`, rebuild, and capture again. The color change
should be visible at both widths.
