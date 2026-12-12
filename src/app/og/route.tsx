import { ImageResponse } from "next/og";

export const dynamic = "force-static";

/** Imagen para redes sociales (Open Graph / Twitter), 1200×630. Solo usa textos ya publicados en la web. */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 90px",
          background: "linear-gradient(135deg, #071a2c 0%, #0b2a45 60%, #0e6f78 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, color: "#7fd6dc", display: "flex" }}>
          CONSULTORA AMBIENTAL
        </div>
        <div style={{ fontSize: 150, fontWeight: 800, marginTop: 10, display: "flex" }}>ICTIOS S.A.</div>
        <div style={{ fontSize: 44, marginTop: 16, color: "#dbe8f3", display: "flex" }}>
          Estudios ictícolas y relevamiento de fauna acuática
        </div>
        <div style={{ fontSize: 32, marginTop: 36, color: "#7fd6dc", display: "flex" }}>
          San Rafael, Mendoza, Argentina
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
