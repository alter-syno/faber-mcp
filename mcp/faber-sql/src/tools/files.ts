import fs from "node:fs/promises";
import path from "node:path";
import { z } from "zod";
import { type McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { type DatabaseManager } from "../db.js";
import { assertWritable, resolveSafePath } from "../config.js";
import { formatToolError, formatToolResult, splitSqlStatements } from "../sql-utils.js";

export function registerFileTools(server: McpServer, db: DatabaseManager): void {
  server.tool(
    "sql_file_write",
    "Create, overwrite, or append to a .sql (or text) file on disk. Relative paths resolve inside FABER_SQL_DIR (default: ./sql-files).",
    {
      filePath: z.string().min(1).describe("File path (relative to sql-files/ or absolute)."),
      content: z.string().describe("SQL content to write."),
      append: z.boolean().optional().default(false).describe("Append instead of overwriting."),
    },
    async ({ filePath, content, append }) => {
      try {
        const fullPath = resolveSafePath(filePath, db.config.sqlDir, db.config);
        await fs.mkdir(path.dirname(fullPath), { recursive: true });
        if (append) {
          await fs.appendFile(fullPath, content, "utf8");
        } else {
          await fs.writeFile(fullPath, content, "utf8");
        }
        const stat = await fs.stat(fullPath);
        return formatToolResult({
          written: true,
          filePath: fullPath,
          bytes: stat.size,
          mode: append ? "append" : "overwrite",
        });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "sql_file_read",
    "Read the contents of a .sql file from disk.",
    {
      filePath: z.string().min(1).describe("File path (relative to sql-files/ or absolute)."),
    },
    async ({ filePath }) => {
      try {
        const fullPath = resolveSafePath(filePath, db.config.sqlDir, db.config);
        const content = await fs.readFile(fullPath, "utf8");
        const stat = await fs.stat(fullPath);
        return formatToolResult({
          filePath: fullPath,
          bytes: stat.size,
          content,
        });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "sql_file_delete",
    "Delete a .sql (or export) file from disk.",
    {
      filePath: z.string().min(1).describe("File path (relative to sql-files/ or absolute)."),
    },
    async ({ filePath }) => {
      try {
        const fullPath = resolveSafePath(filePath, db.config.sqlDir, db.config);
        await fs.unlink(fullPath);
        return formatToolResult({ deleted: true, filePath: fullPath });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "sql_file_list",
    "List SQL and export files inside a directory (defaults to FABER_SQL_DIR).",
    {
      directory: z.string().optional().describe("Directory to list (default: sql-files/)."),
      extension: z.string().optional().describe("Optional extension filter (e.g. '.sql', '.csv', '.json')."),
    },
    async ({ directory, extension }) => {
      try {
        const dir = resolveSafePath(directory || db.config.sqlDir, db.config.sqlDir, db.config);
        await fs.mkdir(dir, { recursive: true });
        const entries = await fs.readdir(dir, { withFileTypes: true });
        const extLower = extension ? extension.toLowerCase() : undefined;
        const files = [];
        for (const entry of entries) {
          if (!entry.isFile()) continue;
          if (extLower && !entry.name.toLowerCase().endsWith(extLower)) continue;
          const full = path.join(dir, entry.name);
          const stat = await fs.stat(full);
          files.push({
            name: entry.name,
            path: full,
            bytes: stat.size,
            modifiedAt: stat.mtime.toISOString(),
          });
        }
        return formatToolResult({ directory: dir, count: files.length, files });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "sql_file_execute",
    "Execute all SQL statements in a .sql file against the connected database (supports DELIMITER, comments, and multi-statement scripts).",
    {
      filePath: z.string().min(1).describe("Path to the .sql file."),
      database: z.string().optional().describe("Optional target database."),
      stopOnError: z.boolean().optional().default(true).describe("Stop on first SQL error (default: true)."),
    },
    async ({ filePath, database, stopOnError }) => {
      try {
        const fullPath = resolveSafePath(filePath, db.config.sqlDir, db.config);
        const rawSql = await fs.readFile(fullPath, "utf8");
        const statements = splitSqlStatements(rawSql);
        const conn = await db.getPool().getConnection();
        const errors: Array<{ index: number; statement: string; error: string }> = [];
        let executed = 0;

        try {
          if (database) {
            await conn.changeUser({ database });
          }
          for (let i = 0; i < statements.length; i++) {
            const stmt = statements[i];
            try {
              assertWritable(db.config, stmt);
              await conn.query(stmt);
              executed++;
            } catch (err) {
              const msg = err instanceof Error ? err.message : String(err);
              errors.push({ index: i + 1, statement: stmt.slice(0, 200), error: msg });
              if (stopOnError) break;
            }
          }
        } finally {
          conn.release();
        }

        return formatToolResult({
          filePath: fullPath,
          totalStatements: statements.length,
          executed,
          failed: errors.length,
          errors,
        });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );
}
