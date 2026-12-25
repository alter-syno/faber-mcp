import { existsSync, realpathSync } from "node:fs";
import path from "node:path";

const SKIP_DIRS = new Set([
  "node_modules",
  ".git",
  ".next",
  "dist",
  "build",
  "out",
  "coverage",
  ".turbo",
  ".vercel",
  "__pycache__",
  ".venv",
  "venv",
  "target",
  "vendor",
  "faber-docs",
]);

const BINARY_EXTS = new Set([
  ".png",
  ".jpg",
  ".jpeg",
  ".gif",
  ".webp",
  ".ico",
  ".pdf",
  ".docx",
  ".xlsx",
  ".pptx",
  ".zip",
  ".tar",
  ".gz",
  ".7z",
  ".exe",
  ".dll",
  ".so",
  ".dylib",
  ".wasm",
  ".woff",
  ".woff2",
  ".ttf",
  ".otf",
  ".mp3",
  ".mp4",
  ".mov",
  ".avi",
  ".sqlite",
  ".db",
]);

const SECRET_FILE_PATTERNS = [
  /^\.env($|\.)/i,
  /\.pem$/i,
  /\.key$/i,
  /\.p12$/i,
  /\.pfx$/i,
  /^id_(rsa|ed25519|ecdsa|dsa)(\.pub)?$/i,
  /credentials\.json$/i,
  /service[-_]?account.*\.json$/i,
  /secrets?\.(json|ya?ml|toml)$/i,
];

export function resolveProjectRoot(requestedRoot?: string): string {
  const candidate = requestedRoot?.trim() || process.env.FABER_STUDENT_ROOT?.trim() || process.cwd();
  const abs = path.resolve(candidate);
  if (!existsSync(abs)) {
    throw new Error(`Project root does not exist: ${abs}`);
  }
  return realpathSync(abs);
}

/**
 * Ensures `targetPath` is strictly inside `projectRoot` (blocks `..` and symlink escapes).
 */
export function assertInsideRoot(projectRoot: string, targetPath: string): string {
  const realRoot = realpathSync(projectRoot);
  const resolved = path.resolve(realRoot, targetPath);

  let checkPath = resolved;
  if (existsSync(resolved)) {
    checkPath = realpathSync(resolved);
  } else {
    const parent = path.dirname(resolved);
    if (existsSync(parent)) {
      checkPath = path.join(realpathSync(parent), path.basename(resolved));
    }
  }

  const rel = path.relative(realRoot, checkPath);
  if (rel.startsWith("..") || path.isAbsolute(rel)) {
    throw new Error(`Blocked path outside project root: ${targetPath}`);
  }
  return checkPath;
}

/**
 * Ensures write targets are strictly inside `<projectRoot>/faber-docs/`.
 */
export function assertInsideDocsDir(projectRoot: string, relInsideDocs: string): string {
  const docsRoot = path.join(realpathSync(projectRoot), "faber-docs");
  const normalized = relInsideDocs.replace(/^faber-docs[\\/]?/i, "");
  const target = path.resolve(docsRoot, normalized);
  const rel = path.relative(docsRoot, target);
  if (rel.startsWith("..") || path.isAbsolute(rel)) {
    throw new Error(`Write blocked: output must stay inside faber-docs/ (got ${relInsideDocs})`);
  }
  return target;
}

export function shouldSkipDir(dirName: string): string | null {
  if (SKIP_DIRS.has(dirName)) {
    return dirName === "faber-docs" ? "generated documentation folder" : "dependency/build/cache directory";
  }
  return null;
}

export function shouldSkipFile(fileName: string): string | null {
  for (const rx of SECRET_FILE_PATTERNS) {
    if (rx.test(fileName)) return "secret or credential file (never read or copied)";
  }
  const ext = path.extname(fileName).toLowerCase();
  if (BINARY_EXTS.has(ext)) return `binary file (${ext})`;
  if (/lock\.(json|yaml)$|\.lock$|\.lockb$/i.test(fileName)) return "lockfile";
  return null;
}
