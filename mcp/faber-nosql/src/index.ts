#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { loadConfig } from "./config.js";
import { MongoManager } from "./mongo-client.js";
import { registerMongoTools } from "./tools/mongo.js";
import { registerNoSqlTools } from "./tools/nosql.js";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-nosql/icons/logo.svg";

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
const mongo = new MongoManager(config);

const server = new McpServer({
  name: "faber-nosql",
  title: "Faber NoSQL",
  version: "2.0.0",
  description: "Universal local NoSQL MCP server — full MongoDB Compass & mongosh tools, Redis/Valkey RESP client, and local JSON document/KV store.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-nosql",
  icons: loadServerIcons(),
});

registerNoSqlTools(server, config);
registerMongoTools(server, mongo);

const transport = new StdioServerTransport();

async function shutdown(): Promise<void> {
  await mongo.close().catch(() => {});
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

await server.connect(transport);
