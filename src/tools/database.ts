import { z } from "zod";
import { type McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { type DatabaseManager } from "../db.js";
import { assertWritable } from "../config.js";
import { escapeId, formatToolError, formatToolResult } from "../sql-utils.js";

export function registerDatabaseTools(server: McpServer, db: DatabaseManager): void {
  server.tool(
    "list_databases",
    "List all databases (schemas) on the connected MySQL/MariaDB server along with table counts and sizes.",
    {
      includeSystem: z
        .boolean()
        .optional()
        .default(false)
        .describe("Include system schemas (information_schema, mysql, performance_schema, sys)."),
    },
    async ({ includeSystem }) => {
      try {
        const systemDbs = ["information_schema", "mysql", "performance_schema", "sys"];
        const whereClause = includeSystem
          ? ""
          : `WHERE s.SCHEMA_NAME NOT IN (${systemDbs.map(() => "?").join(", ")})`;
        const rows = await db.query(
          `SELECT
             s.SCHEMA_NAME AS name,
             s.DEFAULT_CHARACTER_SET_NAME AS charset,
             s.DEFAULT_COLLATION_NAME AS collation,
             COUNT(t.TABLE_NAME) AS tableCount,
             ROUND(IFNULL(SUM(t.DATA_LENGTH + t.INDEX_LENGTH), 0) / 1024 / 1024, 3) AS sizeMB
           FROM information_schema.SCHEMATA s
           LEFT JOIN information_schema.TABLES t ON t.TABLE_SCHEMA = s.SCHEMA_NAME
           ${whereClause}
           GROUP BY s.SCHEMA_NAME, s.DEFAULT_CHARACTER_SET_NAME, s.DEFAULT_COLLATION_NAME
           ORDER BY s.SCHEMA_NAME`,
          includeSystem ? [] : systemDbs
        );
        return formatToolResult({
          activeDatabase: db.getActiveProfile().database ?? null,
          count: rows.length,
          databases: rows,
        });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "create_database",
    "Create a new MySQL/MariaDB database (schema).",
    {
      name: z.string().min(1).describe("Database name."),
      charset: z.string().optional().default("utf8mb4").describe("Character set (default: utf8mb4)."),
      collation: z.string().optional().default("utf8mb4_unicode_ci").describe("Collation (default: utf8mb4_unicode_ci)."),
      ifNotExists: z.boolean().optional().default(true).describe("Add IF NOT EXISTS (default: true)."),
      useAfterCreate: z.boolean().optional().default(false).describe("Switch active database to the new database."),
    },
    async ({ name, charset, collation, ifNotExists, useAfterCreate }) => {
      try {
        const sql = `CREATE DATABASE ${ifNotExists ? "IF NOT EXISTS " : ""}${escapeId(name)} CHARACTER SET ${escapeId(charset).replace(/`/g, "")} COLLATE ${escapeId(collation).replace(/`/g, "")}`;
        assertWritable(db.config, sql);
        await db.query(sql);
        if (useAfterCreate) {
          await db.setActiveDatabase(name);
        }
        return formatToolResult({ created: true, database: name, charset, collation, active: useAfterCreate });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "alter_database",
    "Change character set or collation of an existing database.",
    {
      name: z.string().min(1).describe("Database name."),
      charset: z.string().optional().describe("New character set (e.g. utf8mb4)."),
      collation: z.string().optional().describe("New collation (e.g. utf8mb4_unicode_ci)."),
    },
    async ({ name, charset, collation }) => {
      try {
        if (!charset && !collation) {
          throw new Error("Provide at least one of 'charset' or 'collation'.");
        }
        const parts = [`ALTER DATABASE ${escapeId(name)}`];
        if (charset) parts.push(`CHARACTER SET ${charset.replace(/[^a-zA-Z0-9_]/g, "")}`);
        if (collation) parts.push(`COLLATE ${collation.replace(/[^a-zA-Z0-9_]/g, "")}`);
        const sql = parts.join(" ");
        assertWritable(db.config, sql);
        await db.query(sql);
        return formatToolResult({ altered: true, database: name, sql });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "drop_database",
    "Drop (permanently delete) a database and all of its tables/data.",
    {
      name: z.string().min(1).describe("Database name to drop."),
      ifExists: z.boolean().optional().default(true).describe("Add IF EXISTS (default: true)."),
    },
    async ({ name, ifExists }) => {
      try {
        const sql = `DROP DATABASE ${ifExists ? "IF EXISTS " : ""}${escapeId(name)}`;
        assertWritable(db.config, sql);
        await db.query(sql);
        if (db.getActiveProfile().database === name) {
          await db.setActiveDatabase(undefined);
        }
        return formatToolResult({ dropped: true, database: name });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "use_database",
    "Switch the active default database for subsequent queries and CRUD operations.",
    {
      name: z.string().min(1).describe("Database name to switch to."),
    },
    async ({ name }) => {
      try {
        await db.setActiveDatabase(name);
        return formatToolResult({ activeDatabase: name });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "database_info",
    "Get detailed summary of a database: tables, views, triggers, routines, total rows, and size in MB.",
    {
      database: z.string().optional().describe("Database name (defaults to active database)."),
    },
    async ({ database }) => {
      try {
        const target = database || db.getActiveProfile().database;
        if (!target) throw new Error("No database specified and no active database selected.");
        const [summary] = await db.query(
          `SELECT
             s.SCHEMA_NAME AS name,
             s.DEFAULT_CHARACTER_SET_NAME AS charset,
             s.DEFAULT_COLLATION_NAME AS collation,
             COUNT(CASE WHEN t.TABLE_TYPE = 'BASE TABLE' THEN 1 END) AS tableCount,
             COUNT(CASE WHEN t.TABLE_TYPE = 'VIEW' THEN 1 END) AS viewCount,
             IFNULL(SUM(t.TABLE_ROWS), 0) AS approxRows,
             ROUND(IFNULL(SUM(t.DATA_LENGTH + t.INDEX_LENGTH), 0) / 1024 / 1024, 3) AS sizeMB
           FROM information_schema.SCHEMATA s
           LEFT JOIN information_schema.TABLES t ON t.TABLE_SCHEMA = s.SCHEMA_NAME
           WHERE s.SCHEMA_NAME = ?
           GROUP BY s.SCHEMA_NAME, s.DEFAULT_CHARACTER_SET_NAME, s.DEFAULT_COLLATION_NAME`,
          [target]
        );
        if (!summary) throw new Error(`Database "${target}" not found.`);
        const triggers = await db.query(
          "SELECT TRIGGER_NAME AS name, EVENT_MANIPULATION AS event, EVENT_OBJECT_TABLE AS tableName, ACTION_TIMING AS timing FROM information_schema.TRIGGERS WHERE TRIGGER_SCHEMA = ?",
          [target]
        );
        const routines = await db.query(
          "SELECT ROUTINE_NAME AS name, ROUTINE_TYPE AS type FROM information_schema.ROUTINES WHERE ROUTINE_SCHEMA = ?",
          [target]
        );
        return formatToolResult({ summary, triggers, routines });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );
}
