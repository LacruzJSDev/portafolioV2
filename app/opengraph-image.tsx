import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";
import { site } from "@/lib/site";

export const dynamic = "force-static";
export const alt = `${profile.name}, ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const host = site.url.replace("https://", "");

// Imagen para compartir con la identidad de Entramaes: crema, terracota y un terminal oscuro.
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#f6f1e8",
          color: "#1a1714",
          borderTop: "14px solid #b5402c",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#5f5850", fontFamily: "monospace" }}>
          <div style={{ width: 16, height: 16, borderRadius: 999, background: "#2f7a4a", display: "flex" }} />
          <span>lacruz@producción · Valencia</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <span style={{ fontSize: 30, color: "#b5402c", fontFamily: "monospace" }}>$ whoami</span>
          <span style={{ fontSize: 96, fontWeight: 700, lineHeight: 1.02, letterSpacing: -2, fontFamily: "serif" }}>
            Juan Carlos Lacruz
          </span>
          <span style={{ fontSize: 38, color: "#5f5850" }}>{profile.role} · QA en Lãberit</span>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 24,
            fontFamily: "monospace",
            background: "#1e1b17",
            color: "#f4efe6",
            padding: "18px 26px",
            borderRadius: 12,
          }}
        >
          <span>
            <span style={{ color: "#eb9c85" }}>$</span>&nbsp;curl {host}/api/v1/profile
          </span>
          <span style={{ color: "#8fd19e" }}>200 OK</span>
        </div>
      </div>
    ),
    size
  );
}
