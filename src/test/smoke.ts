import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

function parseJsonResult(res: unknown): Record<string, unknown> {
  const r = res as { content?: Array<{ type: string; text: string }>; isError?: boolean };
  const text = r.content?.[0]?.text ?? "";
  if (r.isError) {
    throw new Error(`MCP tool returned error: ${text}`);
  }
  return JSON.parse(text) as Record<string, unknown>;
}

async function main() {
  const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), "faber-sql-smoke-"));
  const testDb = `faber_sql_smoke_${Date.now()}`;
  const serverEntry = path.resolve(process.cwd(), "dist", "index.js");

  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [serverEntry],
    env: {
      ...process.env,
      FABER_SQL_DIR: tmpDir,
      FABER_SQL_EXPORT_DIR: tmpDir,
    },
  });

  const client = new Client({ name: "faber-sql-smoke-test", version: "1.0.0" });
  await client.connect(transport);

  try {
    const toolsList = await client.listTools();
    console.log(`Registered tools (${toolsList.tools.length}):`, toolsList.tools.map((t) => t.name).join(", "));
    assert.ok(toolsList.tools.length >= 39, "Expected at least 39 tools");

    const detected = parseJsonResult(await client.callTool({ name: "detect_servers", arguments: {} }));
    console.log("Detected stacks:", (detected.detectedStacks as Array<{ name: string; reachable: boolean }>).map((s) => `${s.name} [reachable=${s.reachable}]`).join("; "));

    const conn = parseJsonResult(await client.callTool({ name: "test_connection", arguments: {} }));
    console.log("Connected to:", (conn.server as Record<string, unknown>).version, "type:", (conn.server as Record<string, unknown>).serverType);
    assert.equal(conn.connected, true);

    await client.callTool({
      name: "create_database",
      arguments: { name: testDb, useAfterCreate: true },
    });

    await client.callTool({
      name: "create_table",
      arguments: {
        table: "users",
        columns: [
          { name: "id", type: "INT", nullable: false, primaryKey: true, autoIncrement: true },
          { name: "name", type: "VARCHAR(100)", nullable: false },
          { name: "email", type: "VARCHAR(150)", nullable: false, unique: true },
          { name: "role", type: "VARCHAR(50)", nullable: false, defaultValue: "'member'" },
        ],
      },
    });

    const inserted = parseJsonResult(
      await client.callTool({
        name: "crud_insert",
        arguments: {
          table: "users",
          data: [
            { name: "Alice", email: "alice@faber.local", role: "admin" },
            { name: "Bob", email: "bob@faber.local" },
          ],
        },
      })
    );
    assert.equal(inserted.affectedRows, 2);

    const updated = parseJsonResult(
      await client.callTool({
        name: "crud_update",
        arguments: { table: "users", data: { role: "editor" }, where: { email: "bob@faber.local" } },
      })
    );
    assert.equal(updated.affectedRows, 1);

    const selected = parseJsonResult(
      await client.callTool({ name: "crud_select", arguments: { table: "users", orderBy: "id ASC" } })
    );
    assert.equal(selected.rowCount, 2);
    const count = parseJsonResult(
      await client.callTool({ name: "crud_count", arguments: { table: "users", where: { role: "editor" } } })
    );
    assert.equal(count.count, 1);

    const dbDump = parseJsonResult(
      await client.callTool({ name: "export_database", arguments: { database: testDb, outputPath: "dump.sql" } })
    );
    assert.equal(dbDump.exported, true);
    const csvDump = parseJsonResult(
      await client.callTool({ name: "export_table", arguments: { table: "users", format: "csv", outputPath: "users.csv" } })
    );
    assert.equal(csvDump.exported, true);
    const jsonDump = parseJsonResult(
      await client.callTool({ name: "export_table", arguments: { table: "users", format: "json", outputPath: "users.json" } })
    );
    assert.equal(jsonDump.exported, true);

    const writeRes = parseJsonResult(
      await client.callTool({
        name: "sql_file_write",
        arguments: {
          filePath: "seed.sql",
          content: "INSERT INTO users (name, email, role) VALUES ('Charlie', 'charlie@faber.local', 'viewer');\n",
        },
      })
    );
    assert.equal(writeRes.written, true);
    const readRes = parseJsonResult(await client.callTool({ name: "sql_file_read", arguments: { filePath: "seed.sql" } }));
    assert.ok(String(readRes.content).includes("Charlie"));
    const execRes = parseJsonResult(await client.callTool({ name: "sql_file_execute", arguments: { filePath: "seed.sql" } }));
    assert.equal(execRes.executed, 1);
    const afterSeed = parseJsonResult(await client.callTool({ name: "crud_count", arguments: { table: "users" } }));
    assert.equal(afterSeed.count, 3);
    const delFileRes = parseJsonResult(await client.callTool({ name: "sql_file_delete", arguments: { filePath: "seed.sql" } }));
    assert.equal(delFileRes.deleted, true);

    const deleted = parseJsonResult(
      await client.callTool({ name: "crud_delete", arguments: { table: "users", where: { email: "charlie@faber.local" } } })
    );
    assert.equal(deleted.affectedRows, 1);

    const desc = parseJsonResult(await client.callTool({ name: "describe_table", arguments: { table: "users" } }));
    assert.ok(String(desc.createStatement).includes("CREATE TABLE"));

    await client.callTool({ name: "drop_database", arguments: { name: testDb } });
    console.log("ALL SMOKE TESTS PASSED!");
  } finally {
    await client.close();
    await fs.rm(tmpDir, { recursive: true, force: true }).catch(() => {});
  }
}

main().catch((err) => {
  console.error("Smoke test failed:", err);
  process.exit(1);
});
