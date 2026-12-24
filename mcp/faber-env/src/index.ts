#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { loadConfig } from "./config.js";
import { registerEnvTools } from "./tools/env.js";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-env/icons/logo.svg";

function loadServerIcons() {
  try {
    const svg = readFileSync(new URL("../icons/logo.svg", import.meta.url));
    const dataUri = `data:image/svg+xml;base64,${svg.toString("base64")}`;
    return [
      { src: dataUri, mimeType: "image/svg+xml", sizes: ["any"] },
      { src: LOGO_URL, mimeType: "image/svg+xml", sizes: ["any"] },
    ];
  } catch {
    return [{ src: LOGO_URL, mimeType: "image/svg+xml", sizes: ["any"] }];
  }
}

const config = loadConfig();

const server = new McpServer({
  name: "faber-env",
  title: "Faber Env",
  version: "1.0.0",
  description: "Safe local .env & secrets manager MCP server with masked reads, diff, sync, code audit, and .gitignore checks.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-env",
  icons: loadServerIcons(),
});

registerEnvTools(server, config);

const transport = new StdioServerTransport();
await server.connect(transport);
