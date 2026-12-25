#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { applyCors, checkAuth, checkRateLimit } from "./auth.js";
import { loadConfig } from "./config.js";
import { loadAllSkills, LOCAL_ONLY_SKILLS, type SkillMeta } from "./skills.js";
import { getScopedToolNames, registerHubTools, registerScopedSkillTools } from "./tools.js";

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
const downloadsDir = [
  path.resolve(__dirname, "../downloads"),
  "/app/server/downloads",
].find((p) => existsSync(p)) || path.resolve(__dirname, "../downloads");
const logoIcons = [
  ...(logoPng ? [{ src: `${config.publicUrl}/logo.png`, mimeType: "image/png", sizes: ["256x256"] }] : []),
  ...(logoSvg ? [{ src: `${config.publicUrl}/logo.svg`, mimeType: "image/svg+xml", sizes: ["any"] }] : []),
  ...(logoSvg ? [{ src: `data:image/svg+xml;base64,${logoSvg.toString("base64")}`, mimeType: "image/svg+xml", sizes: ["any"] }] : []),
  { src: LOGO_RAW_PNG_URL, mimeType: "image/png", sizes: ["256x256"] },
  { src: LOGO_RAW_SVG_URL, mimeType: "image/svg+xml", sizes: ["any"] },
];

function createHubMcpInstance(): McpServer {
  const mcp = new McpServer({
    name: "fabermcp",
    title: "Faber MCP",
    version: "1.1.0",
    description: `Clean web-only Streamable HTTP MCP hub exposing 3 strict skill-router tools and ${skills.size} Faber MCP prompts. Use /mcp/<skill-name> for isolated single-skill endpoints.`,
    websiteUrl: "https://github.com/alter-syno/faber-mcp",
    icons: logoIcons,
  });
  registerHubTools(mcp, skills);
  return mcp;
}

function createScopedMcpInstance(skill: SkillMeta): McpServer {
  const mcp = new McpServer({
    name: skill.name,
    title: `Faber MCP — ${skill.name}`,
    version: "1.1.0",
    description: `Isolated MCP endpoint for ${skill.name}: ${skill.description}`,
    websiteUrl: "https://github.com/alter-syno/faber-mcp",
    icons: logoIcons,
  });
  registerScopedSkillTools(mcp, skill);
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

  if (url.pathname.startsWith("/downloads/")) {
    const fileName = path.basename(decodeURIComponent(url.pathname.slice("/downloads/".length)));
    if (!/^[a-z0-9-]+\.zip$/i.test(fileName)) {
      res.writeHead(400, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Invalid zip file name." }));
      return;
    }
    const zipPath = path.join(downloadsDir, fileName);
    if (!existsSync(zipPath)) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: `Archive '${fileName}' not found.` }));
      return;
    }
    const data = readFileSync(zipPath);
    res.writeHead(200, {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${fileName}"`,
      "Content-Length": data.length,
      "Cache-Control": "public, max-age=3600",
    });
    res.end(data);
    return;
  }

  if (url.pathname === "/skills") {
    const list = [...skills.values()]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((s) => ({
        name: s.name,
        description: s.description,
        endpoint: `${config.publicUrl}/mcp/${s.name}`,
        downloadUrl: `${config.publicUrl}/downloads/${s.name}.zip`,
        tools: getScopedToolNames(s.name),
      }));
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      scope: "web-only",
      count: list.length,
      hubEndpoint: `${config.publicUrl}/mcp`,
      bundleDownloadUrl: `${config.publicUrl}/downloads/faber-web-skills.zip`,
      skills: list,
    }, null, 2));
    return;
  }

  if (url.pathname === "/" || url.pathname === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      status: "ok",
      name: "fabermcp",
      version: "1.1.0",
      transport: "streamable-http",
      endpoint: `${config.publicUrl}/mcp`,
      skillsDirectory: `${config.publicUrl}/skills`,
      bundleDownloadUrl: `${config.publicUrl}/downloads/faber-web-skills.zip`,
      scopedEndpointPattern: `${config.publicUrl}/mcp/<skill-name>`,
      logo: `${config.publicUrl}/logo.svg`,
      logoPng: `${config.publicUrl}/logo.png`,
      authRequired: Boolean(config.bearerToken),
      webOnly: true,
      skillsLoaded: skills.size,
      promptsCount: skills.size,
      hubToolsCount: 3,
      excludedLocalSkills: [...LOCAL_ONLY_SKILLS].sort(),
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

  const isHub = url.pathname === "/mcp";
  const scopedMatch = url.pathname.match(/^\/mcp\/([^/]+)$/);
  if (!isHub && !scopedMatch) {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found. Use /mcp (hub), /mcp/<skill-name> (isolated skill), /skills, or /health." }));
    return;
  }

  let scopedSkill: SkillMeta | undefined;
  if (scopedMatch) {
    const requested = decodeURIComponent(scopedMatch[1]);
    scopedSkill = skills.get(requested);
    if (!scopedSkill) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({
        error: `Skill '${requested}' is not available on the web gateway.`,
        hint: `GET ${config.publicUrl}/skills for all ${skills.size} web-accessible per-skill MCP endpoints.`,
      }));
      return;
    }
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
    const mcp = scopedSkill ? createScopedMcpInstance(scopedSkill) : createHubMcpInstance();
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
  console.log(`  Hub MCP endpoint: ${config.publicUrl}/mcp (3 strict router tools + ${skills.size} prompts)`);
  console.log(`  Per-skill endpoints: ${config.publicUrl}/mcp/<skill-name>`);
  console.log(`  Skills directory: ${config.publicUrl}/skills`);
  console.log(`  Logo (SVG / PNG): ${config.publicUrl}/logo.svg | ${config.publicUrl}/logo.png`);
  console.log(`  Health check: ${config.publicUrl}/health`);
  console.log(`  Web-only skills loaded: ${skills.size} (${LOCAL_ONLY_SKILLS.size} local-PC skills excluded)`);
  console.log(`  Auth required: ${Boolean(config.bearerToken)}`);
});
