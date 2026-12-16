import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// The little icon in the browser tab
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0E1424",
          color: "#7CC4FF",
          fontSize: 17,
          fontWeight: 700,
          borderRadius: 8,
        }}
      >
        MH
      </div>
    ),
    size
  );
}
