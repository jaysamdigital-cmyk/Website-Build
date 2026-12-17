/* JASPA brand geometry, exported from the logo exploration (D15 with F1 bridging diamonds).
   Cap height 100. Letters use currentColor; diamonds are a frame (var(--gem), volt on dark, ink on light) with a volt core. */
export const WORD = {"w": 454, "rects": [[40.0, 0.0, 26.0, 68.0], [27.8, 0.0, 38.2, 26.0], [86.0, 0.0, 24.0, 100.0], [142.0, 0.0, 24.0, 100.0], [75.0, 0.0, 91.0, 24.0], [186.0, 0.0, 72.0, 24.0], [186.0, 0.0, 24.0, 62.0], [186.0, 38.0, 72.0, 24.0], [234.0, 38.0, 24.0, 62.0], [186.0, 76.0, 72.0, 24.0], [278.0, 0.0, 24.0, 100.0], [267.0, 0.0, 87.0, 24.0], [330.0, 0.0, 24.0, 70.0], [278.0, 46.0, 76.0, 24.0], [374.0, 0.0, 24.0, 100.0], [430.0, 0.0, 24.0, 100.0], [363.0, 0.0, 91.0, 24.0]], "strokes": [["M53 67A20 20 0 0 1 13 67", 26.0]], "frames": [[6.5, 13.0, 15.6], [126.0, 62.0, 16.0], [414.0, 62.0, 16.0]], "cores": [[6.5, 13.0, 7.0], [126.0, 62.0, 6.4], [414.0, 62.0, 6.4]]} as const;

/* the 16.8 J mark with its diamond, in a 200 unit box */
export const MARK = {
  rects: [[106, 36, 34, 92], [90, 36, 50, 34]],
  bowl: "M123 124A26 26 0 0 1 71 124",
  stroke: 34,
  gem: [62.5, 53, 20.4],
} as const;

export const gemPath = (cx: number, cy: number, r: number) => `M${cx} ${cy - r}L${cx + r} ${cy}L${cx} ${cy + r}L${cx - r} ${cy}Z`;
