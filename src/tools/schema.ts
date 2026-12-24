import { z } from "zod";
import { type McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { type DatabaseManager } from "../db.js";
import { assertWritable } from "../config.js";
import { escapeId, formatToolError, formatToolResult, qualifyTable } from "../sql-utils.js";

const columnSchema = z.object({
  name: z.string().min(1).describe("Column name."),
  type: z.string().min(1).describe("SQL data type (e.g. INT, VARCHAR(255), TEXT, DECIMAL(10,2), DATETIME, JSON, BOOLEAN)."),
  nullable: z.boolean().optional().default(true).describe("Allow NULL (default: true)."),
  primaryKey: z.boolean().optional().default(false).describe("Include in PRIMARY KEY."),
  autoIncrement: z.boolean().optional().default(false).describe("Add AUTO_INCREMENT."),
  unique: z.boolean().optional().default(false).describe("Add UNIQUE constraint."),
  defaultValue: z.string().optional().describe("Raw SQL default expression (e.g. \"CURRENT_TIMESTAMP\", \"0\", \"'active'\")."),
  comment: z.string().optional().describe("Optional column comment."),
});

export function registerSchemaTools(server: McpServer, db: DatabaseManager): void {
  server.tool(
    "list_tables",
    "List all tables and views in a database with engine, approximate row count, and size.",
    {
      database: z.string().optional().describe("Database name (defaults to active database)."),
      includeViews: z.boolean().optional().default(true).describe("Include views (default: true)."),
    },
    async ({ database, includeViews }) => {
      try {
        const target = database || db.getActiveProfile().database;
        if (!target) throw new Error("No database specified and no active database selected.");
        const typeFilter = includeViews ? "" : "AND TABLE_TYPE = 'BASE TABLE'";
        const rows = await db.query(
          `SELECT
             TABLE_NAME AS name,
             TABLE_TYPE AS type,
             ENGINE AS engine,
             TABLE_ROWS AS approxRows,
             ROUND((IFNULL(DATA_LENGTH, 0) + IFNULL(INDEX_LENGTH, 0)) / 1024, 2) AS sizeKB,
             TABLE_COLLATION AS collation,
             AUTO_INCREMENT AS nextAutoIncrement,
             TABLE_COMMENT AS comment
           FROM information_schema.TABLES
           WHERE TABLE_SCHEMA = ? ${typeFilter}
           ORDER BY TABLE_NAME`,
          [target]
        );
        return formatToolResult({ database: target, count: rows.length, tables: rows });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "describe_table",
    "Get full details of a table: columns, indexes, foreign keys, triggers, and CREATE TABLE DDL.",
    {
      table: z.string().min(1).describe("Table name (or db.table)."),
      database: z.string().optional().describe("Database name (defaults to active database)."),
    },
    async ({ table, database }) => {
      try {
        const qTable = qualifyTable(table, database || db.getActiveProfile().database);
        const [dbName, tblName] = table.includes(".")
          ? table.split(".")
          : [database || db.getActiveProfile().database, table];

        const columns = await db.query(`SHOW FULL COLUMNS FROM ${qTable}`);
        const indexes = await db.query(`SHOW INDEX FROM ${qTable}`);
        const createRows = await db.query(`SHOW CREATE TABLE ${qTable}`);
        const createRow = createRows[0] as Record<string, unknown> | undefined;
        const ddl = createRow?.["Create Table"] ?? createRow?.["Create View"] ?? null;

        let foreignKeys: unknown[] = [];
        let triggers: unknown[] = [];
        if (dbName) {
          foreignKeys = await db.query(
            `SELECT
               CONSTRAINT_NAME AS constraintName,
               COLUMN_NAME AS columnName,
               REFERENCED_TABLE_SCHEMA AS referencedDatabase,
               REFERENCED_TABLE_NAME AS referencedTable,
               REFERENCED_COLUMN_NAME AS referencedColumn
             FROM information_schema.KEY_COLUMN_USAGE
             WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND REFERENCED_TABLE_NAME IS NOT NULL`,
            [dbName, tblName]
          );
          triggers = await db.query(
            `SELECT TRIGGER_NAME AS name, ACTION_TIMING AS timing, EVENT_MANIPULATION AS event, ACTION_STATEMENT AS body
             FROM information_schema.TRIGGERS
             WHERE EVENT_OBJECT_SCHEMA = ? AND EVENT_OBJECT_TABLE = ?`,
            [dbName, tblName]
          );
        }

        return formatToolResult({
          table: tblName,
          database: dbName ?? null,
          columns,
          indexes,
          foreignKeys,
          triggers,
          createStatement: ddl,
        });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "create_table",
    "Create a new table using structured column definitions (or pass rawConstraints for foreign keys / composite indexes).",
    {
      table: z.string().min(1).describe("Table name."),
      database: z.string().optional().describe("Database name (defaults to active database)."),
      columns: z.array(columnSchema).min(1).describe("Column definitions."),
      rawConstraints: z
        .array(z.string())
        .optional()
        .describe("Optional extra table constraints (e.g. \"FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE\")."),
      engine: z.string().optional().default("InnoDB").describe("Storage engine (default: InnoDB)."),
      charset: z.string().optional().default("utf8mb4").describe("Character set (default: utf8mb4)."),
      collation: z.string().optional().default("utf8mb4_unicode_ci").describe("Collation (default: utf8mb4_unicode_ci)."),
      ifNotExists: z.boolean().optional().default(true).describe("Add IF NOT EXISTS (default: true)."),
    },
    async ({ table, database, columns, rawConstraints, engine, charset, collation, ifNotExists }) => {
      try {
        const qTable = qualifyTable(table, database || db.getActiveProfile().database);
        const defs: string[] = [];
        const pkCols: string[] = [];

        for (const col of columns) {
          const parts = [escapeId(col.name), col.type];
          parts.push(col.nullable ? "NULL" : "NOT NULL");
          if (col.autoIncrement) parts.push("AUTO_INCREMENT");
          if (col.defaultValue !== undefined) parts.push(`DEFAULT ${col.defaultValue}`);
          if (col.unique) parts.push("UNIQUE");
          if (col.comment) parts.push(`COMMENT '${col.comment.replace(/'/g, "''")}'`);
          defs.push(parts.join(" "));
          if (col.primaryKey) pkCols.push(escapeId(col.name));
        }

        if (pkCols.length > 0) {
          defs.push(`PRIMARY KEY (${pkCols.join(", ")})`);
        }
        if (rawConstraints && rawConstraints.length > 0) {
          defs.push(...rawConstraints);
        }

        const sql = `CREATE TABLE ${ifNotExists ? "IF NOT EXISTS " : ""}${qTable} (\n  ${defs.join(",\n  ")}\n) ENGINE=${engine.replace(/[^a-zA-Z0-9_]/g, "")} DEFAULT CHARSET=${charset.replace(/[^a-zA-Z0-9_]/g, "")} COLLATE=${collation.replace(/[^a-zA-Z0-9_]/g, "")}`;
        assertWritable(db.config, sql);
        await db.query(sql);
        return formatToolResult({ created: true, table, sql });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "alter_table",
    "Run an ALTER TABLE operation (add/drop/modify column, add/drop index or foreign key, etc.).",
    {
      table: z.string().min(1).describe("Table name (or db.table)."),
      database: z.string().optional().describe("Database name (defaults to active database)."),
      operations: z
        .array(z.string().min(1))
        .min(1)
        .describe("One or more ALTER TABLE clauses (e.g. \"ADD COLUMN bio TEXT NULL\", \"MODIFY COLUMN name VARCHAR(120) NOT NULL\")."),
    },
    async ({ table, database, operations }) => {
      try {
        const qTable = qualifyTable(table, database || db.getActiveProfile().database);
        const sql = `ALTER TABLE ${qTable} ${operations.join(", ")}`;
        assertWritable(db.config, sql);
        await db.query(sql);
        return formatToolResult({ altered: true, table, sql });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "drop_table",
    "Drop (permanently delete) a table.",
    {
      table: z.string().min(1).describe("Table name (or db.table)."),
      database: z.string().optional().describe("Database name (defaults to active database)."),
      ifExists: z.boolean().optional().default(true).describe("Add IF EXISTS (default: true)."),
    },
    async ({ table, database, ifExists }) => {
      try {
        const qTable = qualifyTable(table, database || db.getActiveProfile().database);
        const sql = `DROP TABLE ${ifExists ? "IF EXISTS " : ""}${qTable}`;
        assertWritable(db.config, sql);
        await db.query(sql);
        return formatToolResult({ dropped: true, table, sql });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "truncate_table",
    "Truncate a table (remove all rows and reset AUTO_INCREMENT).",
    {
      table: z.string().min(1).describe("Table name (or db.table)."),
      database: z.string().optional().describe("Database name (defaults to active database)."),
    },
    async ({ table, database }) => {
      try {
        const qTable = qualifyTable(table, database || db.getActiveProfile().database);
        const sql = `TRUNCATE TABLE ${qTable}`;
        assertWritable(db.config, sql);
        await db.query(sql);
        return formatToolResult({ truncated: true, table });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "rename_table",
    "Rename a table (optionally moving it to another database).",
    {
      from: z.string().min(1).describe("Current table name (or db.table)."),
      to: z.string().min(1).describe("New table name (or db.table)."),
      database: z.string().optional().describe("Default database if omitted from table names."),
    },
    async ({ from, to, database }) => {
      try {
        const dbCtx = database || db.getActiveProfile().database;
        const sql = `RENAME TABLE ${qualifyTable(from, dbCtx)} TO ${qualifyTable(to, dbCtx)}`;
        assertWritable(db.config, sql);
        await db.query(sql);
        return formatToolResult({ renamed: true, from, to });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "copy_table",
    "Duplicate a table's structure and optionally its rows.",
    {
      source: z.string().min(1).describe("Source table name (or db.table)."),
      target: z.string().min(1).describe("New table name (or db.table)."),
      database: z.string().optional().describe("Default database if omitted from table names."),
      copyData: z.boolean().optional().default(true).describe("Copy rows in addition to schema (default: true)."),
    },
    async ({ source, target, database, copyData }) => {
      try {
        const dbCtx = database || db.getActiveProfile().database;
        const qSrc = qualifyTable(source, dbCtx);
        const qDst = qualifyTable(target, dbCtx);
        const createSql = `CREATE TABLE ${qDst} LIKE ${qSrc}`;
        assertWritable(db.config, createSql);
        await db.query(createSql);
        let copiedRows = 0;
        if (copyData) {
          const res = await db.execute(`INSERT INTO ${qDst} SELECT * FROM ${qSrc}`);
          copiedRows = res.affectedRows;
        }
        return formatToolResult({ copied: true, source, target, copyData, copiedRows });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "manage_index",
    "Create or drop an index (INDEX, UNIQUE, FULLTEXT) on a table.",
    {
      action: z.enum(["create", "drop"]).describe("Action to perform."),
      table: z.string().min(1).describe("Table name (or db.table)."),
      indexName: z.string().min(1).describe("Index name."),
      columns: z.array(z.string()).optional().describe("Columns for CREATE INDEX."),
      indexType: z.enum(["INDEX", "UNIQUE", "FULLTEXT"]).optional().default("INDEX"),
      database: z.string().optional().describe("Database name (defaults to active database)."),
    },
    async ({ action, table, indexName, columns, indexType, database }) => {
      try {
        const qTable = qualifyTable(table, database || db.getActiveProfile().database);
        let sql: string;
        if (action === "create") {
          if (!columns || columns.length === 0) throw new Error("'columns' is required when creating an index.");
          const prefix = indexType === "INDEX" ? "CREATE INDEX" : `CREATE ${indexType} INDEX`;
          sql = `${prefix} ${escapeId(indexName)} ON ${qTable} (${columns.map(escapeId).join(", ")})`;
        } else {
          sql = `DROP INDEX ${escapeId(indexName)} ON ${qTable}`;
        }
        assertWritable(db.config, sql);
        await db.query(sql);
        return formatToolResult({ success: true, action, indexName, sql });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "manage_view",
    "Create/replace or drop a SQL view.",
    {
      action: z.enum(["create", "drop"]).describe("Action to perform."),
      name: z.string().min(1).describe("View name (or db.view)."),
      querySql: z.string().optional().describe("SELECT query body (required for 'create')."),
      database: z.string().optional().describe("Database name (defaults to active database)."),
    },
    async ({ action, name, querySql, database }) => {
      try {
        const qView = qualifyTable(name, database || db.getActiveProfile().database);
        let sql: string;
        if (action === "create") {
          if (!querySql) throw new Error("'querySql' is required when creating a view.");
          sql = `CREATE OR REPLACE VIEW ${qView} AS ${querySql}`;
        } else {
          sql = `DROP VIEW IF EXISTS ${qView}`;
        }
        assertWritable(db.config, sql);
        await db.query(sql);
        return formatToolResult({ success: true, action, view: name, sql });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );

  server.tool(
    "list_routines",
    "List stored procedures, functions, and triggers in a database.",
    {
      database: z.string().optional().describe("Database name (defaults to active database)."),
    },
    async ({ database }) => {
      try {
        const target = database || db.getActiveProfile().database;
        if (!target) throw new Error("No database specified and no active database selected.");
        const routines = await db.query(
          `SELECT ROUTINE_NAME AS name, ROUTINE_TYPE AS type, DATA_TYPE AS returnType, ROUTINE_DEFINITION AS definition
           FROM information_schema.ROUTINES WHERE ROUTINE_SCHEMA = ? ORDER BY ROUTINE_TYPE, ROUTINE_NAME`,
          [target]
        );
        const triggers = await db.query(
          `SELECT TRIGGER_NAME AS name, EVENT_OBJECT_TABLE AS tableName, ACTION_TIMING AS timing, EVENT_MANIPULATION AS event, ACTION_STATEMENT AS definition
           FROM information_schema.TRIGGERS WHERE TRIGGER_SCHEMA = ? ORDER BY EVENT_OBJECT_TABLE, TRIGGER_NAME`,
          [target]
        );
        return formatToolResult({ database: target, routines, triggers });
      } catch (err) {
        return formatToolError(err);
      }
    }
  );
}
