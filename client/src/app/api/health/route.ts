import { NextResponse } from "next/server";

const PUBLIC_BASE = "https://fabermcp.vercel.app";

function resolveBrowserRelayHttpUrl(): string {
  const httpUrl = (process.env.FABER_BROWSER_RELAY_URL || "")
    .trim()
    .replace(/\/+$/, "");
  if (httpUrl) return httpUrl;

  const wsUrl = (process.env.FABER_BROWSER_WS_URL || "").trim();
  if (!wsUrl) return "";
  return wsUrl
    .replace(/^wss:/i, "https:")
    .replace(/^ws:/i, "http:")
    .replace(/\/ws\/browser\/?$/i, "")
    .replace(/\/+$/, "");
}

interface SanitizedBrowserHealth {
  status: "ok" | "degraded" | "unreachable" | "unconfigured";
  version: string | null;
  connectedBrowsers: number;
  zeroStorage: boolean;
  pingMs: number | null;
  uptimeSeconds: number;
  totalConnections: number;
  totalCommands: number;
  succeededCommands: number;
  failedCommands: number;
  timedOutCommands: number;
  successRate: number;
  avgLatencyMs: number | null;
  p95LatencyMs: number | null;
  fastestMs: number | null;
  samplesCount: number;
  topActions: Array<{ action: string; count: number }>;
  topBrowsers: Array<{ browser: string; count: number; sharePct: number }>;
}

async function fetchBrowserHealth(): Promise<SanitizedBrowserHealth> {
  const browserBase = resolveBrowserRelayHttpUrl();
  if (!browserBase) {
    return {
      status: "unconfigured",
      version: null,
      connectedBrowsers: 0,
      zeroStorage: true,
      pingMs: null,
      uptimeSeconds: 0,
      totalConnections: 0,
      totalCommands: 0,
      succeededCommands: 0,
      failedCommands: 0,
      timedOutCommands: 0,
      successRate: 100,
      avgLatencyMs: null,
      p95LatencyMs: null,
      fastestMs: null,
      samplesCount: 0,
      topActions: [],
      topBrowsers: [],
    };
  }

  const startedAt = performance.now();
  try {
    const res = await fetch(`${browserBase}/health`, {
      cache: "no-store",
      signal: AbortSignal.timeout(5000),
    });
    const pingMs = Math.round(performance.now() - startedAt);
    if (!res.ok) {
      return {
        status: "degraded",
        version: null,
        connectedBrowsers: 0,
        zeroStorage: true,
        pingMs,
        uptimeSeconds: 0,
        totalConnections: 0,
        totalCommands: 0,
        succeededCommands: 0,
        failedCommands: 0,
        timedOutCommands: 0,
        successRate: 100,
        avgLatencyMs: null,
        p95LatencyMs: null,
        fastestMs: null,
        samplesCount: 0,
        topActions: [],
        topBrowsers: [],
      };
    }

    const raw = (await res.json()) as Record<string, unknown>;
    const m = (raw.metrics ?? {}) as Record<string, unknown>;
    const rawActions = Array.isArray(m.top_actions) ? m.top_actions : [];
    const topActions = rawActions
      .slice(0, 10)
      .map((item) => {
        const rec = (item ?? {}) as Record<string, unknown>;
        return {
          action: typeof rec.action === "string" ? rec.action : "",
          count: typeof rec.count === "number" ? rec.count : 0,
        };
      })
      .filter((item) => item.action.length > 0 && item.count > 0);
    const rawBrowsers = Array.isArray(m.top_browsers) ? m.top_browsers : [];
    const topBrowsers = rawBrowsers
      .slice(0, 8)
      .map((item) => {
        const rec = (item ?? {}) as Record<string, unknown>;
        return {
          browser: typeof rec.browser === "string" ? rec.browser : "",
          count: typeof rec.count === "number" ? rec.count : 0,
          sharePct: typeof rec.share_pct === "number" ? rec.share_pct : 0,
        };
      })
      .filter((item) => item.browser.length > 0 && item.count > 0);

    // Expose only anonymous aggregate metrics — NEVER leak the relay backend URL.
    return {
      status: raw.status === "ok" ? "ok" : "degraded",
      version: typeof raw.version === "string" ? raw.version : null,
      connectedBrowsers: typeof raw.connected_browsers === "number" ? raw.connected_browsers : 0,
      zeroStorage: raw.zero_storage !== false,
      pingMs,
      uptimeSeconds: typeof m.uptime_seconds === "number" ? m.uptime_seconds : 0,
      totalConnections: typeof m.total_connections === "number" ? m.total_connections : 0,
      totalCommands: typeof m.total_commands === "number" ? m.total_commands : 0,
      succeededCommands: typeof m.succeeded_commands === "number" ? m.succeeded_commands : 0,
      failedCommands: typeof m.failed_commands === "number" ? m.failed_commands : 0,
      timedOutCommands: typeof m.timed_out_commands === "number" ? m.timed_out_commands : 0,
      successRate: typeof m.success_rate === "number" ? m.success_rate : 100,
      avgLatencyMs: typeof m.avg_latency_ms === "number" ? m.avg_latency_ms : null,
      p95LatencyMs: typeof m.p95_latency_ms === "number" ? m.p95_latency_ms : null,
      fastestMs: typeof m.fastest_ms === "number" ? m.fastest_ms : null,
      samplesCount: typeof m.samples_count === "number" ? m.samples_count : 0,
      topActions,
      topBrowsers,
    };
  } catch {
    return {
      status: "unreachable",
      version: null,
      connectedBrowsers: 0,
      zeroStorage: true,
      pingMs: null,
      uptimeSeconds: 0,
      totalConnections: 0,
      totalCommands: 0,
      succeededCommands: 0,
      failedCommands: 0,
      timedOutCommands: 0,
      successRate: 100,
      avgLatencyMs: null,
      p95LatencyMs: null,
      fastestMs: null,
      samplesCount: 0,
      topActions: [],
      topBrowsers: [],
    };
  }
}

