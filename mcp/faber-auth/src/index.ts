#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-auth/icons/logo.svg";

function jsonResult(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function loadIcons() {
  try {
    const svg = readFileSync(new URL("../icons/logo.svg", import.meta.url));
    return [
      { src: `data:image/svg+xml;base64,${svg.toString("base64")}`, mimeType: "image/svg+xml", sizes: ["any"] },
      { src: LOGO_URL, mimeType: "image/svg+xml", sizes: ["any"] },
    ];
  } catch { return [{ src: LOGO_URL, mimeType: "image/svg+xml", sizes: ["any"] }]; }
}

export function decodeJwt(token: string): { header: unknown; payload: Record<string, unknown>; expired: boolean | null; expiresAt: string | null } {
  const parts = token.replace(/^Bearer\s+/i, "").trim().split(".");
  if (parts.length < 2) throw new Error("Invalid JWT format (expected header.payload.signature).");
  const header = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8"));
  const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8")) as Record<string, unknown>;
  const exp = typeof payload.exp === "number" ? payload.exp : null;
  return {
    header,
    payload,
    expired: exp !== null ? Date.now() / 1000 >= exp : null,
    expiresAt: exp !== null ? new Date(exp * 1000).toISOString() : null,
  };
}

export function auditCookieHeader(setCookie: string): { name: string; httpOnly: boolean; secure: boolean; sameSite: string | null; warnings: string[] } {
  const parts = setCookie.split(";").map((p) => p.trim());
  const name = parts[0]?.split("=")[0] || "";
  const lower = parts.slice(1).map((p) => p.toLowerCase());
  const httpOnly = lower.includes("httponly");
  const secure = lower.includes("secure");
  const ss = parts.find((p) => /^samesite=/i.test(p))?.split("=")[1] || null;
  const warnings: string[] = [];
  if (!httpOnly) warnings.push("Missing HttpOnly flag (readable by JS).");
  if (!secure) warnings.push("Missing Secure flag (sent over plain HTTP).");
  if (!ss) warnings.push("Missing SameSite attribute (Lax/Strict/None).");
  return { name, httpOnly, secure, sameSite: ss, warnings };
}

const server = new McpServer({
  name: "faber-auth",
  title: "Faber Auth",
  version: "1.0.0",
  description: "Local JWT decoder, expiry checker, Set-Cookie flag auditor, and CORS preflight inspector.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-auth",
  icons: loadIcons(),
});

server.tool("jwt_decode", "Decode a JWT header and payload without verifying or exposing signing secrets.", {
  token: z.string(),
}, async ({ token }) => jsonResult(decodeJwt(token)));

server.tool("cookie_audit", "Audit a Set-Cookie header for HttpOnly, Secure, and SameSite security flags.", {
  setCookie: z.string(),
}, async ({ setCookie }) => jsonResult(auditCookieHeader(setCookie)));

server.tool("cors_check", "Send an OPTIONS preflight request to a local endpoint and inspect CORS response headers.", {
  url: z.string(),
  origin: z.string().default("http://localhost:3000"),
  method: z.string().default("POST"),
}, async ({ url, origin, method }) => {
  const target = new URL(url);
  if (!["127.0.0.1", "localhost", "::1"].includes(target.hostname)) {
    return jsonResult({ error: "cors_check only targets local URLs by default." });
  }
  const res = await fetch(target, {
    method: "OPTIONS",
    headers: { Origin: origin, "Access-Control-Request-Method": method },
    signal: AbortSignal.timeout(5000),
  });
  return jsonResult({
    status: res.status,
    allowOrigin: res.headers.get("access-control-allow-origin"),
    allowMethods: res.headers.get("access-control-allow-methods"),
    allowHeaders: res.headers.get("access-control-allow-headers"),
    allowCredentials: res.headers.get("access-control-allow-credentials"),
  });
});

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
