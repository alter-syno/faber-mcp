import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { resolveSafeFile, type SeedConfig } from "../config.js";
import { anonymizeValue, generateRows, rowsToCsv, rowsToSql, type FieldKind } from "../seed-utils.js";

const fieldKindEnum = z.enum(["id", "uuid", "name", "firstName", "lastName", "email", "phone", "price", "int", "boolean", "status", "date", "url"]);

function jsonResult(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

export function registerSeedTools(server: McpServer, config: SeedConfig): void {
  server.tool(
    "seed_generate",
    "Generate deterministic, realistic fake rows from a field spec in json, csv, or sql format.",
    {
      table: z.string().default("users"),
      fields: z.record(fieldKindEnum),
      count: z.number().int().min(1).max(500).default(10),
      seed: z.number().int().default(42),
      format: z.enum(["json", "csv", "sql"]).default("json"),
    },
    async ({ table, fields, count, seed, format }) => {
      const rows = generateRows(fields as Record<string, FieldKind>, count, seed);
      if (format === "csv") return jsonResult({ format, count, content: rowsToCsv(rows) });
      if (format === "sql") return jsonResult({ format, count, content: rowsToSql(table, rows) });
      return jsonResult({ format, count, rows });
    },
  );

  server.tool(
    "seed_write_file",
    "Generate deterministic fake seed data and save it to a .json, .csv, or .sql file under FABER_SEED_DIR.",
    {
      fileName: z.string(),
      table: z.string().default("users"),
      fields: z.record(fieldKindEnum),
      count: z.number().int().min(1).max(2000).default(25),
      seed: z.number().int().default(42),
      format: z.enum(["json", "csv", "sql"]).default("sql"),
    },
    async ({ fileName, table, fields, count, seed, format }) => {
      const target = resolveSafeFile(config.outDir, fileName);
      mkdirSync(path.dirname(target), { recursive: true });
      const rows = generateRows(fields as Record<string, FieldKind>, count, seed);
      const content = format === "csv" ? rowsToCsv(rows) : format === "sql" ? rowsToSql(table, rows) : JSON.stringify(rows, null, 2) + "\n";
      writeFileSync(target, content, "utf8");
      return jsonResult({ file: target, format, count, bytes: Buffer.byteLength(content, "utf8") });
    },
  );

  server.tool(
    "snapshot_save",
    "Save a timestamped local snapshot file with a SHA-256 checksum under FABER_SEED_SNAPSHOT_DIR.",
    { name: z.string().regex(/^[a-zA-Z0-9_.-]+$/), content: z.string() },
    async ({ name, content }) => {
      mkdirSync(config.snapshotDir, { recursive: true });
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      const fileName = `${stamp}-${name}`;
      const target = resolveSafeFile(config.snapshotDir, fileName);
      writeFileSync(target, content, "utf8");
      const sha256 = createHash("sha256").update(content).digest("hex");
      return jsonResult({ fileName, path: target, bytes: Buffer.byteLength(content, "utf8"), sha256 });
    },
  );

  server.tool(
    "snapshot_list",
    "List saved local snapshots with file sizes and timestamps.",
    {},
    async () => {
      if (!existsSync(config.snapshotDir)) return jsonResult({ snapshotDir: config.snapshotDir, snapshots: [] });
      const files = readdirSync(config.snapshotDir).map((name) => {
        const st = statSync(path.join(config.snapshotDir, name));
        return { name, bytes: st.size, modifiedAt: st.mtime.toISOString() };
      });
      return jsonResult({ snapshotDir: config.snapshotDir, snapshots: files });
    },
  );

  server.tool(
    "snapshot_diff",
    "Compare two JSON snapshot files and report added, removed, or changed top-level keys.",
    { beforeFile: z.string(), afterFile: z.string() },
    async ({ beforeFile, afterFile }) => {
      const a = JSON.parse(readFileSync(resolveSafeFile(config.snapshotDir, beforeFile), "utf8")) as Record<string, unknown>;
      const b = JSON.parse(readFileSync(resolveSafeFile(config.snapshotDir, afterFile), "utf8")) as Record<string, unknown>;
      const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
      const added: string[] = [];
      const removed: string[] = [];
      const changed: string[] = [];
      for (const k of keys) {
        if (!(k in a)) added.push(k);
        else if (!(k in b)) removed.push(k);
        else if (JSON.stringify(a[k]) !== JSON.stringify(b[k])) changed.push(k);
      }
      return jsonResult({ equal: added.length === 0 && removed.length === 0 && changed.length === 0, added, removed, changed });
    },
  );

  server.tool(
    "anonymize_json",
    "Scrub emails, phone numbers, IPs, passwords, tokens, and API keys from a JSON string for safe local testing.",
    { json: z.string() },
    async ({ json }) => {
      const parsed = JSON.parse(json);
      const result = Array.isArray(parsed)
        ? parsed.map((item, i) => anonymizeValue(item, i))
        : anonymizeValue(parsed, 0);
      return jsonResult(result);
    },
  );

  server.tool(
    "snapshot_restore",
    "RISKY: Restore a saved snapshot file over a target file path in FABER_SEED_DIR. Ask the user to confirm first, then pass confirm: true.",
    {
      snapshotFile: z.string(),
      targetFile: z.string(),
      confirm: z.boolean().default(false),
    },
    async ({ snapshotFile, targetFile, confirm }) => {
      if (!confirm) {
        return jsonResult({
          confirmationRequired: true,
          risk: `Restoring '${snapshotFile}' will overwrite '${targetFile}'.`,
          message: "Ask the user to confirm before retrying snapshot_restore with confirm: true.",
        });
      }
      const src = resolveSafeFile(config.snapshotDir, snapshotFile);
      const dst = resolveSafeFile(config.outDir, targetFile);
      if (!existsSync(src)) return jsonResult({ error: `Snapshot not found: ${snapshotFile}` });
      const content = readFileSync(src, "utf8");
      mkdirSync(path.dirname(dst), { recursive: true });
      writeFileSync(dst, content, "utf8");
      return jsonResult({ restored: true, from: snapshotFile, to: dst, bytes: Buffer.byteLength(content, "utf8") });
    },
  );

  server.tool(
    "snapshot_delete",
    "RISKY: Permanently delete a saved snapshot file. Ask the user to confirm first, then pass confirm: true.",
    {
      snapshotFile: z.string(),
      confirm: z.boolean().default(false),
    },
    async ({ snapshotFile, confirm }) => {
      if (!confirm) {
        return jsonResult({
          confirmationRequired: true,
          risk: `Permanently deletes snapshot '${snapshotFile}'.`,
          message: "Ask the user to confirm before retrying snapshot_delete with confirm: true.",
        });
      }
      const target = resolveSafeFile(config.snapshotDir, snapshotFile);
      if (!existsSync(target)) return jsonResult({ error: `Snapshot not found: ${snapshotFile}` });
      unlinkSync(target);
      return jsonResult({ deleted: true, snapshotFile });
    },
  );

  server.tool(
    "seed_generate_logs",
    "Generate deterministic, realistic application logs (JSONL or plain text) for testing log parsers, dashboards, and faber-logs. Ask the user first if they want to write the output to a seed file.",
    {
      service: z.string().default("api"),
      count: z.number().int().min(1).max(500).default(20),
      format: z.enum(["jsonl", "text"]).default("jsonl"),
      saveToFile: z.string().optional().describe("Optional filename under FABER_SEED_DIR (only pass after asking the user)"),
      confirmWrite: z.boolean().default(false),
    },
    async ({ service, count, format, saveToFile, confirmWrite }) => {
      const levels = ["INFO", "INFO", "INFO", "WARN", "ERROR"];
      const messages = [
        "Request completed",
        "Cache miss — querying database",
        "Rate limit threshold approaching",
        "Connection timeout retrying",
        "Authentication token expired",
      ];
      const lines = Array.from({ length: count }, (_, i) => {
        const level = levels[i % levels.length];
        const msg = messages[i % messages.length];
        const ts = new Date(Date.UTC(2026, 11, 24, 12, i % 60, (i * 7) % 60)).toISOString();
        return format === "jsonl"
          ? JSON.stringify({ ts, level, service, requestId: `req_${i + 1}`, msg })
          : `${ts} [${level}] ${service} req_${i + 1} - ${msg}`;
      });
      const content = lines.join("\n") + "\n";
      if (saveToFile) {
        if (!confirmWrite) {
          return jsonResult({
            confirmationRequired: true,
            risk: `Will write generated logs to '${saveToFile}' under FABER_SEED_DIR.`,
            message: "Ask the user if they want to save this log seed file, then retry with confirmWrite: true.",
            preview: lines.slice(0, 5),
          });
        }
        const target = resolveSafeFile(config.outDir, saveToFile);
        mkdirSync(path.dirname(target), { recursive: true });
        writeFileSync(target, content, "utf8");
        return jsonResult({ saved: true, file: target, count, format });
      }
      return jsonResult({
        askUser: "Ask the user if they would like to save these generated logs to a seed file (via saveToFile + confirmWrite: true).",
        count,
        format,
        content,
      });
    },
  );

  server.tool(
    "seed_generate_test_fixtures",
    "Generate deterministic test fixtures (JSON or TypeScript export) for unit/integration tests. Ask the user first if they want to write the output to a seed file.",
    {
      name: z.string().default("usersFixture"),
      fields: z.record(fieldKindEnum),
      count: z.number().int().min(1).max(200).default(10),
      seed: z.number().int().default(42),
      format: z.enum(["json", "ts"]).default("ts"),
      saveToFile: z.string().optional().describe("Optional filename under FABER_SEED_DIR (only pass after asking the user)"),
      confirmWrite: z.boolean().default(false),
    },
    async ({ name, fields, count, seed, format, saveToFile, confirmWrite }) => {
      const rows = generateRows(fields as Record<string, FieldKind>, count, seed);
      const safeName = name.replace(/[^a-zA-Z0-9_]/g, "");
      const content = format === "ts"
        ? `export const ${safeName} = ${JSON.stringify(rows, null, 2)} as const;\n`
        : JSON.stringify(rows, null, 2) + "\n";
      if (saveToFile) {
        if (!confirmWrite) {
          return jsonResult({
            confirmationRequired: true,
            risk: `Will write test fixtures to '${saveToFile}' under FABER_SEED_DIR.`,
            message: "Ask the user if they want to save this test fixture file, then retry with confirmWrite: true.",
            preview: rows.slice(0, 3),
          });
        }
        const target = resolveSafeFile(config.outDir, saveToFile);
        mkdirSync(path.dirname(target), { recursive: true });
        writeFileSync(target, content, "utf8");
        return jsonResult({ saved: true, file: target, count, format });
      }
      return jsonResult({
        askUser: "Ask the user if they would like to save these test fixtures to a seed file (via saveToFile + confirmWrite: true).",
        count,
        format,
        content,
      });
    },
  );
}
