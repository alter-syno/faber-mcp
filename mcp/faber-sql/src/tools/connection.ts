import { z } from "zod";
import { type McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { type DatabaseManager } from "../db.js";
import { detectLocalStacks } from "../detect.js";
import { formatToolError, formatToolResult } from "../sql-utils.js";

export function registerConnectionTools(server: McpServer, db: DatabaseManager): void {
  server.tool(
    "detect_servers",
    "Auto-detect installed local MySQL/MariaDB stacks (XAMPP, Laragon, WAMP, MAMP, Homebrew, standalone) and check which ports are currently running.",
    {},
    async () => {
      try {
        const stacks = await detectLocalStacks();
        return formatToolResult({
          platform: process.platform,
          activeConnection: db.getActiveProfile(),
          detectedStacks: stacks,
        });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "test_connection",
    "Ping the active MySQL/MariaDB connection and return server version, current user, active database, and read-only mode status.",
    {},
    async () => {
      try {
        const [row] = await db.query(
          "SELECT VERSION() AS version, USER() AS currentUser, DATABASE() AS currentDatabase, @@hostname AS hostname, @@port AS port, @@datadir AS dataDir, @@version_comment AS serverType"
        );
        return formatToolResult({
          connected: true,
          profile: db.getActiveProfile(),
          readOnly: db.config.readOnly,
          server: row,
        });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "use_connection",
    "Switch or save a MySQL/MariaDB connection profile (e.g., switch between XAMPP, Laragon, WAMP, or a remote server). Tests the connection before activating.",
    {
      name: z.string().optional().describe("Optional profile name to save/reuse (e.g. 'xampp', 'laragon')."),
      host: z.string().optional().describe("Host address (default: 127.0.0.1)."),
      port: z.number().int().min(1).max(65535).optional().describe("TCP port (default: 3306)."),
      user: z.string().optional().describe("Database username (default: root)."),
      password: z.string().optional().describe("Database password (default: empty string for XAMPP/Laragon)."),
      database: z.string().optional().describe("Default database to select (omit to keep current)."),
      socketPath: z.string().optional().describe("Optional Unix socket path (macOS/Linux XAMPP/MAMP)."),
    },
    async (args) => {
      try {
        await db.switchConnection(args);
        const [row] = await db.query("SELECT VERSION() AS version, DATABASE() AS currentDatabase");
        return formatToolResult({
          switched: true,
          activeConnection: db.getActiveProfile(),
          server: row,
        });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "list_profiles",
    "List all saved connection profiles and show which one is currently active.",
    {},
    async () => {
      return formatToolResult({
        profiles: db.listProfiles(),
      });
    }
  );

  server.tool(
    "server_status",
    "Inspect MySQL/MariaDB server status variables, uptime, open connections, charset, SQL mode, or process list.",
    {
      includeProcesses: z.boolean().optional().default(false).describe("Include SHOW FULL PROCESSLIST."),
      filter: z.string().optional().describe("Optional LIKE pattern to filter variables (e.g. 'max_%' or 'innodb_%')."),
    },
    async ({ includeProcesses, filter }) => {
      try {
        const [meta] = await db.query(
          "SELECT VERSION() AS version, @@version_comment AS comment, @@character_set_server AS charset, @@collation_server AS collation, @@sql_mode AS sqlMode, @@max_connections AS maxConnections, @@datadir AS dataDir, @@basedir AS baseDir"
        );
        const uptimeRows = await db.query("SHOW GLOBAL STATUS WHERE Variable_name IN ('Uptime', 'Threads_connected', 'Queries', 'Questions', 'Slow_queries')");
        const result: Record<string, unknown> = {
          info: meta,
          metrics: Object.fromEntries(uptimeRows.map((r) => [String(r.Variable_name), r.Value])),
        };
        if (filter) {
          result.variables = await db.query("SHOW VARIABLES LIKE ?", [filter]);
        }
        if (includeProcesses) {
          result.processes = await db.query("SHOW FULL PROCESSLIST");
        }
        return formatToolResult(result);
      } catch (err) {
        return formatToolError(err);
      }
    }
  );
}
