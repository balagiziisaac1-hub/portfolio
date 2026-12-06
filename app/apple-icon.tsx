import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#111111",
          color: "#fdb515",
          fontSize: 92,
          fontWeight: 700,
          letterSpacing: 2,
        }}
      >
        IB
        <div style={{ width: 110, height: 10, borderRadius: 5, background: "#fdb515", marginTop: 4 }} />
      </div>
    ),
    size,
  );
}
