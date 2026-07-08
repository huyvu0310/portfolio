import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio-data";

export const alt = `${profile.name} — ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social share card: Night Ops backdrop matching the site's identity. */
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
          background: "linear-gradient(135deg, #0b1017 0%, #0e1c2b 100%)",
          color: "#e8eef6",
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
            color: "#53c7f0",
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
            fontSize: 56,
            fontWeight: 700,
            color: "#8fa3bd",
            marginTop: 8,
          }}
        >
          I keep large systems fast, cheap, and boring.
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 30,
            color: "#f5a524",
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
