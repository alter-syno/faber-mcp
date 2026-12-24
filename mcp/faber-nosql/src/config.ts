import path from "node:path";

export interface NoSqlConfig {
  dataDir: string;
  mongoUri: string;
  mongoDb: string;
  redisHost: string;
  redisPort: number;
  readOnly: boolean;
}

export function loadConfig(): NoSqlConfig {
  return {
    dataDir: path.resolve(process.env.FABER_NOSQL_DATA_DIR || "./nosql-data"),
    mongoUri: process.env.FABER_MONGO_URI || process.env.MONGODB_URI || "mongodb://127.0.0.1:27017",
    mongoDb: process.env.FABER_MONGO_DB || "test",
    redisHost: process.env.FABER_REDIS_HOST || "127.0.0.1",
    redisPort: Number(process.env.FABER_REDIS_PORT || 6379),
    readOnly: process.env.FABER_NOSQL_READ_ONLY === "true",
  };
}
