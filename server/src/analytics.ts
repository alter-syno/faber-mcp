import { AsyncLocalStorage } from "node:async_hooks";
import { MongoClient, type Collection } from "mongodb";

export interface UsageStatDoc {
  date: string;
  endpoint: string;
  tool: string;
  skill?: string;
  client?: string;
  count: number;
  totalLatencyMs?: number;
  updatedAt: Date;
}

export interface AgentBenchmark {
  client: string;
  count: number;
  avgLatencyMs: number | null;
  sharePct: number;
}

export interface BenchmarkSummary {
  avgLatencyMs: number | null;
  p95LatencyMs: number | null;
  fastestMs: number | null;
  successRate: number;
  uptimeSeconds: number;
  requestsPerMin: number;
  samplesCount: number;
}

export interface AnalyticsSummary {
  enabled: boolean;
  totalRequests: number;
  todayRequests: number;
  topSkills: Array<{ skill: string; count: number }>;
  topTools: Array<{ tool: string; count: number }>;
  topClients: Array<{ client: string; count: number }>;
  agentBenchmarks: AgentBenchmark[];
  benchmarks: BenchmarkSummary;
}

const DB_NAME = process.env.MONGODB_DB || "faber_mcp";
const COLLECTION_NAME = "usage_stats";
const MAX_SAMPLES = 200;

export const requestClientContext = new AsyncLocalStorage<{ client: string }>();

/**
 * Maps User-Agent header to a coarse, anonymous AI agent/client label.
 * Never stores the raw User-Agent string, IP address, or personal identifier.
 */
export function detectClientLabel(userAgentHeader: string | string[] | undefined): string {
  const ua = (Array.isArray(userAgentHeader) ? userAgentHeader[0] : userAgentHeader || "").toLowerCase();
  if (!ua) return "Unknown MCP Client";
  if (ua.includes("claude")) return "Claude";
  if (ua.includes("chatgpt") || ua.includes("openai")) return "ChatGPT";
  if (ua.includes("gemini") || ua.includes("google")) return "Gemini";
  if (ua.includes("cursor")) return "Cursor";
  if (ua.includes("windsurf") || ua.includes("codeium")) return "Windsurf";
  if (ua.includes("antigravity")) return "Antigravity";
  if (ua.includes("zed")) return "Zed";
  if (ua.includes("opencode")) return "OpenCode";
  if (ua.includes("devin")) return "Devin";
  if (ua.includes("copilot") || ua.includes("vscode")) return "VS Code Copilot";
  if (ua.includes("n8n")) return "n8n";
  if (ua.includes("zapier")) return "Zapier";
  if (ua.includes("langchain")) return "LangChain";
  if (ua.includes("curl")) return "curl";
  if (ua.includes("node") || ua.includes("undici")) return "Node.js Client";
  if (ua.includes("python")) return "Python Client";
  return "Other MCP Client";
}

let clientPromise: Promise<MongoClient> | null = null;
let memoryTotal = 0;
let okCount = 0;
let errCount = 0;
const latencySamples: number[] = [];
const recentTimestamps: number[] = [];
const clientLatencyMap = new Map<string, { count: number; totalMs: number }>();

function percentile(sorted: number[], p: number): number | null {
  if (sorted.length === 0) return null;
  const idx = Math.min(sorted.length - 1, Math.ceil((p / 100) * sorted.length) - 1);
  return Math.round(sorted[idx]);
}

export function recordRequestTiming(clientLabel: string, durationMs: number, ok: boolean): void {
  const safeMs = Math.max(0, Math.round(durationMs));
  if (ok) okCount += 1;
  else errCount += 1;

  latencySamples.push(safeMs);
  if (latencySamples.length > MAX_SAMPLES) latencySamples.shift();

  const now = Date.now();
  recentTimestamps.push(now);
  const cutoff = now - 60_000;
  while (recentTimestamps.length > 0 && recentTimestamps[0] < cutoff) {
    recentTimestamps.shift();
  }

  const prev = clientLatencyMap.get(clientLabel) || { count: 0, totalMs: 0 };
  clientLatencyMap.set(clientLabel, { count: prev.count + 1, totalMs: prev.totalMs + safeMs });
}

function getBenchmarks(): BenchmarkSummary {
  const now = Date.now();
  const cutoff = now - 60_000;
  while (recentTimestamps.length > 0 && recentTimestamps[0] < cutoff) {
    recentTimestamps.shift();
  }

  const sorted = [...latencySamples].sort((a, b) => a - b);
  const sum = sorted.reduce((acc, v) => acc + v, 0);
  const totalCalls = okCount + errCount;

  return {
    avgLatencyMs: sorted.length > 0 ? Math.round(sum / sorted.length) : null,
    p95LatencyMs: percentile(sorted, 95),
    fastestMs: sorted.length > 0 ? sorted[0] : null,
    successRate: totalCalls > 0 ? Math.round((okCount / totalCalls) * 1000) / 10 : 100,
    uptimeSeconds: Math.floor(process.uptime()),
    requestsPerMin: recentTimestamps.length,
    samplesCount: sorted.length,
  };
}

