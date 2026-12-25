#!/usr/bin/env node
import http from "node:http";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { z } from "zod";
import { loadTeacherSkills } from "./skills.js";
import { registerTeacherTools } from "./tools.js";

function parseMode(): "stdio" | "http" {
  const arg = process.argv.find((a) => a.startsWith("--mode="));
  const raw = (arg?.split("=")[1] || process.env.FABER_TEACHER_MODE || "stdio").toLowerCase();
  return raw === "http" ? "http" : "stdio";
}

function createServer(mode: "stdio" | "http"): McpServer {
  const skills = loadTeacherSkills();
  const server = new McpServer({
    name: "faber-teacher",
    title: "Faber Teacher",
    version: "1.0.0",
    description:
      mode === "stdio"
        ? "Local Faber Teacher MCP server for lesson plans, code examples, slides, grading, Set A/B activities, attendance, and worksheet checking."
        : "Remote Streamable HTTP Faber Teacher MCP server (no local file access).",
  });

  registerTeacherTools(server, mode);

  server.tool(
    "list_skills",
    "List all 6 standalone Faber Teacher skills.",
    {},
    async () => ({
      content: [
        {
          type: "text" as const,
          text: JSON.stringify(
            { mode, count: skills.size, skills: [...skills.values()].map((s) => ({ name: s.name, description: s.description })) },
            null,
            2,
          ),
        },
      ],
    }),
  );

  server.tool(
    "get_skill",
    "Read the full SKILL.md instructions for a Faber Teacher skill by name.",
    { name: z.string() },
    async ({ name }) => {
      const skill = skills.get(name.trim());
      if (!skill) {
        return { content: [{ type: "text" as const, text: JSON.stringify({ error: `Skill '${name}' not found.` }) }] };
      }
      return { content: [{ type: "text" as const, text: skill.content }] };
    },
  );

  return server;
}

async function main(): Promise<void> {
  const mode = parseMode();
  if (mode === "stdio") {
    const server = createServer("stdio");
    await server.connect(new StdioServerTransport());
    return;
  }

  const port = Math.max(1, Math.min(65535, Number(process.env.PORT || 3461)));
  const skills = loadTeacherSkills();
  const httpServer = http.createServer(async (req, res) => {
    res.setHeader("Access-Control-Allow-Origin", process.env.ALLOWED_ORIGINS || "*");
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,DELETE,OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type,Authorization,Mcp-Session-Id");
    if (req.method === "OPTIONS") {
      res.writeHead(204);
      res.end();
      return;
    }

    const url = new URL(req.url || "/", `http://127.0.0.1:${port}`);
    if (url.pathname === "/" || url.pathname === "/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ status: "ok", name: "faber-teacher", mode: "http", skillsLoaded: skills.size, endpoint: "/mcp" }, null, 2));
      return;
    }
    if (url.pathname !== "/mcp") {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "Not found. Use /mcp or /health." }));
      return;
    }

    try {
      const mcp = createServer("http");
      const transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined });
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

  httpServer.listen(port, "0.0.0.0", () => {
    console.log(`Faber Teacher MCP (http) running on http://127.0.0.1:${port}/mcp`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
