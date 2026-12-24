import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { diffJsonShapes, maskHeaders } from "../api-utils.js";
import { resolveUrl, type ApiConfig } from "../config.js";

const SKIP_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next"]);

function jsonResult(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function walkFiles(dir: string, predicate: (name: string) => boolean, maxDepth = 5, depth = 0, out: string[] = []): string[] {
  if (depth > maxDepth || !existsSync(dir)) return out;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkFiles(full, predicate, maxDepth, depth + 1, out);
    else if (predicate(entry.name)) out.push(full);
  }
  return out;
}

export function registerApiTools(server: McpServer, config: ApiConfig): void {
  server.tool(
    "http_request",
    "Send a typed HTTP request to a local endpoint and return status, headers, timing, and body.",
    {
      method: z.enum(["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"]).default("GET"),
      url: z.string().describe("Full URL or path relative to FABER_API_BASE_URL"),
      headers: z.record(z.string()).optional(),
      query: z.record(z.string()).optional(),
      body: z.union([z.string(), z.record(z.unknown()), z.array(z.unknown())]).optional(),
      timeoutMs: z.number().int().min(100).max(60000).optional(),
      confirmExternal: z.boolean().default(false).describe("Required true after user confirms hitting non-local URLs"),
    },
    async ({ method, url, headers = {}, query, body, timeoutMs, confirmExternal }) => {
      const target = new URL(resolveUrl(config, url, confirmExternal));
      if (query) {
        for (const [k, v] of Object.entries(query)) target.searchParams.set(k, v);
      }
      const reqHeaders: Record<string, string> = { ...headers };
      let payload: string | undefined;
      if (body !== undefined && method !== "GET" && method !== "HEAD") {
        if (typeof body === "string") payload = body;
        else {
          payload = JSON.stringify(body);
          if (!Object.keys(reqHeaders).some((k) => k.toLowerCase() === "content-type")) {
            reqHeaders["content-type"] = "application/json";
          }
        }
      }
      const start = performance.now();
      const res = await fetch(target, {
        method,
        headers: reqHeaders,
        body: payload,
        signal: AbortSignal.timeout(timeoutMs || config.timeoutMs),
      });
      const elapsedMs = Math.round(performance.now() - start);
      const rawText = method === "HEAD" ? "" : await res.text();
      const truncated = rawText.length > config.maxBodyChars;
      const text = truncated ? rawText.slice(0, config.maxBodyChars) : rawText;
      let parsed: unknown = text;
      if (res.headers.get("content-type")?.includes("application/json")) {
        try { parsed = JSON.parse(rawText); } catch { parsed = text; }
      }
      return jsonResult({
        request: { method, url: target.toString(), headers: maskHeaders(reqHeaders) },
        response: {
          status: res.status,
          statusText: res.statusText,
          elapsedMs,
          headers: maskHeaders(Object.fromEntries(res.headers.entries())),
          truncated,
          body: parsed,
        },
      });
    },
  );

  server.tool(
    "graphql_request",
    "Send a GraphQL query or mutation to a local endpoint.",
    {
      url: z.string().default("/graphql"),
      query: z.string(),
      variables: z.record(z.unknown()).optional(),
      headers: z.record(z.string()).optional(),
      confirmExternal: z.boolean().default(false).describe("Required true after user confirms hitting non-local URLs"),
    },
    async ({ url, query, variables, headers = {}, confirmExternal }) => {
      const target = resolveUrl(config, url, confirmExternal);
      const start = performance.now();
      const res = await fetch(target, {
        method: "POST",
        headers: { "content-type": "application/json", ...headers },
        body: JSON.stringify({ query, variables }),
        signal: AbortSignal.timeout(config.timeoutMs),
      });
      const elapsedMs = Math.round(performance.now() - start);
      const body = await res.json().catch(() => null);
      return jsonResult({ status: res.status, elapsedMs, body });
    },
  );

  server.tool(
    "http_batch_latency",
    "Measure min, avg, max latency and status codes for a local URL across N requests (max 20).",
    {
      url: z.string(),
      count: z.number().int().min(1).max(20).default(5),
      method: z.enum(["GET", "HEAD"]).default("GET"),
    },
    async ({ url, count, method }) => {
      const target = resolveUrl(config, url);
      const timings: number[] = [];
      const statuses: Record<string, number> = {};
      for (let i = 0; i < count; i++) {
        const start = performance.now();
        const res = await fetch(target, { method, signal: AbortSignal.timeout(config.timeoutMs) });
        await res.arrayBuffer();
        timings.push(Math.round(performance.now() - start));
        const key = String(res.status);
        statuses[key] = (statuses[key] || 0) + 1;
      }
      const sum = timings.reduce((a, b) => a + b, 0);
      return jsonResult({
        url: target,
        count,
        minMs: Math.min(...timings),
        avgMs: Math.round(sum / timings.length),
        maxMs: Math.max(...timings),
        statuses,
        timings,
      });
    },
  );

  server.tool(
    "discover_routes",
    "Scan a local project directory for Express/Fastify route definitions and Next.js API routes.",
    { dir: z.string().default(".") },
    async ({ dir }) => {
      const root = path.resolve(process.cwd(), dir);
      const files = walkFiles(root, (name) => /\.(ts|tsx|js|jsx|mjs|cjs)$/.test(name));
      const routes: Array<{ method: string; path: string; file: string }> = [];
      const rx = /\b(?:app|router|fastify)\.(get|post|put|patch|delete)\(\s*["'`]([^"'`]+)["'`]/gi;
      for (const file of files) {
        const rel = path.relative(root, file).replace(/\\/g, "/");
        if (/\/api\/.*\/route\.(ts|js)$/i.test(rel) || /pages\/api\/.+\.(ts|js)$/i.test(rel)) {
          routes.push({ method: "NEXT", path: rel, file: rel });
        }
        const text = readFileSync(file, "utf8");
        for (const m of text.matchAll(rx)) {
          routes.push({ method: m[1].toUpperCase(), path: m[2], file: rel });
        }
      }
      return jsonResult({ count: routes.length, routes });
    },
  );

  server.tool(
    "schema_diff",
    "Diff the JSON shape (added, removed, or type-changed fields) between two JSON strings.",
    {
      beforeJson: z.string(),
      afterJson: z.string(),
    },
    async ({ beforeJson, afterJson }) => {
      const before = JSON.parse(beforeJson);
      const after = JSON.parse(afterJson);
      const diffs = diffJsonShapes(before, after);
      return jsonResult({ equal: diffs.length === 0, diffs });
    },
  );
}