export async function GET(req: Request) {
  const accept = (req.headers.get("accept") || "").toLowerCase();
  if (accept.includes("text/html") && !accept.includes("application/json")) {
    return NextResponse.redirect(new URL("/health", PUBLIC_BASE), 302);
  }

  const backend = (process.env.MCP_BACKEND_URL || "").replace(/\/$/, "");
  if (!backend) {
    return NextResponse.json(
      { status: "misconfigured", error: "Health backend is not configured." },
      { status: 503 },
    );
  }

  const startedAt = performance.now();
  try {
    const [mcpResult, browser] = await Promise.all([
      fetch(`${backend}/health`, {
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      }),
      fetchBrowserHealth(),
    ]);
    const pingMs = Math.round(performance.now() - startedAt);
    if (!mcpResult.ok) {
      return NextResponse.json(
        { status: "degraded", httpStatus: mcpResult.status, browser },
        { status: 502 },
      );
    }

    const raw = (await mcpResult.json()) as Record<string, unknown>;
    const rawAnalytics = (raw.analytics ?? {}) as Record<string, unknown>;
    const rawBenchmarks = (rawAnalytics.benchmarks ?? {}) as Record<string, unknown>;

    // Expose only public-facing metadata — NEVER leak any backend origin URL.
    const sanitized = {
      status: raw.status ?? "ok",
      name: raw.name ?? "fabermcp",
      version: raw.version ?? "1.0.0",
      transport: raw.transport ?? "streamable-http",
      endpoint: `${PUBLIC_BASE}/mcp`,
      connectGuide: `${PUBLIC_BASE}/connect`,
      skillsDirectory: `${PUBLIC_BASE}/skills`,
      scopedEndpointPattern: `${PUBLIC_BASE}/mcp/<skill-name>`,
      logo: `${PUBLIC_BASE}/logo.svg`,
      authRequired: raw.authRequired ?? false,
      webOnly: raw.webOnly ?? true,
      skillsLoaded: raw.skillsLoaded ?? 0,
      promptsCount: raw.promptsCount ?? 0,
      hubToolsCount: raw.hubToolsCount ?? 3,
      analytics: {
        enabled: Boolean(rawAnalytics.enabled),
        totalRequests: rawAnalytics.totalRequests ?? 0,
        todayRequests: rawAnalytics.todayRequests ?? 0,
        topSkills: rawAnalytics.topSkills ?? [],
        topTools: rawAnalytics.topTools ?? [],
        topClients: rawAnalytics.topClients ?? [],
        agentBenchmarks: rawAnalytics.agentBenchmarks ?? [],
        benchmarks: {
          avgLatencyMs: rawBenchmarks.avgLatencyMs ?? null,
          p95LatencyMs: rawBenchmarks.p95LatencyMs ?? null,
          fastestMs: rawBenchmarks.fastestMs ?? null,
          successRate: rawBenchmarks.successRate ?? 100,
          uptimeSeconds: rawBenchmarks.uptimeSeconds ?? 0,
          requestsPerMin: rawBenchmarks.requestsPerMin ?? 0,
          samplesCount: rawBenchmarks.samplesCount ?? 0,
          pingMs,
        },
      },
      browser,
      privacyNote:
        "Anonymous aggregate skill/tool call counts only. Never stores prompts, outputs, usernames, emails, or IP addresses.",
      compatibleClients: raw.compatibleClients ?? [],
    };

    return NextResponse.json(sanitized, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return NextResponse.json(
      { status: "unreachable", error: "Unable to reach MCP backend." },
      { status: 502 },
    );
  }
}
