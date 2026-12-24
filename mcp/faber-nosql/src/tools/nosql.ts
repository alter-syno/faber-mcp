import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import type { NoSqlConfig } from "../config.js";
import { inferSchema, probePort, sendRedisCommand } from "../nosql-utils.js";

const BLOCKED_REDIS = new Set(["KEYS", "FLUSHALL", "FLUSHDB", "SHUTDOWN", "CONFIG"]);
const READ_ONLY_REDIS_BLOCKED = new Set(["SET", "DEL", "EXPIRE", "INCR", "DECR", "HSET", "LPUSH", "RPUSH", "SADD", "ZADD"]);

function jsonResult(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function loadStore<T>(filePath: string, fallback: T): T {
  if (!existsSync(filePath)) return fallback;
  try { return JSON.parse(readFileSync(filePath, "utf8")) as T; } catch { return fallback; }
}

function saveStore(filePath: string, value: unknown): void {
  mkdirSync(path.dirname(filePath), { recursive: true });
  writeFileSync(filePath, JSON.stringify(value, null, 2) + "\n", "utf8");
}

export function registerNoSqlTools(server: McpServer, config: NoSqlConfig): void {
  const kvFile = path.join(config.dataDir, "kv.json");

  server.tool(
    "detect_nosql_servers",
    "Auto-detect running local NoSQL servers (MongoDB, Redis/Valkey, CouchDB, Meilisearch) via TCP port probing.",
    { host: z.string().default("127.0.0.1") },
    async ({ host }) => {
      const candidates = [
        { name: "MongoDB", port: 27017 },
        { name: "Redis / Valkey", port: 6379 },
        { name: "CouchDB", port: 5984 },
        { name: "Meilisearch", port: 7700 },
      ];
      const results = await Promise.all(
        candidates.map(async (c) => ({ ...c, host, running: await probePort(host, c.port) })),
      );
      return jsonResult({ host, servers: results });
    },
  );

  server.tool(
    "redis_command",
    "Send a command to local Redis/Valkey using pure-JS RESP. Risky commands (KEYS, FLUSHALL, FLUSHDB, SHUTDOWN, CONFIG) require user confirmation and confirm: true.",
    {
      command: z.string().describe("Redis command name, e.g. PING, GET, SET, TTL, TYPE, DBSIZE, FLUSHDB"),
      args: z.array(z.string()).default([]),
      host: z.string().optional(),
      port: z.number().int().optional(),
      confirm: z.boolean().default(false).describe("Must be true after user confirms risky/destructive commands"),
    },
    async ({ command, args, host, port, confirm }) => {
      const upper = command.toUpperCase();
      if (config.readOnly && (READ_ONLY_REDIS_BLOCKED.has(upper) || BLOCKED_REDIS.has(upper))) {
        return jsonResult({ error: `FABER_NOSQL_READ_ONLY=true blocks '${upper}'.` });
      }
      if (BLOCKED_REDIS.has(upper) && !confirm) {
        return jsonResult({
          confirmationRequired: true,
          risk: `Redis command '${upper}' is potentially destructive or expensive (e.g. KEYS blocks Redis, FLUSHDB/FLUSHALL deletes data).`,
          message: `Ask the user to confirm before retrying redis_command '${upper}' with confirm: true.`,
        });
      }
      const raw = await sendRedisCommand(host || config.redisHost, port || config.redisPort, [upper, ...args]);
      return jsonResult({ command: upper, args, rawResponse: raw });
    },
  );

  server.tool(
    "redis_scan",
    "Safely paginate Redis/Valkey keys using SCAN with pattern and count.",
    {
      cursor: z.string().default("0"),
      pattern: z.string().default("*"),
      count: z.number().int().min(1).max(200).default(50),
      host: z.string().optional(),
      port: z.number().int().optional(),
    },
    async ({ cursor, pattern, count, host, port }) => {
      const raw = await sendRedisCommand(host || config.redisHost, port || config.redisPort, [
        "SCAN", cursor, "MATCH", pattern, "COUNT", String(count),
      ]);
      return jsonResult({ cursor, pattern, count, rawResponse: raw });
    },
  );

  server.tool(
    "redis_info",
    "Inspect Redis/Valkey server INFO stats (memory, clients, version, keyspace).",
    {
      section: z.string().optional().describe("Optional section: server, memory, stats, keyspace"),
      host: z.string().optional(),
      port: z.number().int().optional(),
    },
    async ({ section, host, port }) => {
      const args = section ? ["INFO", section] : ["INFO"];
      const raw = await sendRedisCommand(host || config.redisHost, port || config.redisPort, args);
      return jsonResult({ section: section || "all", rawResponse: raw });
    },
  );

  server.tool(
    "redis_ttl",
    "Check the remaining TTL (seconds) and type of a Redis/Valkey key.",
    {
      key: z.string(),
      host: z.string().optional(),
      port: z.number().int().optional(),
    },
    async ({ key, host, port }) => {
      const h = host || config.redisHost;
      const p = port || config.redisPort;
      const [ttl, type] = await Promise.all([
        sendRedisCommand(h, p, ["TTL", key]),
        sendRedisCommand(h, p, ["TYPE", key]),
      ]);
      return jsonResult({ key, type, ttl });
    },
  );

  server.tool(
    "kv_store_set",
    "Store a key-value entry in the local file-backed JSON KV store.",
    { key: z.string(), value: z.unknown() },
    async ({ key, value }) => {
      if (config.readOnly) return jsonResult({ error: "FABER_NOSQL_READ_ONLY=true blocks write operations." });
      const store = loadStore<Record<string, unknown>>(kvFile, {});
      store[key] = value;
      saveStore(kvFile, store);
      return jsonResult({ ok: true, key });
    },
  );

  server.tool(
    "kv_store_get",
    "Read a key from the local file-backed JSON KV store.",
    { key: z.string() },
    async ({ key }) => {
      const store = loadStore<Record<string, unknown>>(kvFile, {});
      return jsonResult({ key, exists: key in store, value: store[key] ?? null });
    },
  );

  server.tool(
    "kv_store_list",
    "List keys in the local JSON KV store matching an optional prefix.",
    { prefix: z.string().default("") },
    async ({ prefix }) => {
      const store = loadStore<Record<string, unknown>>(kvFile, {});
      const keys = Object.keys(store).filter((k) => k.startsWith(prefix)).sort();
      return jsonResult({ count: keys.length, keys });
    },
  );

  server.tool(
    "doc_insert",
    "Insert a JSON document into a local collection file.",
    { collection: z.string().regex(/^[a-zA-Z0-9_-]+$/), doc: z.record(z.unknown()) },
    async ({ collection, doc }) => {
      if (config.readOnly) return jsonResult({ error: "FABER_NOSQL_READ_ONLY=true blocks write operations." });
      const colFile = path.join(config.dataDir, "collections", `${collection}.json`);
      const docs = loadStore<Record<string, unknown>[]>(colFile, []);
      const record = { _id: `${Date.now()}-${docs.length + 1}`, ...doc };
      docs.push(record);
      saveStore(colFile, docs);
      return jsonResult({ collection, inserted: record });
    },
  );

  server.tool(
    "doc_find",
    "Query documents from a local collection with optional exact-match filter and limit.",
    {
      collection: z.string().regex(/^[a-zA-Z0-9_-]+$/),
      filter: z.record(z.unknown()).optional(),
      limit: z.number().int().min(1).max(200).default(50),
    },
    async ({ collection, filter = {}, limit }) => {
      const colFile = path.join(config.dataDir, "collections", `${collection}.json`);
      const docs = loadStore<Record<string, unknown>[]>(colFile, []);
      const matched = docs.filter((d) => Object.entries(filter).every(([k, v]) => d[k] === v)).slice(0, limit);
      return jsonResult({ collection, count: matched.length, docs: matched });
    },
  );

  server.tool(
    "doc_infer_schema",
    "Infer field names and types from a sample of documents in a local collection.",
    {
      collection: z.string().regex(/^[a-zA-Z0-9_-]+$/),
      sampleSize: z.number().int().min(1).max(100).default(25),
    },
    async ({ collection, sampleSize }) => {
      const colFile = path.join(config.dataDir, "collections", `${collection}.json`);
      const docs = loadStore<Record<string, unknown>[]>(colFile, []).slice(0, sampleSize);
      return jsonResult({ collection, sampled: docs.length, schema: inferSchema(docs) });
    },
  );

  server.tool(
    "kv_store_delete",
    "RISKY: Delete a key from the local JSON KV store. Ask the user to confirm first, then pass confirm: true.",
    { key: z.string(), confirm: z.boolean().default(false) },
    async ({ key, confirm }) => {
      if (config.readOnly) return jsonResult({ error: "FABER_NOSQL_READ_ONLY=true blocks write operations." });
      if (!confirm) return jsonResult({ confirmationRequired: true, risk: `Deleting KV key '${key}'.`, message: "Ask the user to confirm before retrying with confirm: true." });
      const store = loadStore<Record<string, unknown>>(kvFile, {});
      const existed = key in store;
      delete store[key];
      saveStore(kvFile, store);
      return jsonResult({ key, deleted: existed });
    },
  );

  server.tool(
    "kv_store_clear",
    "RISKY: Clear all keys in the local JSON KV store. Ask the user to confirm first, then pass confirm: true.",
    { confirm: z.boolean().default(false) },
    async ({ confirm }) => {
      if (config.readOnly) return jsonResult({ error: "FABER_NOSQL_READ_ONLY=true blocks write operations." });
      if (!confirm) return jsonResult({ confirmationRequired: true, risk: "Clears every key in the local KV store.", message: "Ask the user to confirm before retrying with confirm: true." });
      saveStore(kvFile, {});
      return jsonResult({ cleared: true });
    },
  );

  server.tool(
    "doc_update",
    "Update documents matching a filter in a local collection.",
    {
      collection: z.string().regex(/^[a-zA-Z0-9_-]+$/),
      filter: z.record(z.unknown()),
      patch: z.record(z.unknown()),
    },
    async ({ collection, filter, patch }) => {
      if (config.readOnly) return jsonResult({ error: "FABER_NOSQL_READ_ONLY=true blocks write operations." });
      const colFile = path.join(config.dataDir, "collections", `${collection}.json`);
      const docs = loadStore<Record<string, unknown>[]>(colFile, []);
      let updated = 0;
      const next = docs.map((d) => {
        if (Object.entries(filter).every(([k, v]) => d[k] === v)) {
          updated++;
          return { ...d, ...patch };
        }
        return d;
      });
      saveStore(colFile, next);
      return jsonResult({ collection, updated });
    },
  );

  server.tool(
    "doc_delete",
    "RISKY: Delete documents matching a filter from a local collection. Ask the user to confirm first, then pass confirm: true.",
    {
      collection: z.string().regex(/^[a-zA-Z0-9_-]+$/),
      filter: z.record(z.unknown()),
      confirm: z.boolean().default(false),
    },
    async ({ collection, filter, confirm }) => {
      if (config.readOnly) return jsonResult({ error: "FABER_NOSQL_READ_ONLY=true blocks write operations." });
      if (!confirm) return jsonResult({ confirmationRequired: true, risk: `Deleting matching docs from '${collection}'.`, message: "Ask the user to confirm before retrying with confirm: true." });
      const colFile = path.join(config.dataDir, "collections", `${collection}.json`);
      const docs = loadStore<Record<string, unknown>[]>(colFile, []);
      const kept = docs.filter((d) => !Object.entries(filter).every(([k, v]) => d[k] === v));
      saveStore(colFile, kept);
      return jsonResult({ collection, deleted: docs.length - kept.length });
    },
  );

  server.tool(
    "doc_drop_collection",
    "RISKY: Drop (wipe) an entire local collection. Ask the user to confirm first, then pass confirm: true.",
    {
      collection: z.string().regex(/^[a-zA-Z0-9_-]+$/),
      confirm: z.boolean().default(false),
    },
    async ({ collection, confirm }) => {
      if (config.readOnly) return jsonResult({ error: "FABER_NOSQL_READ_ONLY=true blocks write operations." });
      if (!confirm) return jsonResult({ confirmationRequired: true, risk: `Drops all documents in '${collection}'.`, message: "Ask the user to confirm before retrying with confirm: true." });
      const colFile = path.join(config.dataDir, "collections", `${collection}.json`);
      saveStore(colFile, []);
      return jsonResult({ collection, dropped: true });
    },
  );
}
