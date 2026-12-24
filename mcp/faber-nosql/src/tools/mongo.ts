import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { Document, IndexDirection } from "mongodb";
import { z } from "zod";
import { detectLocalMongoTools, normalizeFilter, type MongoManager } from "../mongo-client.js";
import { inferSchema } from "../nosql-utils.js";

const RISKY_MONGO_COMMANDS = new Set([
  "drop",
  "dropDatabase",
  "dropIndexes",
  "dropUser",
  "dropAllUsersFromDatabase",
  "shutdown",
  "compact",
  "renameCollection",
]);

function jsonResult(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function readOnlyError(action: string) {
  return jsonResult({ error: `FABER_NOSQL_READ_ONLY=true blocks '${action}'.` });
}

function confirmError(risk: string, tool: string) {
  return jsonResult({
    confirmationRequired: true,
    risk,
    message: `Ask the user to confirm before retrying ${tool} with confirm: true.`,
  });
}

export function registerMongoTools(server: McpServer, mongo: MongoManager): void {
  server.tool(
    "mongo_detect_tools",
    "Detect installed local MongoDB Compass, mongosh, and mongod binaries plus current MongoDB URI.",
    {},
    async () => jsonResult({
      currentUri: mongo.getUri(),
      defaultDb: mongo.getDefaultDb(),
      installed: detectLocalMongoTools(),
    }),
  );

  server.tool(
    "mongo_connect",
    "Connect or switch active MongoDB connection URI and default database (Compass-style connection switch).",
    {
      uri: z.string().optional().describe("MongoDB URI, e.g. mongodb://127.0.0.1:27017"),
      database: z.string().optional().describe("Default database name"),
    },
    async ({ uri, database }) => {
      const client = await mongo.connect(uri, database);
      const ping = await client.db("admin").command({ ping: 1 });
      return jsonResult({ connected: true, uri: mongo.getUri(), defaultDb: mongo.getDefaultDb(), ping });
    },
  );

  server.tool(
    "mongo_server_status",
    "Inspect MongoDB server version, uptime, connections, memory, and storage engine (mongosh db.serverStatus()).",
    {},
    async () => {
      const client = await mongo.getClient();
      const status = await client.db("admin").command({ serverStatus: 1 });
      return jsonResult({
        version: status.version,
        process: status.process,
        uptimeSeconds: status.uptime,
        connections: status.connections,
        storageEngine: status.storageEngine?.name,
        mem: status.mem,
      });
    },
  );

  server.tool(
    "mongo_list_databases",
    "List all MongoDB databases with size on disk (mongosh show dbs).",
    {},
    async () => {
      const client = await mongo.getClient();
      const res = await client.db("admin").admin().listDatabases();
      return jsonResult({ databases: res.databases, totalSize: res.totalSize });
    },
  );

  server.tool(
    "mongo_db_stats",
    "Get database statistics (collections, objects, dataSize, storageSize, indexes).",
    { database: z.string().optional() },
    async ({ database }) => {
      const db = await mongo.getDb(database);
      return jsonResult(await db.stats());
    },
  );

  server.tool(
    "mongo_drop_database",
    "RISKY: Drop an entire MongoDB database. Ask the user to confirm first, then pass confirm: true.",
    { database: z.string(), confirm: z.boolean().default(false) },
    async ({ database, confirm }) => {
      if (mongo.readOnly) return readOnlyError("mongo_drop_database");
      if (!confirm) return confirmError(`Drops the entire MongoDB database '${database}'.`, "mongo_drop_database");
      const db = await mongo.getDb(database);
      const dropped = await db.dropDatabase();
      return jsonResult({ database, dropped });
    },
  );

  server.tool(
    "mongo_list_collections",
    "List collections and views in a MongoDB database (mongosh show collections).",
    { database: z.string().optional() },
    async ({ database }) => {
      const db = await mongo.getDb(database);
      const cols = await db.listCollections().toArray();
      return jsonResult({ database: db.databaseName, count: cols.length, collections: cols.map((c) => ({ name: c.name, type: c.type })) });
    },
  );

  server.tool(
    "mongo_create_collection",
    "Create a new MongoDB collection (with optional capped size/max options).",
    {
      collection: z.string(),
      database: z.string().optional(),
      capped: z.boolean().optional(),
      size: z.number().int().optional(),
      max: z.number().int().optional(),
    },
    async ({ collection, database, capped, size, max }) => {
      if (mongo.readOnly) return readOnlyError("mongo_create_collection");
      const db = await mongo.getDb(database);
      await db.createCollection(collection, { capped, size, max });
      return jsonResult({ database: db.databaseName, collection, created: true });
    },
  );

  server.tool(
    "mongo_collection_stats",
    "Inspect MongoDB collection count, storage size, average doc size, and index count.",
    { collection: z.string(), database: z.string().optional() },
    async ({ collection, database }) => {
      const db = await mongo.getDb(database);
      const stats = await db.command({ collStats: collection });
      return jsonResult({
        ns: stats.ns,
        count: stats.count,
        size: stats.size,
        storageSize: stats.storageSize,
        avgObjSize: stats.avgObjSize,
        nindexes: stats.nindexes,
        totalIndexSize: stats.totalIndexSize,
      });
    },
  );

  server.tool(
    "mongo_rename_collection",
    "Rename a MongoDB collection.",
    {
      from: z.string(),
      to: z.string(),
      database: z.string().optional(),
      dropTarget: z.boolean().default(false),
      confirm: z.boolean().default(false),
    },
    async ({ from, to, database, dropTarget, confirm }) => {
      if (mongo.readOnly) return readOnlyError("mongo_rename_collection");
      if (dropTarget && !confirm) return confirmError(`Renaming '${from}' to '${to}' with dropTarget=true overwrites '${to}'.`, "mongo_rename_collection");
      const db = await mongo.getDb(database);
      await db.collection(from).rename(to, { dropTarget });
      return jsonResult({ database: db.databaseName, from, to, renamed: true });
    },
  );

  server.tool(
    "mongo_drop_collection",
    "RISKY: Drop a MongoDB collection and all its documents. Ask the user to confirm first, then pass confirm: true.",
    { collection: z.string(), database: z.string().optional(), confirm: z.boolean().default(false) },
    async ({ collection, database, confirm }) => {
      if (mongo.readOnly) return readOnlyError("mongo_drop_collection");
      if (!confirm) return confirmError(`Drops MongoDB collection '${collection}'.`, "mongo_drop_collection");
      const db = await mongo.getDb(database);
      const dropped = await db.collection(collection).drop();
      return jsonResult({ database: db.databaseName, collection, dropped });
    },
  );

  server.tool(
    "mongo_find",
    "Query MongoDB documents with filter, projection, sort, skip, and limit (Compass Find tab / mongosh find()).",
    {
      collection: z.string(),
      database: z.string().optional(),
      filter: z.record(z.unknown()).default({}),
      projection: z.record(z.number()).optional(),
      sort: z.record(z.union([z.literal(1), z.literal(-1)])).optional(),
      skip: z.number().int().min(0).default(0),
      limit: z.number().int().min(1).max(200).default(25),
    },
    async ({ collection, database, filter, projection, sort, skip, limit }) => {
      const db = await mongo.getDb(database);
      const cursor = db.collection(collection).find(normalizeFilter(filter), { projection }).skip(skip).limit(limit);
      if (sort) cursor.sort(sort);
      const docs = await cursor.toArray();
      return jsonResult({ database: db.databaseName, collection, count: docs.length, docs });
    },
  );

  server.tool(
    "mongo_find_one",
    "Fetch a single MongoDB document matching a filter (mongosh findOne()).",
    {
      collection: z.string(),
      database: z.string().optional(),
      filter: z.record(z.unknown()).default({}),
      projection: z.record(z.number()).optional(),
    },
    async ({ collection, database, filter, projection }) => {
      const db = await mongo.getDb(database);
      const doc = await db.collection(collection).findOne(normalizeFilter(filter), { projection });
      return jsonResult({ database: db.databaseName, collection, found: Boolean(doc), doc });
    },
  );

  server.tool(
    "mongo_count",
    "Count MongoDB documents matching a filter (mongosh countDocuments()).",
    { collection: z.string(), database: z.string().optional(), filter: z.record(z.unknown()).default({}) },
    async ({ collection, database, filter }) => {
      const db = await mongo.getDb(database);
      const count = await db.collection(collection).countDocuments(normalizeFilter(filter));
      return jsonResult({ database: db.databaseName, collection, count });
    },
  );

  server.tool(
    "mongo_distinct",
    "Return distinct values for a field in a MongoDB collection (mongosh distinct()).",
    {
      collection: z.string(),
      field: z.string(),
      database: z.string().optional(),
      filter: z.record(z.unknown()).default({}),
    },
    async ({ collection, field, database, filter }) => {
      const db = await mongo.getDb(database);
      const values = await db.collection(collection).distinct(field, normalizeFilter(filter));
      return jsonResult({ database: db.databaseName, collection, field, count: values.length, values });
    },
  );

  server.tool(
    "mongo_insert_one",
    "Insert a single document into a MongoDB collection (mongosh insertOne()).",
    { collection: z.string(), doc: z.record(z.unknown()), database: z.string().optional() },
    async ({ collection, doc, database }) => {
      if (mongo.readOnly) return readOnlyError("mongo_insert_one");
      const db = await mongo.getDb(database);
      const res = await db.collection(collection).insertOne(doc as Document);
      return jsonResult({ database: db.databaseName, collection, acknowledged: res.acknowledged, insertedId: res.insertedId });
    },
  );

  server.tool(
    "mongo_insert_many",
    "Insert multiple documents into a MongoDB collection (mongosh insertMany()).",
    { collection: z.string(), docs: z.array(z.record(z.unknown())).min(1), database: z.string().optional() },
    async ({ collection, docs, database }) => {
      if (mongo.readOnly) return readOnlyError("mongo_insert_many");
      const db = await mongo.getDb(database);
      const res = await db.collection(collection).insertMany(docs as Document[]);
      return jsonResult({ database: db.databaseName, collection, insertedCount: res.insertedCount, insertedIds: res.insertedIds });
    },
  );

  server.tool(
    "mongo_update_one",
    "Update the first matching document in a MongoDB collection (mongosh updateOne()).",
    {
      collection: z.string(),
      filter: z.record(z.unknown()),
      update: z.record(z.unknown()).describe("MongoDB update operators, e.g. { $set: { role: 'admin' } }"),
      upsert: z.boolean().default(false),
      database: z.string().optional(),
    },
    async ({ collection, filter, update, upsert, database }) => {
      if (mongo.readOnly) return readOnlyError("mongo_update_one");
      const db = await mongo.getDb(database);
      const res = await db.collection(collection).updateOne(normalizeFilter(filter), update as Document, { upsert });
      return jsonResult({ matchedCount: res.matchedCount, modifiedCount: res.modifiedCount, upsertedId: res.upsertedId });
    },
  );

  server.tool(
    "mongo_update_many",
    "Update all matching documents in a MongoDB collection (mongosh updateMany()).",
    {
      collection: z.string(),
      filter: z.record(z.unknown()),
      update: z.record(z.unknown()),
      upsert: z.boolean().default(false),
      database: z.string().optional(),
    },
    async ({ collection, filter, update, upsert, database }) => {
      if (mongo.readOnly) return readOnlyError("mongo_update_many");
      const db = await mongo.getDb(database);
      const res = await db.collection(collection).updateMany(normalizeFilter(filter), update as Document, { upsert });
      return jsonResult({ matchedCount: res.matchedCount, modifiedCount: res.modifiedCount, upsertedId: res.upsertedId });
    },
  );

  server.tool(
    "mongo_delete_one",
    "RISKY: Delete the first matching document in a MongoDB collection. Ask the user to confirm first, then pass confirm: true.",
    {
      collection: z.string(),
      filter: z.record(z.unknown()),
      database: z.string().optional(),
      confirm: z.boolean().default(false),
    },
    async ({ collection, filter, database, confirm }) => {
      if (mongo.readOnly) return readOnlyError("mongo_delete_one");
      if (!confirm) return confirmError(`Deletes one document matching ${JSON.stringify(filter)} from '${collection}'.`, "mongo_delete_one");
      const db = await mongo.getDb(database);
      const res = await db.collection(collection).deleteOne(normalizeFilter(filter));
      return jsonResult({ collection, deletedCount: res.deletedCount });
    },
  );

  server.tool(
    "mongo_delete_many",
    "RISKY: Delete all matching documents in a MongoDB collection. Ask the user to confirm first, then pass confirm: true.",
    {
      collection: z.string(),
      filter: z.record(z.unknown()),
      database: z.string().optional(),
      confirm: z.boolean().default(false),
    },
    async ({ collection, filter, database, confirm }) => {
      if (mongo.readOnly) return readOnlyError("mongo_delete_many");
      if (!confirm) return confirmError(`Deletes ALL documents matching ${JSON.stringify(filter)} from '${collection}'.`, "mongo_delete_many");
      const db = await mongo.getDb(database);
      const res = await db.collection(collection).deleteMany(normalizeFilter(filter));
      return jsonResult({ collection, deletedCount: res.deletedCount });
    },
  );

  server.tool(
    "mongo_aggregate",
    "Run a MongoDB aggregation pipeline (Compass Aggregations tab / mongosh aggregate()).",
    {
      collection: z.string(),
      pipeline: z.array(z.record(z.unknown())),
      database: z.string().optional(),
      explain: z.boolean().default(false),
    },
    async ({ collection, pipeline, database, explain }) => {
      const db = await mongo.getDb(database);
      const cursor = db.collection(collection).aggregate(pipeline as Document[]);
      if (explain) return jsonResult(await cursor.explain());
      const docs = await cursor.toArray();
      return jsonResult({ database: db.databaseName, collection, count: docs.length, docs });
    },
  );

  server.tool(
    "mongo_infer_schema",
    "Compass-style schema analyzer: sample documents from a MongoDB collection and infer field types.",
    {
      collection: z.string(),
      database: z.string().optional(),
      sampleSize: z.number().int().min(1).max(200).default(50),
    },
    async ({ collection, database, sampleSize }) => {
      const db = await mongo.getDb(database);
      const docs = await db.collection(collection).aggregate([{ $sample: { size: sampleSize } }]).toArray();
      return jsonResult({ database: db.databaseName, collection, sampled: docs.length, schema: inferSchema(docs) });
    },
  );

  server.tool(
    "mongo_list_indexes",
    "List all indexes on a MongoDB collection (Compass Indexes tab / mongosh getIndexes()).",
    { collection: z.string(), database: z.string().optional() },
    async ({ collection, database }) => {
      const db = await mongo.getDb(database);
      const indexes = await db.collection(collection).indexes();
      return jsonResult({ database: db.databaseName, collection, indexes });
    },
  );

  server.tool(
    "mongo_create_index",
    "Create an index on a MongoDB collection (mongosh createIndex()).",
    {
      collection: z.string(),
      keys: z.record(z.union([z.literal(1), z.literal(-1), z.literal("text"), z.literal("2dsphere")])),
      unique: z.boolean().default(false),
      name: z.string().optional(),
      database: z.string().optional(),
    },
    async ({ collection, keys, unique, name, database }) => {
      if (mongo.readOnly) return readOnlyError("mongo_create_index");
      const db = await mongo.getDb(database);
      const indexName = await db.collection(collection).createIndex(keys as Record<string, IndexDirection>, { unique, name });
      return jsonResult({ database: db.databaseName, collection, indexName });
    },
  );

  server.tool(
    "mongo_drop_index",
    "RISKY: Drop an index from a MongoDB collection. Ask the user to confirm first, then pass confirm: true.",
    {
      collection: z.string(),
      indexName: z.string(),
      database: z.string().optional(),
      confirm: z.boolean().default(false),
    },
    async ({ collection, indexName, database, confirm }) => {
      if (mongo.readOnly) return readOnlyError("mongo_drop_index");
      if (!confirm) return confirmError(`Drops index '${indexName}' from '${collection}'.`, "mongo_drop_index");
      const db = await mongo.getDb(database);
      return jsonResult(await db.collection(collection).dropIndex(indexName));
    },
  );

  server.tool(
    "mongo_export_json",
    "Compass-style export: export documents from a MongoDB collection to a local JSON file.",
    {
      collection: z.string(),
      outputPath: z.string(),
      filter: z.record(z.unknown()).default({}),
      limit: z.number().int().min(1).max(50000).default(5000),
      database: z.string().optional(),
    },
    async ({ collection, outputPath, filter, limit, database }) => {
      const db = await mongo.getDb(database);
      const docs = await db.collection(collection).find(normalizeFilter(filter)).limit(limit).toArray();
      const target = path.resolve(outputPath);
      mkdirSync(path.dirname(target), { recursive: true });
      writeFileSync(target, JSON.stringify(docs, null, 2) + "\n", "utf8");
      return jsonResult({ database: db.databaseName, collection, exported: docs.length, file: target });
    },
  );

  server.tool(
    "mongo_import_json",
    "Compass-style import: import an array of JSON documents from a local file into a MongoDB collection.",
    {
      collection: z.string(),
      inputPath: z.string(),
      database: z.string().optional(),
    },
    async ({ collection, inputPath, database }) => {
      if (mongo.readOnly) return readOnlyError("mongo_import_json");
      const target = path.resolve(inputPath);
      if (!existsSync(target)) return jsonResult({ error: `File not found: ${target}` });
      const parsed = JSON.parse(readFileSync(target, "utf8"));
      const docs = Array.isArray(parsed) ? parsed : [parsed];
      const db = await mongo.getDb(database);
      const res = await db.collection(collection).insertMany(docs as Document[]);
      return jsonResult({ database: db.databaseName, collection, imported: res.insertedCount });
    },
  );

  server.tool(
    "mongo_run_command",
    "Run a raw MongoDB database command (mongosh db.runCommand()). Risky commands require confirm: true.",
    {
      command: z.record(z.unknown()),
      database: z.string().optional(),
      confirm: z.boolean().default(false),
    },
    async ({ command, database, confirm }) => {
      const firstKey = Object.keys(command)[0] || "";
      if (mongo.readOnly && RISKY_MONGO_COMMANDS.has(firstKey)) return readOnlyError(`mongo_run_command:${firstKey}`);
      if (RISKY_MONGO_COMMANDS.has(firstKey) && !confirm) {
        return confirmError(`MongoDB command '${firstKey}' is destructive or administrative.`, "mongo_run_command");
      }
      const db = await mongo.getDb(database);
      return jsonResult(await db.command(command as Document));
    },
  );
}
