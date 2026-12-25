#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { applyCors, checkAuth, checkRateLimit } from "./auth.js";
import { loadConfig } from "./config.js";
import { loadAllSkills, LOCAL_ONLY_SKILLS } from "./skills.js";
import { registerServerTools } from "./tools.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOGO_RAW_SVG_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/icons/logo.svg";
const LOGO_RAW_PNG_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/icons/logo.png";

function loadLogoAsset(fileName: string): Buffer | null {
  const candidates = [
    path.resolve(__dirname, "../icons", fileName),
    path.resolve(__dirname, "../../icons", fileName),
    path.join("/app/server/icons", fileName),
    path.join("/app/icons", fileName),
  ];
  for (const p of candidates) {
    if (existsSync(p)) return readFileSync(p);
  }
  return null;
}

const config = loadConfig();
const skills = loadAllSkills(config.skillsDir, { webOnly: true });
const logoSvg = loadLogoAsset("logo.svg");
const logoPng = loadLogoAsset("logo.png");
const logoIcons = [
  ...(logoPng ? [{ src: `${config.publicUrl}/logo.png`, mimeType: "image/png", sizes: ["256x256"] }] : []),
  ...(logoSvg ? [{ src: `${config.publicUrl}/logo.svg`, mimeType: "image/svg+xml", sizes: ["any"] }] : []),
  ...(logoSvg ? [{ src: `data:image/svg+xml;base64,${logoSvg.toString("base64")}`, mimeType: "image/svg+xml", sizes: ["any"] }] : []),
  { src: LOGO_RAW_PNG_URL, mimeType: "image/png", sizes: ["256x256"] },
  { src: LOGO_RAW_SVG_URL, mimeType: "image/svg+xml", sizes: ["any"] },
];

function createMcpInstance(): McpServer {
  const mcp = new McpServer({
    name: "fabermcp",
    title: "Faber MCP",
    version: "1.0.0",
    description: `Remote Streamable HTTP MCP gateway exposing ${skills.size} web-accessible Faber skills and stateless tools (local-PC/folder/daemon skills excluded) for Claude, ChatGPT, Gemini, and every Streamable HTTP MCP client.`,
    websiteUrl: "https://github.com/alter-syno/faber-mcp",
    icons: logoIcons,
  });
  registerServerTools(mcp, skills);
  return mcp;
}

const httpServer = http.createServer(async (req, res) => {
  applyCors(req, res, config);

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url || "/", config.publicUrl);

  if (url.pathname === "/logo.svg" || url.pathname === "/favicon.svg") {
    if (logoSvg) {
      res.writeHead(200, { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" });
      res.end(logoSvg);
    } else {
      res.writeHead(302, { Location: LOGO_RAW_SVG_URL });
      res.end();
    }
    return;
  }

  if (url.pathname === "/logo.png" || url.pathname === "/apple-touch-icon.png" || url.pathname === "/favicon.ico") {
    if (logoPng) {
      res.writeHead(200, { "Content-Type": "image/png", "Cache-Control": "public, max-age=86400" });
      res.end(logoPng);
    } else {
      res.writeHead(302, { Location: LOGO_RAW_PNG_URL });
      res.end();
    }
    return;
  }

  if (url.pathname === "/" || url.pathname === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      status: "ok",
      name: "fabermcp",
      version: "1.0.0",
      transport: "streamable-http",
      endpoint: `${config.publicUrl}/mcp`,
      logo: `${config.publicUrl}/logo.svg`,
      logoPng: `${config.publicUrl}/logo.png`,
      authRequired: Boolean(config.bearerToken),
      webOnly: true,
      skillsLoaded: skills.size,
      promptsCount: skills.size,
      excludedLocalSkills: [...LOCAL_ONLY_SKILLS].sort(),
      toolsCount: 14,
      compatibleClients: [
        "Claude Web / Desktop / Code",
        "ChatGPT Web (Custom MCP Server)",
        "Gemini Web / CLI",
        "Cursor, Windsurf, Devin, OpenCode, VS Code Copilot, Cline, Roo Code, Continue, Zed",
        "n8n, Zapier, LangChain, CrewAI & any Streamable HTTP MCP client",
      ],
    }, null, 2));
    return;
  }

  if (url.pathname === "/.well-known/oauth-protected-resource") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      resource: `${config.publicUrl}/mcp`,
      bearer_methods_supported: config.bearerToken ? ["header"] : [],
      scopes_supported: ["mcp:read", "mcp:tools"],
    }, null, 2));
    return;
  }

  if (url.pathname !== "/mcp") {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found. Use POST /mcp for Streamable HTTP MCP or GET /health." }));
    return;
  }

  if (!checkRateLimit(req, config)) {
    res.writeHead(429, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Too many requests." }));
    return;
  }

  if (!checkAuth(req, config)) {
    res.writeHead(401, {
      "Content-Type": "application/json",
      "WWW-Authenticate": 'Bearer realm="fabermcp"',
    });
    res.end(JSON.stringify({ error: "Unauthorized. Provide Authorization: Bearer <FABER_SERVER_TOKEN>." }));
    return;
  }

  try {
    const mcp = createMcpInstance();
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });
    res.on("close", () => {
      transport.close().catch(() => {});
      mcp.close().catch(() => {});
    });
    await mcp.connect(transport);
    await transport.handleRequest(req, res);
  } catch (err) {
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: err instanceof Error ? err.message : "Internal server error" }));
    }
  }
});

httpServer.listen(config.port, "0.0.0.0", () => {
  console.log(`Faber MCP HTTP Gateway running on ${config.publicUrl}`);
  console.log(`  MCP endpoint: ${config.publicUrl}/mcp`);
  console.log(`  Logo: ${config.publicUrl}/logo.svg`);
  console.log(`  Health check: ${config.publicUrl}/health`);
  console.log(`  Web-only skills loaded: ${skills.size} (${LOCAL_ONLY_SKILLS.size} local-PC skills excluded)`);
  console.log(`  Auth required: ${Boolean(config.bearerToken)}`);
});
