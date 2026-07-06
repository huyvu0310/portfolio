import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio-data";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card: warm-dark backdrop matching the site's identity. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #14100e 0%, #241812 100%)",
          color: "#f5efea",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 28,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#ff8a2b",
          }}
        >
          Senior Software Engineer · Former Technical Lead
        </div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 700, marginTop: 24 }}>
          {profile.name}
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 700,
            color: "#ff7338",
            marginTop: 8,
          }}
        >
          Built for scale.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            color: "#a89f99",
            marginTop: 40,
            maxWidth: 900,
          }}
        >
          Node.js · NestJS · React · AWS · Microservices · Serverless
        </div>
      </div>
    ),
    size
  );
}
