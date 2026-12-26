import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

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
          borderRadius: 18,
          border: "5px solid #0d1b33",
          background: "#8ec5ff",
          color: "#0d1b33",
          fontSize: 44,
          fontWeight: 800,
        }}
      >
        Ö
      </div>
    ),
    size
  );
}