function getCollection(): Promise<Collection<UsageStatDoc> | null> {
  const uri = (process.env.MONGODB_URI || "").trim();
  if (!uri) return Promise.resolve(null);

  if (!clientPromise) {
    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 3000,
      connectTimeoutMS: 3000,
    });
    clientPromise = client.connect().catch(() => {
      clientPromise = null;
      throw new Error("MongoDB connection unavailable");
    });
  }

  return clientPromise
    .then((c) => c.db(DB_NAME).collection<UsageStatDoc>(COLLECTION_NAME))
    .catch(() => null);
}

/**
 * Records ONLY anonymous aggregate call counts (date, endpoint, tool, skill, client label, count).
 * Never stores prompts, outputs, usernames, emails, IP addresses, raw User-Agents, or auth tokens.
 */
export function recordUsage(input: {
  endpoint: string;
  tool: string;
  skill?: string;
  client?: string;
}): void {
  memoryTotal += 1;
  const date = new Date().toISOString().slice(0, 10);
  const clientLabel = input.client || requestClientContext.getStore()?.client || "Unknown MCP Client";
  const filter: Record<string, string> = {
    date,
    endpoint: input.endpoint,
    tool: input.tool,
    client: clientLabel,
    ...(input.skill ? { skill: input.skill } : {}),
  };

  getCollection()
    .then((col) => {
      if (!col) return;
      return col.updateOne(
        filter,
        {
          $inc: { count: 1 },
          $set: { updatedAt: new Date() },
        },
        { upsert: true },
      );
    })
    .catch(() => {
      // Never block or fail MCP responses on analytics errors.
    });
}

function buildAgentBenchmarks(clients: Array<{ client: string; count: number }>): AgentBenchmark[] {
  const total = clients.reduce((sum, c) => sum + c.count, 0);
  return clients.map((c) => {
    const timing = clientLatencyMap.get(c.client);
    return {
      client: c.client,
      count: c.count,
      avgLatencyMs: timing && timing.count > 0 ? Math.round(timing.totalMs / timing.count) : null,
      sharePct: total > 0 ? Math.round((c.count / total) * 100) : 0,
    };
  });
}

export async function getAnalyticsSummary(): Promise<AnalyticsSummary> {
  const enabled = Boolean((process.env.MONGODB_URI || "").trim());
  const benchmarks = getBenchmarks();
  const empty: AnalyticsSummary = {
    enabled,
    totalRequests: memoryTotal,
    todayRequests: memoryTotal,
    topSkills: [],
    topTools: [],
    topClients: [],
    agentBenchmarks: [],
    benchmarks,
  };

  if (!enabled) return empty;

  try {
    const col = await getCollection();
    if (!col) return empty;

    const today = new Date().toISOString().slice(0, 10);
    const [totals, todayTotals, topSkills, topTools, topClients] = await Promise.all([
      col.aggregate<{ total: number }>([{ $group: { _id: null, total: { $sum: "$count" } } }]).toArray(),
      col.aggregate<{ total: number }>([
        { $match: { date: today } },
        { $group: { _id: null, total: { $sum: "$count" } } },
      ]).toArray(),
      col.aggregate<{ _id: string; count: number }>([
        { $match: { skill: { $exists: true, $ne: "" } } },
        { $group: { _id: "$skill", count: { $sum: "$count" } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]).toArray(),
      col.aggregate<{ _id: string; count: number }>([
        { $group: { _id: "$tool", count: { $sum: "$count" } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]).toArray(),
      col.aggregate<{ _id: string; count: number }>([
        { $match: { client: { $exists: true, $ne: "" } } },
        { $group: { _id: "$client", count: { $sum: "$count" } } },
        { $sort: { count: -1 } },
        { $limit: 10 },
      ]).toArray(),
    ]);

    const mappedClients = topClients.map((c) => ({ client: c._id, count: c.count }));
    return {
      enabled: true,
      totalRequests: totals[0]?.total ?? 0,
      todayRequests: todayTotals[0]?.total ?? 0,
      topSkills: topSkills.map((s) => ({ skill: s._id, count: s.count })),
      topTools: topTools.map((t) => ({ tool: t._id, count: t.count })),
      topClients: mappedClients,
      agentBenchmarks: buildAgentBenchmarks(mappedClients),
      benchmarks,
    };
  } catch {
    return empty;
  }
}
