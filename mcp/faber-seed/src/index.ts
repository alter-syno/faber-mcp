#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { loadConfig } from "./config.js";
import { registerSeedTools } from "./tools/seed.js";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-seed/icons/logo.svg";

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
  name: "faber-seed",
  title: "Faber Seed",
  version: "1.0.0",
  description: "Local DB backup, snapshot, diff, anonymization & deterministic fake data seeder MCP server.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-seed",
  icons: loadServerIcons(),
});

registerSeedTools(server, config);

const transport = new StdioServerTransport();
await server.connect(transport);
