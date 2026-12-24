import { z } from "zod";
import { type McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { type DatabaseManager } from "../db.js";
import { assertWritable } from "../config.js";
import { escapeId, formatToolError, formatToolResult, qualifyTable } from "../sql-utils.js";

function buildWhereClause(
  where?: Record<string, unknown>,
  rawWhere?: string
): { clause: string; params: unknown[] } {
  const parts: string[] = [];
  const params: unknown[] = [];

  if (where) {
    for (const [col, val] of Object.entries(where)) {
      if (val === null) {
        parts.push(`${escapeId(col)} IS NULL`);
      } else if (Array.isArray(val)) {
        if (val.length === 0) {
          parts.push("1 = 0");
        } else {
          parts.push(`${escapeId(col)} IN (${val.map(() => "?").join(", ")})`);
          params.push(...val);
        }
      } else {
        parts.push(`${escapeId(col)} = ?`);
        params.push(val);
      }
    }
  }

  if (rawWhere && rawWhere.trim()) {
    parts.push(`(${rawWhere.trim()})`);
  }

  return {
    clause: parts.length > 0 ? `WHERE ${parts.join(" AND ")}` : "",
    params,
  };
}

export function registerQueryTools(server: McpServer, db: DatabaseManager): void {
  server.tool(
    "query",
    "Execute any SQL statement (SELECT, INSERT, UPDATE, DELETE, DDL, SHOW, EXPLAIN, or multi-statement script) with optional parameter binding.",
    {
      sql: z.string().min(1).describe("SQL query or statement(s) to run."),
      params: z.array(z.unknown()).optional().describe("Optional positional parameters for '?' placeholders."),
      database: z.string().optional().describe("Optional database to run 'USE' on before executing."),
      maxRows: z.number().int().min(1).max(50000).optional().describe("Maximum rows returned for SELECT queries."),
    },
    async ({ sql, params, database, maxRows }) => {
      try {
        assertWritable(db.config, sql);
        const limit = maxRows ?? db.config.maxRows;
        let result: unknown;
        if (database) {
          const conn = await db.getPool().getConnection();
          try {
            await conn.changeUser({ database });
            const [res] = await conn.query(sql, params);
            result = res;
          } finally {
            conn.release();
          }
        } else {
          result = await db.rawQuery(sql, params);
        }

        if (Array.isArray(result)) {
          const isMulti = result.length > 0 && Array.isArray(result[0]);
          if (isMulti) {
            return formatToolResult({ results: result });
          }
          const truncated = result.length > limit;
          return formatToolResult({
            rowCount: result.length,
            truncated,
            rows: truncated ? result.slice(0, limit) : result,
          });
        }

        return formatToolResult({ result });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "explain_query",
    "Run EXPLAIN on a SQL query to inspect its execution plan and index usage.",
    {
      sql: z.string().min(1).describe("SQL query to explain."),
      params: z.array(z.unknown()).optional().describe("Optional positional parameters."),
      format: z.enum(["TABLE", "JSON"]).optional().default("TABLE"),
    },
    async ({ sql, params, format }) => {
      try {
        const prefix = format === "JSON" ? "EXPLAIN FORMAT=JSON " : "EXPLAIN ";
        const rows = await db.query(prefix + sql, params);
        return formatToolResult({ plan: rows });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "crud_select",
    "Read rows from a table with optional columns, equality/IN/NULL filters, sorting, limit, and offset.",
    {
      table: z.string().min(1).describe("Table name (or db.table)."),
      database: z.string().optional().describe("Database name (defaults to active database)."),
      columns: z.array(z.string()).optional().describe("Columns to select (default: all)."),
      where: z.record(z.unknown()).optional().describe("Exact match filters as { col: value }. Supports null (IS NULL) and arrays (IN)."),
      rawWhere: z.string().optional().describe("Optional extra SQL WHERE expression (e.g. \"age >= 18\")."),
      orderBy: z.string().optional().describe("ORDER BY expression (e.g. \"created_at DESC\")."),
      limit: z.number().int().min(1).max(10000).optional().default(100),
      offset: z.number().int().min(0).optional().default(0),
    },
    async ({ table, database, columns, where, rawWhere, orderBy, limit, offset }) => {
      try {
        const qTable = qualifyTable(table, database || db.getActiveProfile().database);
        const colSql = columns && columns.length > 0 ? columns.map(escapeId).join(", ") : "*";
        const { clause, params } = buildWhereClause(where, rawWhere);
        const orderSql = orderBy ? `ORDER BY ${orderBy}` : "";
        const sql = `SELECT ${colSql} FROM ${qTable} ${clause} ${orderSql} LIMIT ? OFFSET ?`;
        const rows = await db.query(sql, [...params, limit, offset]);
        return formatToolResult({ table, rowCount: rows.length, rows });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "crud_count",
    "Count rows in a table matching optional filters.",
    {
      table: z.string().min(1).describe("Table name (or db.table)."),
      database: z.string().optional().describe("Database name (defaults to active database)."),
      where: z.record(z.unknown()).optional().describe("Exact match filters as { col: value }."),
      rawWhere: z.string().optional().describe("Optional extra SQL WHERE expression."),
    },
    async ({ table, database, where, rawWhere }) => {
      try {
        const qTable = qualifyTable(table, database || db.getActiveProfile().database);
        const { clause, params } = buildWhereClause(where, rawWhere);
        const [row] = await db.query(`SELECT COUNT(*) AS count FROM ${qTable} ${clause}`, params);
        return formatToolResult({ table, count: Number(row?.count ?? 0) });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "crud_insert",
    "Insert one or multiple rows into a table.",
    {
      table: z.string().min(1).describe("Table name (or db.table)."),
      database: z.string().optional().describe("Database name (defaults to active database)."),
      data: z
        .union([z.record(z.unknown()), z.array(z.record(z.unknown())).min(1)])
        .describe("A single row object { col: val } or an array of row objects for batch insert."),
      ignore: z.boolean().optional().default(false).describe("Use INSERT IGNORE."),
    },
    async ({ table, database, data, ignore }) => {
      try {
        assertWritable(db.config, "INSERT");
        const qTable = qualifyTable(table, database || db.getActiveProfile().database);
        const rows = Array.isArray(data) ? data : [data];
        const columns = [...new Set(rows.flatMap((r) => Object.keys(r)))];
        if (columns.length === 0) throw new Error("No columns provided to insert.");

        const placeholders = rows
          .map(() => `(${columns.map(() => "?").join(", ")})`)
          .join(", ");
        const values: unknown[] = [];
        for (const r of rows) {
          for (const c of columns) {
            const v = r[c];
            values.push(v && typeof v === "object" && !(v instanceof Date) && !Buffer.isBuffer(v) ? JSON.stringify(v) : v ?? null);
          }
        }

        const sql = `INSERT ${ignore ? "IGNORE " : ""}INTO ${qTable} (${columns.map(escapeId).join(", ")}) VALUES ${placeholders}`;
        const res = await db.execute(sql, values);
        return formatToolResult({
          inserted: true,
          table,
          affectedRows: res.affectedRows,
          insertId: res.insertId,
        });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "crud_update",
    "Update rows in a table matching a WHERE condition.",
    {
      table: z.string().min(1).describe("Table name (or db.table)."),
      database: z.string().optional().describe("Database name (defaults to active database)."),
      data: z.record(z.unknown()).describe("Columns and new values to set."),
      where: z.record(z.unknown()).optional().describe("Exact match filters."),
      rawWhere: z.string().optional().describe("Optional extra SQL WHERE expression."),
      allowAll: z.boolean().optional().default(false).describe("Must be true to allow updating ALL rows without a WHERE clause."),
    },
    async ({ table, database, data, where, rawWhere, allowAll }) => {
      try {
        assertWritable(db.config, "UPDATE");
        const qTable = qualifyTable(table, database || db.getActiveProfile().database);
        const setEntries = Object.entries(data);
        if (setEntries.length === 0) throw new Error("'data' cannot be empty.");

        const { clause, params: whereParams } = buildWhereClause(where, rawWhere);
        if (!clause && !allowAll) {
          throw new Error("Refusing to UPDATE without a WHERE clause. Pass 'where'/'rawWhere', or set 'allowAll: true'.");
        }

        const setSql = setEntries.map(([col]) => `${escapeId(col)} = ?`).join(", ");
        const setParams = setEntries.map(([, v]) =>
          v && typeof v === "object" && !(v instanceof Date) && !Buffer.isBuffer(v) ? JSON.stringify(v) : v
        );

        const sql = `UPDATE ${qTable} SET ${setSql} ${clause}`;
        const res = await db.execute(sql, [...setParams, ...whereParams]);
        return formatToolResult({
          updated: true,
          table,
          affectedRows: res.affectedRows,
          changedRows: res.changedRows,
        });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "crud_upsert",
    "Insert a row, or update it on duplicate primary/unique key (INSERT ... ON DUPLICATE KEY UPDATE).",
    {
      table: z.string().min(1).describe("Table name (or db.table)."),
      database: z.string().optional().describe("Database name (defaults to active database)."),
      data: z.record(z.unknown()).describe("Row data { col: val }."),
      updateColumns: z.array(z.string()).optional().describe("Columns to update on conflict (default: all columns in data)."),
    },
    async ({ table, database, data, updateColumns }) => {
      try {
        assertWritable(db.config, "INSERT");
        const qTable = qualifyTable(table, database || db.getActiveProfile().database);
        const cols = Object.keys(data);
        if (cols.length === 0) throw new Error("'data' cannot be empty.");
        const toUpdate = updateColumns && updateColumns.length > 0 ? updateColumns : cols;
        const values = cols.map((c) => {
          const v = data[c];
          return v && typeof v === "object" && !(v instanceof Date) && !Buffer.isBuffer(v) ? JSON.stringify(v) : v ?? null;
        });

        const sql = `INSERT INTO ${qTable} (${cols.map(escapeId).join(", ")}) VALUES (${cols.map(() => "?").join(", ")}) ON DUPLICATE KEY UPDATE ${toUpdate.map((c) => `${escapeId(c)} = VALUES(${escapeId(c)})`).join(", ")}`;
        const res = await db.execute(sql, values);
        return formatToolResult({
          upserted: true,
          table,
          affectedRows: res.affectedRows,
          insertId: res.insertId,
        });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "crud_delete",
    "Delete rows from a table matching a WHERE condition.",
    {
      table: z.string().min(1).describe("Table name (or db.table)."),
      database: z.string().optional().describe("Database name (defaults to active database)."),
      where: z.record(z.unknown()).optional().describe("Exact match filters."),
      rawWhere: z.string().optional().describe("Optional extra SQL WHERE expression."),
      allowAll: z.boolean().optional().default(false).describe("Must be true to allow deleting ALL rows without a WHERE clause."),
    },
    async ({ table, database, where, rawWhere, allowAll }) => {
      try {
        assertWritable(db.config, "DELETE");
        const qTable = qualifyTable(table, database || db.getActiveProfile().database);
        const { clause, params } = buildWhereClause(where, rawWhere);
        if (!clause && !allowAll) {
          throw new Error("Refusing to DELETE without a WHERE clause. Pass 'where'/'rawWhere', or set 'allowAll: true'.");
        }
        const sql = `DELETE FROM ${qTable} ${clause}`;
        const res = await db.execute(sql, params);
        return formatToolResult({
          deleted: true,
          table,
          affectedRows: res.affectedRows,
        });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );
}
