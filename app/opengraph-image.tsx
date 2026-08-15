import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * The card that renders when the site is shared in Slack, LinkedIn, WhatsApp or
 * X. Generated rather than hand-designed so it can never drift out of sync with
 * the name, role and availability line in content/site.ts.
 */
export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0c",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#4ade80",
            }}
          />
          <div style={{ fontSize: 24, color: "#9a9aa5" }}>
            {site.availability}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 88,
              fontWeight: 700,
              color: "#ededf0",
              letterSpacing: "-0.03em",
            }}
          >
            {site.name}
          </div>
          <div style={{ fontSize: 40, color: "#a5b4fc", marginTop: 8 }}>
            {site.role}
          </div>
          <div
            style={{
              fontSize: 27,
              color: "#9a9aa5",
              marginTop: 28,
              maxWidth: 900,
              lineHeight: 1.45,
            }}
          >
            {site.tagline}
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 22, color: "#6d6d78" }}>
          github.com/tosoham
        </div>
      </div>
    ),
    size,
  );
}
