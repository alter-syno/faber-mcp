import { existsSync } from "node:fs";
import path from "node:path";
import os from "node:os";
import { MongoClient, ObjectId, type Db, type Document } from "mongodb";
import type { NoSqlConfig } from "./config.js";

export class MongoManager {
  private client: MongoClient | null = null;
  private uri: string;
  private defaultDb: string;

  constructor(private readonly config: NoSqlConfig) {
    this.uri = config.mongoUri;
    this.defaultDb = config.mongoDb;
  }

  getUri(): string {
    return this.uri;
  }

  getDefaultDb(): string {
    return this.defaultDb;
  }

  get readOnly(): boolean {
    return this.config.readOnly;
  }

  async connect(uri?: string, dbName?: string): Promise<MongoClient> {
    const targetUri = uri || this.uri;
    if (this.client && targetUri === this.uri) {
      if (dbName) this.defaultDb = dbName;
      return this.client;
    }
    if (this.client) {
      await this.client.close().catch(() => {});
      this.client = null;
    }
    const client = new MongoClient(targetUri, { serverSelectionTimeoutMS: 5000 });
    await client.connect();
    this.client = client;
    this.uri = targetUri;
    if (dbName) this.defaultDb = dbName;
    return client;
  }

  async getClient(): Promise<MongoClient> {
    if (!this.client) return this.connect();
    return this.client;
  }

  async getDb(dbName?: string): Promise<Db> {
    const client = await this.getClient();
    return client.db(dbName || this.defaultDb);
  }

  async close(): Promise<void> {
    if (this.client) {
      await this.client.close().catch(() => {});
      this.client = null;
    }
  }
}

export function normalizeFilter(input: unknown): Document {
  if (!input || typeof input !== "object" || Array.isArray(input)) return {};
  const obj = input as Record<string, unknown>;
  const out: Document = {};
  for (const [k, v] of Object.entries(obj)) {
    if (k === "_id" && typeof v === "string" && /^[0-9a-fA-F]{24}$/.test(v)) {
      out[k] = new ObjectId(v);
    } else if (v && typeof v === "object" && !Array.isArray(v) && "$oid" in v && typeof (v as Record<string, unknown>).$oid === "string") {
      out[k] = new ObjectId(String((v as Record<string, unknown>).$oid));
    } else {
      out[k] = v;
    }
  }
  return out;
}

export function detectLocalMongoTools(): { compassPaths: string[]; mongoshPaths: string[]; mongodPaths: string[] } {
  const home = os.homedir();
  const localAppData = process.env.LOCALAPPDATA || "";
  const candidates = {
    compassPaths: [
      path.join(localAppData, "MongoDBCompass", "MongoDBCompass.exe"),
      path.join(home, "AppData", "Local", "MongoDBCompass", "MongoDBCompass.exe"),
      "/Applications/MongoDB Compass.app",
      "/usr/bin/mongodb-compass",
    ],
    mongoshPaths: [
      path.join(localAppData, "Programs", "mongosh", "mongosh.exe"),
      "C:\\Program Files\\mongosh\\mongosh.exe",
      "/usr/local/bin/mongosh",
      "/opt/homebrew/bin/mongosh",
      "/usr/bin/mongosh",
    ],
    mongodPaths: [
      "C:\\Program Files\\MongoDB\\Server\\8.0\\bin\\mongod.exe",
      "C:\\Program Files\\MongoDB\\Server\\7.0\\bin\\mongod.exe",
      "C:\\Program Files\\MongoDB\\Server\\6.0\\bin\\mongod.exe",
      "/usr/local/bin/mongod",
      "/opt/homebrew/bin/mongod",
      "/usr/bin/mongod",
    ],
  };
  return {
    compassPaths: candidates.compassPaths.filter((p) => p && existsSync(p)),
    mongoshPaths: candidates.mongoshPaths.filter((p) => p && existsSync(p)),
    mongodPaths: candidates.mongodPaths.filter((p) => p && existsSync(p)),
  };
}
