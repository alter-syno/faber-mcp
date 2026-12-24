import path from "node:path";
import os from "node:os";

export interface FaberConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  database?: string;
  socketPath?: string;
  sqlDir: string;
  exportDir: string;
  readOnly: boolean;
  maxRows: number;
  restrictPaths: boolean;
  allowedRoots: string[];
  allowMultiStatements: boolean;
}

function parseBool(value: string | undefined, fallback: boolean): boolean {
  if (value === undefined || value === "") return fallback;
  return ["1", "true", "yes", "on"].includes(value.toLowerCase());
}

function parsePort(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) && n > 0 && n <= 65535 ? n : fallback;
}

export function loadConfig(): FaberConfig {
  const cwd = process.cwd();
  const sqlDir = path.resolve(
    process.env.FABER_SQL_DIR || path.join(cwd, "sql-files")
  );
  const exportDir = path.resolve(
    process.env.FABER_SQL_EXPORT_DIR || path.join(cwd, "exports")
  );

  const extraRoots = (process.env.FABER_SQL_ALLOWED_ROOTS || "")
    .split(path.delimiter)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => path.resolve(s));

  const restrictPaths = parseBool(process.env.FABER_SQL_RESTRICT_PATHS, false);

  return {
    host: process.env.FABER_SQL_HOST || process.env.MYSQL_HOST || "127.0.0.1",
    port: parsePort(process.env.FABER_SQL_PORT || process.env.MYSQL_PORT, 3306),
    user: process.env.FABER_SQL_USER || process.env.MYSQL_USER || "root",
    password: process.env.FABER_SQL_PASSWORD ?? process.env.MYSQL_PASSWORD ?? "",
    database: process.env.FABER_SQL_DATABASE || process.env.MYSQL_DATABASE || undefined,
    socketPath: process.env.FABER_SQL_SOCKET || process.env.MYSQL_SOCKET || undefined,
    sqlDir,
    exportDir,
    readOnly: parseBool(process.env.FABER_SQL_READ_ONLY, false),
    maxRows: Math.max(1, Number.parseInt(process.env.FABER_SQL_MAX_ROWS || "1000", 10) || 1000),
    restrictPaths,
    allowedRoots: [sqlDir, exportDir, cwd, os.tmpdir(), ...extraRoots],
    allowMultiStatements: parseBool(process.env.FABER_SQL_MULTI_STATEMENTS, true),
  };
}

export function resolveSafePath(
  inputPath: string,
  baseDir: string,
  config: FaberConfig
): string {
  if (!inputPath || inputPath.includes("\0")) {
    throw new Error("Invalid file path.");
  }

  const resolved = path.isAbsolute(inputPath)
    ? path.resolve(inputPath)
    : path.resolve(baseDir, inputPath);

  if (config.restrictPaths) {
    const normalizedTarget = process.platform === "win32" ? resolved.toLowerCase() : resolved;
    const isAllowed = config.allowedRoots.some((root) => {
      const normalizedRoot =
        process.platform === "win32" ? path.resolve(root).toLowerCase() : path.resolve(root);
      return (
        normalizedTarget === normalizedRoot ||
        normalizedTarget.startsWith(normalizedRoot + path.sep)
      );
    });
    if (!isAllowed) {
      throw new Error(
        `Path "${resolved}" is outside allowed directories. Set FABER_SQL_ALLOWED_ROOTS or FABER_SQL_RESTRICT_PATHS=false to allow it.`
      );
    }
  }

  return resolved;
}

const WRITE_OR_DDL_PATTERN =
  /^\s*(insert|update|delete|replace|create|alter|drop|truncate|rename|grant|revoke|set|call|load|lock|unlock|optimize|repair|analyze|flush|reset|purge)\b/i;

export function assertWritable(config: FaberConfig, sql?: string): void {
  if (!config.readOnly) return;
  if (!sql || WRITE_OR_DDL_PATTERN.test(sql)) {
    throw new Error(
      "Faber SQL is running in read-only mode (FABER_SQL_READ_ONLY=true). Write and DDL operations are blocked."
    );
  }
}
