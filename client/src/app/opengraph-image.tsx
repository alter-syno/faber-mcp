import { ImageResponse } from "next/og";

export const alt = "Faber MCP — AI Skills & MCP Server Library";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#141413",
          color: "#f3f2ee",
          padding: "72px 80px",
          fontFamily: "system-ui, sans-serif",
          border: "1px solid #2e2d2a",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "#111113",
              border: "2px solid #27272a",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                width: 14,
                height: 14,
                background: "#e11d48",
                transform: "rotate(45deg)",
              }}
            />
          </div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700, letterSpacing: "-0.02em" }}>
            Faber MCP
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: 960,
            }}
          >
            Skills &amp; MCP servers for every AI agent.
          </div>
          <div style={{ fontSize: 28, color: "#b8b5ab", maxWidth: 860 }}>
            44 local skills · 32 web-accessible skills · 29 zero-config MCP servers
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #2e2d2a",
            paddingTop: 28,
            fontSize: 22,
            color: "#8b887f",
          }}
        >
          <div>fabermcp.vercel.app</div>
          <div style={{ color: "#fda4af" }}>Antigravity · Claude · Cursor · Gemini · Codex</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
