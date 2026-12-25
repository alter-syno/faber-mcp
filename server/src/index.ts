#!/usr/bin/env node
import http from "node:http";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { applyCors, checkAuth, checkRateLimit } from "./auth.js";
import { loadConfig } from "./config.js";
import { loadAllSkills } from "./skills.js";
import { registerServerTools } from "./tools.js";

const config = loadConfig();
const skills = loadAllSkills(config.skillsDir);

function createMcpInstance(): McpServer {
  const mcp = new McpServer({
    name: "faber-mcp-server",
    title: "Faber MCP Gateway",
    version: "1.0.0",
    description: "Remote Streamable HTTP MCP gateway exposing all 44 Faber skills and cloud-safe Faber MCP tools for Claude, ChatGPT, Gemini, and every Streamable HTTP MCP client.",
    websiteUrl: "https://github.com/alter-syno/faber-mcp",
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

  if (url.pathname === "/" || url.pathname === "/health") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      status: "ok",
      name: "faber-mcp-server",
      version: "1.0.0",
      transport: "streamable-http",
      endpoint: `${config.publicUrl}/mcp`,
      authRequired: Boolean(config.bearerToken),
      skillsLoaded: skills.size,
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
      "WWW-Authenticate": 'Bearer realm="faber-mcp"',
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
  console.log(`  Health check: ${config.publicUrl}/health`);
  console.log(`  Skills loaded: ${skills.size}`);
  console.log(`  Auth required: ${Boolean(config.bearerToken)}`);
});
