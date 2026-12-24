import path from "node:path";

export interface SeedConfig {
  outDir: string;
  snapshotDir: string;
}

export function loadConfig(): SeedConfig {
  return {
    outDir: path.resolve(process.env.FABER_SEED_DIR || "./seed-data"),
    snapshotDir: path.resolve(process.env.FABER_SEED_SNAPSHOT_DIR || "./snapshots"),
  };
}

export function resolveSafeFile(baseDir: string, fileName: string): string {
  const resolved = path.resolve(baseDir, fileName);
  const rel = path.relative(baseDir, resolved);
  if (rel.startsWith("..") || path.isAbsolute(rel)) {
    throw new Error(`Path escapes allowed directory: ${fileName}`);
  }
  return resolved;
}
