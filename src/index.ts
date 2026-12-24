#!/usr/bin/env node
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

const config = loadConfig();
const db = new DatabaseManager(config);

const server = new McpServer({
  name: "faber-sql",
  version: "1.0.0",
});

registerConnectionTools(server, db);
registerDatabaseTools(server, db);
registerSchemaTools(server, db);
registerQueryTools(server, db);
registerFileTools(server, db);
registerTransferTools(server, db);

const transport = new StdioServerTransport();

async function shutdown(): Promise<void> {
  await db.close().catch(() => {});
  process.exit(0);
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

await server.connect(transport);
