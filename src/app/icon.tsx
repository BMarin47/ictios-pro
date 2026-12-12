import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Favicon: inicial de Ictios sobre el azul institucional. */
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
          background: "#0b2a45",
          color: "#7fd6dc",
          fontSize: 44,
          fontWeight: 800,
          borderRadius: 14,
        }}
      >
        I
      </div>
    ),
    size,
  );
}
