import { ImageResponse } from "next/og";
import { WORD, gemPath } from "@/components/ui/brand";

// the wordmark as an SVG image: bone letters, solid volt diamonds (volt sits on ink here)
const wordSvg = () => {
  const b = "#f2efe9", v = "#d4ff3a";
  const body = [
    ...WORD.rects.map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${b}"/>`),
    ...WORD.strokes.map(([d, sw]) => `<path d="${d}" fill="none" stroke="${b}" stroke-width="${sw}"/>`),
    ...WORD.frames.map(([cx, cy, r]) => `<path d="${gemPath(cx, cy, r)}" fill="${v}"/>`),
  ].join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-10 -4 ${WORD.w + 12} 108">${body}</svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
};

export const alt = "JASPA Creative. Great brands don't start loud. They start right.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0b0b0c", color: "#f2efe9" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={wordSvg()} width={330} height={Math.round((330 * 108) / (WORD.w + 12))} alt="" />
          <div style={{ fontSize: 22, letterSpacing: 26, paddingLeft: 9 }}>CREATIVE</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.02 }}>
          <span>Great brands don&apos;t start loud.</span>
          <span style={{ color: "#d4ff3a" }}>They start right.</span>
        </div>
        <div style={{ height: 4, width: "100%", background: "linear-gradient(90deg, #ff3b1f, #00f0ff, #ffb547, #cff5e7, #d4ff3a)" }} />
      </div>
    ),
    size,
  );
}
