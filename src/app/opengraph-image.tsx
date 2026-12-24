import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name}, ${profile.headline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 88, background: "#050507", color: "#f1f4f9", borderLeft: "14px solid #22d3ee" }}>
        <div style={{ fontSize: 104, letterSpacing: -4 }}>{profile.name}</div>
        <div style={{ fontSize: 42, color: "#22d3ee", marginTop: 14 }}>{profile.headline}</div>
        <div style={{ fontSize: 29, color: "#a3adbd", marginTop: 36, lineHeight: 1.45 }}>{profile.subheadline}</div>
      </div>
    ),
    size,
  );
}
