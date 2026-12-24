import fs from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { type McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { type DatabaseManager } from "../db.js";
import { assertWritable, resolveSafePath } from "../config.js";
import {
  escapeId,
  escapeValue,
  formatToolError,
  formatToolResult,
  parseCsv,
  qualifyTable,
  rowsToCsv,
  splitSqlStatements,
} from "../sql-utils.js";

async function generateTableSqlDump(
  db: DatabaseManager,
  database: string,
  table: string,
  options: { includeSchema: boolean; includeData: boolean; dropTable: boolean; batchSize?: number }
): Promise<string> {
  const parts: string[] = [];
  const qTable = qualifyTable(table, database);

  if (options.includeSchema) {
    parts.push(`-- --------------------------------------------------------`);
    parts.push(`-- Table structure for \`${table}\``);
    parts.push(`-- --------------------------------------------------------`);
    if (options.dropTable) {
      parts.push(`DROP TABLE IF EXISTS ${escapeId(table)};`);
    }
    const createRows = await db.query(`SHOW CREATE TABLE ${qTable}`);
    const createSql = String(createRows[0]?.["Create Table"] ?? "");
    if (createSql) {
      parts.push(`${createSql};`);
    }
    parts.push("");
  }

  if (options.includeData) {
    const rows = await db.query(`SELECT * FROM ${qTable}`);
    if (rows.length > 0) {
      const cols = Object.keys(rows[0]);
      const colList = cols.map(escapeId).join(", ");
      const batchSize = options.batchSize ?? 100;
      parts.push(`-- Dumping data for table \`${table}\` (${rows.length} rows)`);
      for (let i = 0; i < rows.length; i += batchSize) {
        const chunk = rows.slice(i, i + batchSize);
        const valueTuples = chunk.map(
          (row) => `(${cols.map((c) => escapeValue(row[c])).join(", ")})`
        );
        parts.push(`INSERT INTO ${escapeId(table)} (${colList}) VALUES\n  ${valueTuples.join(",\n  ")};`);
      }
      parts.push("");
    }
  }

  return parts.join("\n");
}

export function registerTransferTools(server: McpServer, db: DatabaseManager): void {
  server.tool(
    "export_database",
    "Export an entire database (schema + data, schema-only, or data-only) to a pure portable .sql dump file.",
    {
      database: z.string().optional().describe("Database name (defaults to active database)."),
      outputPath: z.string().optional().describe("Output .sql path (default: exports/<db>.sql)."),
      includeSchema: z.boolean().optional().default(true),
      includeData: z.boolean().optional().default(true),
      dropTable: z.boolean().optional().default(true),
      includeViews: z.boolean().optional().default(true),
    },
    async ({ database, outputPath, includeSchema, includeData, dropTable, includeViews }) => {
      try {
        const target = database || db.getActiveProfile().database;
        if (!target) throw new Error("No database specified and no active database selected.");

        const defaultName = `${target}-${new Date().toISOString().replace(/[:.]/g, "-")}.sql`;
        const fullPath = resolveSafePath(outputPath || defaultName, db.config.exportDir, db.config);

        const tables = await db.query(
          "SELECT TABLE_NAME AS name, TABLE_TYPE AS type FROM information_schema.TABLES WHERE TABLE_SCHEMA = ? ORDER BY TABLE_TYPE, TABLE_NAME",
          [target]
        );

        const header = [
          `-- Faber SQL Database Dump`,
          `-- Database: \`${target}\``,
          `-- Generated: ${new Date().toISOString()}`,
          `-- Host: ${db.getActiveProfile().host}:${db.getActiveProfile().port}`,
          ``,
          `SET NAMES utf8mb4;`,
          `SET FOREIGN_KEY_CHECKS = 0;`,
          ``,
          `CREATE DATABASE IF NOT EXISTS ${escapeId(target)} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`,
          `USE ${escapeId(target)};`,
          ``,
        ].join("\n");

        const chunks: string[] = [header];
        const baseTables = tables.filter((t) => t.type === "BASE TABLE");
        for (const t of baseTables) {
          chunks.push(
            await generateTableSqlDump(db, target, String(t.name), {
              includeSchema,
              includeData,
              dropTable,
            })
          );
        }

        if (includeViews && includeSchema) {
          const views = tables.filter((t) => t.type === "VIEW");
          for (const v of views) {
            const vName = String(v.name);
            const createRows = await db.query(`SHOW CREATE VIEW ${qualifyTable(vName, target)}`);
            const createSql = String(createRows[0]?.["Create View"] ?? "");
            if (createSql) {
              chunks.push(`DROP VIEW IF EXISTS ${escapeId(vName)};\n${createSql};\n`);
            }
          }
        }

        chunks.push("SET FOREIGN_KEY_CHECKS = 1;\n");

        await fs.mkdir(path.dirname(fullPath), { recursive: true });
        await fs.writeFile(fullPath, chunks.join("\n"), "utf8");
        const stat = await fs.stat(fullPath);

        return formatToolResult({
          exported: true,
          database: target,
          outputPath: fullPath,
          tables: baseTables.length,
          bytes: stat.size,
        });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "export_table",
    "Export a single table to a .sql, .csv, or .json file.",
    {
      table: z.string().min(1).describe("Table name (or db.table)."),
      database: z.string().optional().describe("Database name (defaults to active database)."),
      format: z.enum(["sql", "csv", "json"]).optional().default("sql"),
      outputPath: z.string().optional().describe("Output file path (default: exports/<table>.<ext>)."),
      includeSchema: z.boolean().optional().default(true).describe("For SQL format: include CREATE TABLE."),
      includeData: z.boolean().optional().default(true).describe("For SQL format: include INSERT statements."),
      dropTable: z.boolean().optional().default(true).describe("For SQL format: include DROP TABLE IF EXISTS."),
    },
    async ({ table, database, format, outputPath, includeSchema, includeData, dropTable }) => {
      try {
        const dbName = table.includes(".") ? table.split(".")[0] : database || db.getActiveProfile().database;
        const tblName = table.includes(".") ? table.split(".")[1] : table;
        if (!dbName) throw new Error("No database specified and no active database selected.");

        const defaultName = `${tblName}.${format}`;
        const fullPath = resolveSafePath(outputPath || defaultName, db.config.exportDir, db.config);

        let content: string;
        if (format === "sql") {
          content = await generateTableSqlDump(db, dbName, tblName, {
            includeSchema,
            includeData,
            dropTable,
          });
        } else {
          const rows = await db.query(`SELECT * FROM ${qualifyTable(tblName, dbName)}`);
          content = format === "csv" ? rowsToCsv(rows) : JSON.stringify(rows, null, 2);
        }

        await fs.mkdir(path.dirname(fullPath), { recursive: true });
        await fs.writeFile(fullPath, content, "utf8");
        const stat = await fs.stat(fullPath);

        return formatToolResult({
          exported: true,
          table: tblName,
          database: dbName,
          format,
          outputPath: fullPath,
          bytes: stat.size,
        });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "export_query",
    "Run a SELECT query and export the result set to a .csv or .json file.",
    {
      sql: z.string().min(1).describe("SELECT query to execute."),
      params: z.array(z.unknown()).optional(),
      format: z.enum(["csv", "json"]).optional().default("csv"),
      outputPath: z.string().min(1).describe("Output file path (relative to exports/ or absolute)."),
    },
    async ({ sql, params, format, outputPath }) => {
      try {
        const rows = await db.query(sql, params);
        const fullPath = resolveSafePath(outputPath, db.config.exportDir, db.config);
        const content = format === "csv" ? rowsToCsv(rows) : JSON.stringify(rows, null, 2);
        await fs.mkdir(path.dirname(fullPath), { recursive: true });
        await fs.writeFile(fullPath, content, "utf8");
        const stat = await fs.stat(fullPath);
        return formatToolResult({
          exported: true,
          format,
          rowCount: rows.length,
          outputPath: fullPath,
          bytes: stat.size,
        });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "import_file",
    "Import a .sql dump, .csv file, or .json array file into MySQL/MariaDB.",
    {
      filePath: z.string().min(1).describe("Path to the .sql, .csv, or .json file."),
      database: z.string().optional().describe("Target database."),
      table: z.string().optional().describe("Target table (required for .csv and .json imports)."),
      format: z.enum(["auto", "sql", "csv", "json"]).optional().default("auto"),
    },
    async ({ filePath, database, table, format }) => {
      try {
        assertWritable(db.config, "INSERT");
        const fullPath = resolveSafePath(filePath, db.config.exportDir, db.config);
        const content = await fs.readFile(fullPath, "utf8");
        const detected =
          format === "auto"
            ? path.extname(fullPath).toLowerCase().replace(".", "")
            : format;

        if (detected === "sql") {
          const statements = splitSqlStatements(content);
          const conn = await db.getPool().getConnection();
          let executed = 0;
          try {
            if (database) await conn.changeUser({ database });
            for (const stmt of statements) {
              assertWritable(db.config, stmt);
              await conn.query(stmt);
              executed++;
            }
          } finally {
            conn.release();
          }
          return formatToolResult({ imported: true, format: "sql", filePath: fullPath, statementsExecuted: executed });
        }

        if (!table) throw new Error("'table' is required when importing CSV or JSON files.");
        const dbCtx = database || db.getActiveProfile().database;
        const qTable = qualifyTable(table, dbCtx);

        if (detected === "csv") {
          const { headers, rows } = parseCsv(content);
          if (headers.length === 0 || rows.length === 0) {
            return formatToolResult({ imported: true, format: "csv", insertedRows: 0 });
          }
          const placeholders = rows.map(() => `(${headers.map(() => "?").join(", ")})`).join(", ");
          const values = rows.flatMap((r) => headers.map((_, idx) => (r[idx] === "" ? null : r[idx])));
          const res = await db.execute(
            `INSERT INTO ${qTable} (${headers.map(escapeId).join(", ")}) VALUES ${placeholders}`,
            values
          );
          return formatToolResult({
            imported: true,
            format: "csv",
            table,
            insertedRows: res.affectedRows,
          });
        }

        if (detected === "json") {
          const parsed = JSON.parse(content);
          if (!Array.isArray(parsed) || parsed.length === 0) {
            return formatToolResult({ imported: true, format: "json", insertedRows: 0 });
          }
          const cols = [...new Set(parsed.flatMap((r: Record<string, unknown>) => Object.keys(r)))];
          const placeholders = parsed.map(() => `(${cols.map(() => "?").join(", ")})`).join(", ");
          const values = parsed.flatMap((r: Record<string, unknown>) =>
            cols.map((c) => {
              const v = r[c];
              return v && typeof v === "object" ? JSON.stringify(v) : v ?? null;
            })
          );
          const res = await db.execute(
            `INSERT INTO ${qTable} (${cols.map(escapeId).join(", ")}) VALUES ${placeholders}`,
            values
          );
          return formatToolResult({
            imported: true,
            format: "json",
            table,
            insertedRows: res.affectedRows,
          });
        }

        throw new Error(`Unsupported import format: "${detected}". Use sql, csv, or json.`);
      } catch (err) {
        return formatToolError(err);
      }
    }
  );
}
