import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const runtime = "edge";
export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "radial-gradient(circle at 75% 30%, #0e3a5c 0%, #0A0F1F 60%)",
          color: "#E2E8F0",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 12, color: "#00E0FF" }}>D-TECH</div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 24, lineHeight: 1.1 }}>Building the future with code.</div>
        <div style={{ display: "flex", fontSize: 32, marginTop: 32, color: "#94a3b8" }}>
          {`${site.owner} · ${site.roles.join(" · ")}`}
        </div>
      </div>
    ),
    size,
  );
}
