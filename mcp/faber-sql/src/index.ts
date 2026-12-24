#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { loadConfig } from "./config.js";
import { DatabaseManager } from "./db.js";
import { registerConnectionTools } from "./tools/connection.js";
import { registerDatabaseTools } from "./tools/database.js";
import { registerSchemaTools } from "./tools/schema.js";
import { registerQueryTools } from "./tools/query.js";
import { registerFileTools } from "./tools/files.js";
import { registerTransferTools } from "./tools/transfer.js";
import { registerMultiSqlTools } from "./tools/multi-sql.js";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-sql/icons/logo.svg";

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
const db = new DatabaseManager(config);

const server = new McpServer({
  name: "faber-sql",
  title: "Faber SQL",
  version: "2.0.0",
  description: "Universal local SQL MCP server (MySQL, MariaDB, PostgreSQL & SQLite).",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-sql",
  icons: loadServerIcons(),
});

registerConnectionTools(server, db);
registerDatabaseTools(server, db);
registerSchemaTools(server, db);
registerQueryTools(server, db);
registerFileTools(server, db);
registerTransferTools(server, db);
registerMultiSqlTools(server, config);

const transport = new StdioServerTransport();

async function shutdown(): Promise<void> {
  await db.close().catch(() => {});
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

await server.connect(transport);
