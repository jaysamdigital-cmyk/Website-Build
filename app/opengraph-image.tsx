import { ImageResponse } from "next/og";

export const alt = "JASPA Creative. Great brands don't start loud. They start right.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0b0b0c", color: "#f2efe9" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 34, letterSpacing: 4 }}>
          <div style={{ width: 22, height: 22, background: "#d4ff3a", transform: "rotate(45deg)" }} />JASPA CREATIVE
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
