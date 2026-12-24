import path from "node:path";

export interface EnvConfig {
  rootDir: string;
  readOnly: boolean;
  allowReveal: boolean;
}

export function loadConfig(): EnvConfig {
  return {
    rootDir: path.resolve(process.env.FABER_ENV_ROOT || process.cwd()),
    readOnly: process.env.FABER_ENV_READ_ONLY === "true",
    allowReveal: process.env.FABER_ENV_ALLOW_REVEAL === "true",
  };
}

export function resolveSafePath(rootDir: string, target: string): string {
  const resolved = path.resolve(rootDir, target);
  const rel = path.relative(rootDir, resolved);
  if (rel.startsWith("..") || path.isAbsolute(rel)) {
    throw new Error(`Path escapes FABER_ENV_ROOT: ${target}`);
  }
  return resolved;
}
