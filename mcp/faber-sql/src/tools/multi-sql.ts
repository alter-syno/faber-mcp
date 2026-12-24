import { existsSync, readdirSync } from "node:fs";
import net from "node:net";
import path from "node:path";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import pg from "pg";
import { z } from "zod";
import type { FaberConfig } from "../config.js";

const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next"]);

function jsonResult(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function probePort(host: string, port: number, timeoutMs = 400): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    let done = false;
    const finish = (ok: boolean) => {
      if (done) return;
      done = true;
      socket.destroy();
      resolve(ok);
    };
    socket.setTimeout(timeoutMs);
    socket.once("connect", () => finish(true));
    socket.once("timeout", () => finish(false));
    socket.once("error", () => finish(false));
    socket.connect(port, host);
  });
}

function findSqliteFiles(dir: string, maxDepth = 4, depth = 0, out: string[] = []): string[] {
  if (depth > maxDepth || !existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) findSqliteFiles(full, maxDepth, depth + 1, out);
    else if (/\.(db|sqlite|sqlite3)$/i.test(e.name)) out.push(full);
  }
  return out;
}

export function registerMultiSqlTools(server: McpServer, config: FaberConfig): void {
  let pgPool: pg.Pool | null = null;
  let pgConnStr = process.env.FABER_PG_URI || process.env.DATABASE_URL || "postgresql://postgres:postgres@127.0.0.1:5432/postgres";

  const getPgPool = () => {
    if (!pgPool) pgPool = new pg.Pool({ connectionString: pgConnStr, connectionTimeoutMillis: 5000 });
    return pgPool;
  };

  server.tool(
    "detect_all_sql_engines",
    "Auto-detect running local SQL servers (MySQL/MariaDB, PostgreSQL, SQL Server) and local SQLite (.db/.sqlite) files.",
    { dir: z.string().default("."), host: z.string().default("127.0.0.1") },
    async ({ dir, host }) => {
      const checks = [
        { engine: "MySQL / MariaDB", port: 3306 },
        { engine: "MySQL (MAMP)", port: 8889 },
        { engine: "PostgreSQL", port: 5432 },
        { engine: "PostgreSQL (alt)", port: 5433 },
        { engine: "SQL Server (MSSQL)", port: 1433 },
      ];
      const servers = await Promise.all(checks.map(async (c) => ({ ...c, host, running: await probePort(host, c.port) })));
      const sqliteFiles = findSqliteFiles(path.resolve(dir));
      return jsonResult({ host, servers, sqliteFiles });
    },
  );

  server.tool(
    "pg_connect",
    "Connect or switch active PostgreSQL connection URI.",
    { uri: z.string().describe("PostgreSQL URI, e.g. postgresql://postgres:postgres@127.0.0.1:5432/mydb") },
    async ({ uri }) => {
      if (pgPool) {
        await pgPool.end().catch(() => {});
        pgPool = null;
      }
      pgConnStr = uri;
      const res = await getPgPool().query("SELECT version() AS version, current_database() AS database");
      return jsonResult({ connected: true, ...res.rows[0] });
    },
  );

  server.tool(
    "pg_list_databases",
    "List PostgreSQL databases.",
    {},
    async () => {
      const res = await getPgPool().query("SELECT datname FROM pg_database WHERE datistemplate = false ORDER BY datname");
      return jsonResult({ databases: res.rows.map((r) => r.datname) });
    },
  );

  server.tool(
    "pg_list_tables",
    "List tables and views in a PostgreSQL schema (default: public).",
    { schema: z.string().default("public") },
    async ({ schema }) => {
      const res = await getPgPool().query(
        "SELECT table_name, table_type FROM information_schema.tables WHERE table_schema = $1 ORDER BY table_name",
        [schema],
      );
      return jsonResult({ schema, tables: res.rows });
    },
  );

  server.tool(
    "pg_describe_table",
    "Describe columns, data types, and nullability of a PostgreSQL table.",
    { table: z.string(), schema: z.string().default("public") },
    async ({ table, schema }) => {
      const res = await getPgPool().query(
        "SELECT column_name, data_type, is_nullable, column_default FROM information_schema.columns WHERE table_schema = $1 AND table_name = $2 ORDER BY ordinal_position",
        [schema, table],
      );
      return jsonResult({ schema, table, columns: res.rows });
    },
  );

  server.tool(
    "pg_query",
    "Execute a parameterized SQL query against PostgreSQL. Destructive queries respect FABER_SQL_READ_ONLY and require confirm: true.",
    {
      sql: z.string(),
      params: z.array(z.unknown()).default([]),
      confirm: z.boolean().default(false),
    },
    async ({ sql, params, confirm }) => {
      const isWrite = /^\s*(INSERT|UPDATE|DELETE|DROP|TRUNCATE|ALTER|CREATE)\b/i.test(sql);
      const isDestructive = /^\s*(DROP|TRUNCATE)\b/i.test(sql);
      if (config.readOnly && isWrite) return jsonResult({ error: "FABER_SQL_READ_ONLY=true blocks write/DDL queries." });
      if (isDestructive && !confirm) {
        return jsonResult({ confirmationRequired: true, risk: "Destructive PostgreSQL query (DROP/TRUNCATE).", message: "Ask the user to confirm before retrying with confirm: true." });
      }
      const res = await getPgPool().query(sql, params);
      return jsonResult({ rowCount: res.rowCount, rows: res.rows.slice(0, config.maxRows) });
    },
  );

  server.tool(
    "sqlite_discover",
    "Discover local SQLite database files (.db, .sqlite, .sqlite3) in a directory.",
    { dir: z.string().default(".") },
    async ({ dir }) => jsonResult({ dir: path.resolve(dir), files: findSqliteFiles(path.resolve(dir)) }),
  );

  server.tool(
    "sqlite_query",
    "Run a query against a local SQLite database file using Node 22 built-in node:sqlite (zero native compilation).",
    {
      file: z.string().describe("Path to .db / .sqlite / .sqlite3 file"),
      sql: z.string(),
      confirm: z.boolean().default(false),
    },
    async ({ file, sql, confirm }) => {
      const isWrite = /^\s*(INSERT|UPDATE|DELETE|DROP|TRUNCATE|ALTER|CREATE)\b/i.test(sql);
      const isDestructive = /^\s*(DROP|TRUNCATE)\b/i.test(sql);
      if (config.readOnly && isWrite) return jsonResult({ error: "FABER_SQL_READ_ONLY=true blocks write/DDL queries." });
      if (isDestructive && !confirm) {
        return jsonResult({ confirmationRequired: true, risk: "Destructive SQLite query (DROP/TRUNCATE).", message: "Ask the user to confirm before retrying with confirm: true." });
      }
      const mod = await (import("node:sqlite" as string) as Promise<{ DatabaseSync: new (p: string) => { prepare: (s: string) => { all: () => unknown[]; run: () => unknown }; close: () => void } }>);
      const db = new mod.DatabaseSync(path.resolve(file));
      try {
        if (/^\s*(SELECT|PRAGMA|EXPLAIN|WITH)\b/i.test(sql)) {
          const rows = db.prepare(sql).all();
          return jsonResult({ count: rows.length, rows: rows.slice(0, config.maxRows) });
        }
        const info = db.prepare(sql).run();
        return jsonResult({ ok: true, info });
      } finally {
        db.close();
      }
    },
  );
}
