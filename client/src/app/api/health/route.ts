import { NextResponse } from "next/server";

const PUBLIC_BASE = "https://fabermcp.vercel.app";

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
    const res = await fetch(`${backend}/health`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });
    const pingMs = Math.round(performance.now() - startedAt);
    if (!res.ok) {
      return NextResponse.json(
        { status: "degraded", httpStatus: res.status },
        { status: 502 },
      );
    }

    const raw = (await res.json()) as Record<string, unknown>;
    const rawAnalytics = (raw.analytics ?? {}) as Record<string, unknown>;
    const rawBenchmarks = (rawAnalytics.benchmarks ?? {}) as Record<string, unknown>;

    // Expose only public-facing metadata — NEVER leak the backend origin URL.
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
