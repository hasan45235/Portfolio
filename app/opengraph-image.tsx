import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The picture shown when your link is shared on LinkedIn, WhatsApp, X, etc.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          color: "#E8ECF5",
          backgroundColor: "#0E1424",
          backgroundImage:
            "radial-gradient(circle at 88% 12%, rgba(124,196,255,0.28), rgba(14,20,36,0) 55%)",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, color: "#8B95B0" }}>
          GET /api/hasan &nbsp;200 OK
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 108, fontWeight: 700, lineHeight: 1.02 }}>
            {site.name}
          </div>
          <div style={{ display: "flex", fontSize: 44, marginTop: 20, color: "#7CC4FF" }}>
            {site.role}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#FFC857" }}>
          {site.stackShort.join("  /  ")}
        </div>
      </div>
    ),
    size
  );
}
