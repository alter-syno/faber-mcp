import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import {
  assertInsideDocsDir,
  assertInsideRoot,
  resolveProjectRoot,
  shouldSkipDir,
  shouldSkipFile,
} from "../security.js";

export interface ManifestEntry {
  path: string;
  lines: number;
  status: "unread" | "partial" | "read" | "skipped";
  linesRead: string;
  reason?: string;
}

interface ManifestState {
  projectRoot: string;
  updatedAt: string;
  entries: ManifestEntry[];
}

function manifestPaths(projectRoot: string) {
  return {
    jsonPath: assertInsideDocsDir(projectRoot, "scan/manifest.json"),
    mdPath: assertInsideDocsDir(projectRoot, "scan/manifest.md"),
  };
}

function countLines(filePath: string): number {
  const raw = readFileSync(filePath, "utf8");
  if (!raw) return 0;
  return raw.split(/\r?\n/).length;
}

function renderManifestMd(state: ManifestState): string {
  const counts = { read: 0, partial: 0, unread: 0, skipped: 0 };
  for (const e of state.entries) counts[e.status]++;
  const complete = counts.unread === 0 && counts.partial === 0;
  const rows = state.entries
    .map(
      (e) =>
        `| \`${e.path}\` | ${e.lines} | ${e.status} | ${e.linesRead} | ${e.reason || "-"} |`,
    )
    .join("\n");

  return `# Project Scan Manifest

- **Updated:** ${state.updatedAt}
- **Complete:** ${complete ? "Yes" : "No"}
- **Summary:** ${state.entries.length} total | ${counts.read} read | ${counts.partial} partial | ${counts.unread} unread | ${counts.skipped} skipped

| Path | Lines | Status | Lines Read | Skip Reason |
| :--- | ---: | :--- | :--- | :--- |
${rows}
`;
}

function saveManifest(state: ManifestState): void {
  const { jsonPath, mdPath } = manifestPaths(state.projectRoot);
  mkdirSync(path.dirname(jsonPath), { recursive: true });
  writeFileSync(jsonPath, JSON.stringify(state, null, 2), "utf8");
  writeFileSync(mdPath, renderManifestMd(state), "utf8");
}

function loadManifest(projectRoot: string): ManifestState | null {
  const { jsonPath } = manifestPaths(projectRoot);
  if (!existsSync(jsonPath)) return null;
  return JSON.parse(readFileSync(jsonPath, "utf8")) as ManifestState;
}

function walkProject(projectRoot: string, currentDir: string, out: ManifestEntry[]): void {
  for (const entry of readdirSync(currentDir, { withFileTypes: true })) {
    const abs = path.join(currentDir, entry.name);
    const rel = path.relative(projectRoot, abs).replace(/\\/g, "/");
    if (entry.isDirectory()) {
      const skipReason = shouldSkipDir(entry.name);
      if (skipReason) {
        out.push({ path: `${rel}/`, lines: 0, status: "skipped", linesRead: "-", reason: skipReason });
        continue;
      }
      walkProject(projectRoot, abs, out);
      continue;
    }
    const skipReason = shouldSkipFile(entry.name);
    if (skipReason) {
      out.push({ path: rel, lines: 0, status: "skipped", linesRead: "-", reason: skipReason });
      continue;
    }
    out.push({ path: rel, lines: countLines(abs), status: "unread", linesRead: "0" });
  }
}

function jsonOut(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

export function registerScanTools(server: McpServer): void {
  server.tool(
    "scan_project",
    "List every file inside the project root, count lines, skip secrets/binaries/dependencies with reasons, and save faber-docs/scan/manifest.md.",
    { projectRoot: z.string().optional() },
    async ({ projectRoot }) => {
      const root = resolveProjectRoot(projectRoot);
      const entries: ManifestEntry[] = [];
      walkProject(root, root, entries);
      entries.sort((a, b) => a.path.localeCompare(b.path));

      const state: ManifestState = {
        projectRoot: root,
        updatedAt: new Date().toISOString(),
        entries,
      };
      saveManifest(state);

      const skipped = entries.filter((e) => e.status === "skipped").length;
      const toRead = entries.length - skipped;
      return jsonOut({
        projectRoot: root,
        manifest: "faber-docs/scan/manifest.md",
        totalEntries: entries.length,
        toRead,
        skipped,
        complete: toRead === 0,
        entries,
      });
    },
  );

  server.tool(
    "read_file_chunk",
    "Read a source/config/doc file in consecutive line chunks (read-only), block secrets and outside paths, and update faber-docs/scan/manifest.md.",
    {
      projectRoot: z.string().optional(),
      filePath: z.string().min(1),
      startLine: z.number().int().min(1).default(1),
      endLine: z.number().int().min(1).default(250),
    },
    async ({ projectRoot, filePath, startLine, endLine }) => {
      const root = resolveProjectRoot(projectRoot);
      const abs = assertInsideRoot(root, filePath);
      const baseName = path.basename(abs);
      const skipReason = shouldSkipFile(baseName);
      if (skipReason) {
        return jsonOut({ blocked: true, filePath, reason: skipReason });
      }
      if (!existsSync(abs)) {
        return jsonOut({ error: `File not found: ${filePath}` });
      }

      const lines = readFileSync(abs, "utf8").split(/\r?\n/);
      const safeStart = Math.max(1, Math.min(startLine, lines.length || 1));
      const safeEnd = Math.max(safeStart, Math.min(endLine, lines.length || 1));
      const slice = lines.slice(safeStart - 1, safeEnd);
      const rel = path.relative(root, abs).replace(/\\/g, "/");
      const reachedEnd = safeEnd >= lines.length;

      const state = loadManifest(root) || {
        projectRoot: root,
        updatedAt: new Date().toISOString(),
        entries: [],
      };
      const existing = state.entries.find((e) => e.path === rel);
      const status: ManifestEntry["status"] = reachedEnd ? "read" : "partial";
      const linesReadLabel = `1-${safeEnd}/${lines.length}`;
      if (existing) {
        existing.lines = lines.length;
        existing.status = existing.status === "read" ? "read" : status;
        existing.linesRead = existing.status === "read" ? `1-${lines.length}/${lines.length}` : linesReadLabel;
      } else {
        state.entries.push({ path: rel, lines: lines.length, status, linesRead: linesReadLabel });
      }
      state.updatedAt = new Date().toISOString();
      saveManifest(state);

      return jsonOut({
        filePath: rel,
        totalLines: lines.length,
        startLine: safeStart,
        endLine: safeEnd,
        reachedEnd,
        nextStartLine: reachedEnd ? null : safeEnd + 1,
        content: slice.map((l, idx) => `${safeStart + idx}: ${l}`).join("\n"),
      });
    },
  );

  server.tool(
    "scan_status",
    "Check whether every file in faber-docs/scan/manifest.md has been marked read or skipped.",
    { projectRoot: z.string().optional() },
    async ({ projectRoot }) => {
      const root = resolveProjectRoot(projectRoot);
      const state = loadManifest(root);
      if (!state) {
        return jsonOut({ complete: false, error: "No manifest found. Run scan_project first." });
      }
      const counts = { read: 0, partial: 0, unread: 0, skipped: 0 };
      for (const e of state.entries) counts[e.status]++;
      const remaining = state.entries
        .filter((e) => e.status === "unread" || e.status === "partial")
        .map((e) => ({ path: e.path, status: e.status, lines: e.lines, linesRead: e.linesRead }));

      return jsonOut({
        total: state.entries.length,
        ...counts,
        complete: counts.unread === 0 && counts.partial === 0,
        remaining,
      });
    },
  );
}
