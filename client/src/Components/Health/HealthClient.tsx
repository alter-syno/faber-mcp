"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Globe, RefreshCw, ShieldCheck, XCircle } from "lucide-react";
import { AgentIcon } from "@/Components/Common/AgentIcon";

interface AgentBenchmark {
  client: string;
  count: number;
  avgLatencyMs: number | null;
  sharePct: number;
}

interface BrowserHealth {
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

interface HealthResponse {
  status: string;
  name: string;
  version: string;
  transport: string;
  endpoint: string;
  authRequired: boolean;
  webOnly: boolean;
  skillsLoaded: number;
  promptsCount: number;
  hubToolsCount: number;
  privacyNote: string;
  compatibleClients: string[];
  browser?: BrowserHealth;
  analytics: {
    enabled: boolean;
    totalRequests: number;
    todayRequests: number;
    topSkills: Array<{ skill: string; count: number }>;
    topTools: Array<{ tool: string; count: number }>;
    topClients?: Array<{ client: string; count: number }>;
    agentBenchmarks?: AgentBenchmark[];
    benchmarks?: {
      avgLatencyMs: number | null;
      p95LatencyMs: number | null;
      fastestMs: number | null;
      successRate: number;
      uptimeSeconds: number;
      requestsPerMin: number;
      samplesCount: number;
      pingMs: number;
    };
  };
}

function BrowserIcon({ name, size = 15 }: { name: string; size?: number }) {
  const b = name.toLowerCase();
  const props = { width: size, height: size, viewBox: "0 0 24 24", className: "shrink-0", "aria-hidden": true as const };

  if (b.includes("brave")) {
    return (
      <svg {...props} fill="none">
        <path d="M12 2L4.5 5.2l1 10.6L12 22l6.5-6.2 1-10.6L12 2z" fill="#FB542B" />
        <path d="M12 5.4l-4.2 1.8.6 7.1L12 18.2l3.6-3.9.6-7.1L12 5.4z" fill="#fff" fillOpacity=".92" />
        <path d="M9.4 10.5L12 12l2.6-1.5-.8 3.2-1.8 1.5-1.8-1.5-.8-3.2z" fill="#FB542B" />
      </svg>
    );
  }
  if (b.includes("edge")) {
    return (
      <svg {...props} fill="none">
        <circle cx="12" cy="12" r="10" fill="#0078D4" />
        <path d="M19.5 14.5c-1.8 3.4-5.7 5.2-9.5 4.2-3.1-.8-5.4-3.3-5.8-6.4 1.6-1.9 4.2-2.9 6.8-2.4-2.1 1-3.4 3.1-3.1 5.3.3 2.1 2.2 3.6 4.4 3.4 2.1-.2 4.1-1.3 5.2-3.1 1-.3 1.6-.6 2-1z" fill="#50E6FF" />
        <path d="M12 2a10 10 0 0 1 9.6 7.2c-1.4-2.1-4-3.3-6.7-2.9-2.8.4-5 2.4-5.5 5-.2-3.6 1.8-6.8 5-8.1-.8-.8-1.6-1.2-2.4-1.2z" fill="#1C97F3" />
      </svg>
    );
  }
  if (b.includes("firefox")) {
    return (
      <svg {...props} fill="none">
        <circle cx="12" cy="12" r="9.5" fill="#4A2B8C" />
        <path d="M18.6 6.8c1.7 1.6 2.9 3.9 2.9 6.3 0 5-4.3 8.9-9.5 8.9-4.5 0-8.3-3-9.2-7.2 1.2 2.4 3.7 4 6.6 4 3.9 0 7-3 7-6.8 0-2-.9-3.9-2.3-5.2 1.5-.3 3.1-.1 4.5 0z" fill="#FF7139" />
        <circle cx="12" cy="13" r="4.2" fill="#FFCB00" fillOpacity=".9" />
      </svg>
    );
  }
  if (b.includes("opera")) {
    return (
      <svg {...props} fill="none">
        <ellipse cx="12" cy="12" rx="9" ry="9.8" fill="#FF1B2D" />
        <ellipse cx="12" cy="12" rx="4.2" ry="6.4" fill="#141413" />
      </svg>
    );
  }
  if (b.includes("vivaldi")) {
    return (
      <svg {...props} fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#EF3939" />
        <path d="M7.5 8.2L11.4 16c.3.6 1 .6 1.3 0l3.8-7.8c.3-.6-.1-1.3-.8-1.3-.5 0-.9.3-1.1.7L12 13.1 9.4 7.6c-.2-.4-.6-.7-1.1-.7-.7 0-1.1.7-.8 1.3z" fill="#fff" />
      </svg>
    );
  }
  if (b.includes("arc")) {
    return (
      <svg {...props} fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#3B82F6" />
        <path d="M7 17c1.5-5.5 3.6-8.5 5-8.5s3.5 3 5 8.5" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M9.5 13.5h5" stroke="#F9A8D4" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }
  if (b.includes("safari")) {
    return (
      <svg {...props} fill="none">
        <circle cx="12" cy="12" r="10" fill="#1E90FF" />
        <circle cx="12" cy="12" r="8" stroke="#fff" strokeOpacity=".45" strokeWidth="1" />
        <path d="M16.5 7.5l-3.1 6-5.9 3 3-5.9 6-3.1z" fill="#fff" />
        <path d="M16.5 7.5l-3.1 6-2.9-2.9 6-3.1z" fill="#FF3B30" />
      </svg>
    );
  }
  if (b.includes("chrome") || b.includes("chromium")) {
    return (
      <svg {...props} fill="none">
        <circle cx="12" cy="12" r="10" fill="#EA4335" />
        <path d="M12 12L20.66 7A10 10 0 0 1 12 22l-4-6.93L12 12z" fill="#FBBC05" />
        <path d="M12 12L12 22A10 10 0 0 1 3.34 7L8 15.07 12 12z" fill="#34A853" />
        <circle cx="12" cy="12" r="4.6" fill="#fff" />
        <circle cx="12" cy="12" r="3.6" fill="#4285F4" />
      </svg>
    );
  }
  return <Globe className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]" />;
}

function getAgentIcon(label: string): { src: string; mono: boolean } | null {
  const l = label.toLowerCase();
  if (l.includes("claude")) return { src: "/icons/agents/claude-desktop.svg", mono: false };
  if (l.includes("chatgpt") || l.includes("openai")) return { src: "/icons/agents/chatgpt.svg", mono: true };
  if (l.includes("gemini")) return { src: "/icons/agents/gemini.svg", mono: false };
  if (l.includes("cursor")) return { src: "/icons/agents/cursor-badge.svg", mono: false };
  if (l.includes("windsurf")) return { src: "/icons/agents/windsurf-badge.svg", mono: false };
  if (l.includes("antigravity")) return { src: "/icons/agents/antigravity.svg", mono: false };
  if (l.includes("zed")) return { src: "/icons/agents/zed.svg", mono: true };
  if (l.includes("opencode")) return { src: "/icons/agents/opencode.svg", mono: true };
  if (l.includes("devin")) return { src: "/icons/agents/devin.png", mono: false };
  if (l.includes("copilot") || l.includes("vscode")) return { src: "/icons/agents/copilot.svg", mono: false };
  if (l.includes("codex")) return { src: "/icons/agents/codex.svg", mono: false };
  if (l.includes("cline")) return { src: "/icons/agents/cline.svg", mono: true };
  if (l.includes("roo")) return { src: "/icons/agents/roo-code.png", mono: false };
  if (l.includes("continue")) return { src: "/icons/agents/continue.png", mono: false };
  return null;
}

function formatUptime(sec: number): string {
  if (!sec || sec < 0) return "—";
  const d = Math.floor(sec / 86400);
  const h = Math.floor((sec % 86400) / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (d > 0) return `${d}d ${h}h`;
  if (h > 0) return `${h}h ${m}m`;
  if (m > 0) return `${m}m`;
  return `${sec}s`;
}

function SkeletonLine({ className = "h-3.5 w-32" }: { className?: string }) {
  return (
    <span
      className={`inline-block animate-pulse rounded-md bg-[var(--bg-surface)] ${className}`}
      aria-hidden="true"
    />
  );
}

function HealthSkeleton() {
  return (
    <div
      className="divide-y divide-[var(--border)] border-y border-[var(--border)]"
      role="status"
      aria-label="Loading status"
    >
      {/* Status row */}
      <section className="flex items-center justify-between gap-3 py-4 sm:py-5">
        <div className="flex items-center gap-2.5">
          <SkeletonLine className="h-5 w-5 rounded-full" />
          <div className="flex flex-col gap-1.5">
            <SkeletonLine className="h-4 w-32 sm:w-44" />
            <SkeletonLine className="h-3 w-44 sm:w-60" />
          </div>
        </div>
        <SkeletonLine className="h-3 w-20" />
      </section>

      {/* 1. Usage compact grid — TOP */}
      <section className="grid grid-cols-2 gap-x-4 gap-y-4 py-4 sm:grid-cols-4 sm:py-5">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-1.5">
            <SkeletonLine className="h-3 w-20" />
            <SkeletonLine className="h-6 w-14 sm:h-7" />
          </div>
        ))}
      </section>

      {/* AI Agents Ranking */}
      <section className="py-4 sm:py-5">
        <SkeletonLine className="mb-3 h-3 w-36" />
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <SkeletonLine className="h-3 w-5" />
                  <SkeletonLine className="h-4 w-4 shrink-0 rounded" />
                  <SkeletonLine className="h-3 w-20" />
                </div>
                <SkeletonLine className="h-3 w-20" />
              </div>
              <SkeletonLine className="h-1.5 w-full rounded-full" />
            </div>
          ))}
        </div>
      </section>

      {/* MCP Rankings (Top Skills & Top Helpers) */}
      <section className="grid grid-cols-2 gap-x-5 gap-y-4 py-4 sm:py-5">
        {Array.from({ length: 2 }).map((_, col) => (
          <div key={col}>
            <SkeletonLine className="mb-3 h-3 w-24" />
            <div className="space-y-2.5">
              {Array.from({ length: 3 }).map((__, row) => (
                <div key={row} className="flex items-center justify-between gap-2">
                  <SkeletonLine className="h-3 w-20 sm:w-28" />
                  <SkeletonLine className="h-3 w-6" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Speed & Reliability */}
      <section className="py-4 sm:py-5">
        <SkeletonLine className="mb-3 h-3 w-36" />
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <SkeletonLine className="h-3 w-16" />
              <SkeletonLine className="h-5 w-14" />
            </div>
          ))}
        </div>
        <SkeletonLine className="mt-3 h-3 w-52 sm:w-72" />
      </section>

      {/* Faber Browser Relay + Browsers Used */}
      <section className="py-4 sm:py-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <SkeletonLine className="h-3 w-36" />
          <SkeletonLine className="h-3 w-16" />
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <SkeletonLine className="h-3 w-20" />
              <SkeletonLine className="h-5 w-12" />
            </div>
          ))}
        </div>
        <SkeletonLine className="mt-3 h-3 w-56 sm:w-80" />
        <div className="mt-3 space-y-2.5 border-t border-[var(--border)]/60 pt-3">
          <SkeletonLine className="h-3 w-24" />
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <SkeletonLine className="h-3 w-4" />
                  <SkeletonLine className="h-4 w-4 shrink-0 rounded-full" />
                  <SkeletonLine className="h-3 w-16" />
                </div>
                <SkeletonLine className="h-3 w-14" />
              </div>
              <SkeletonLine className="h-1.5 w-full rounded-full" />
            </div>
          ))}
        </div>
      </section>

      {/* Service Info */}
      <section className="py-4 sm:py-5">
        <SkeletonLine className="mb-3 h-3 w-24" />
        <div className="divide-y divide-[var(--border)]/60">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between gap-3 py-2">
              <SkeletonLine className="h-3 w-28" />
              <SkeletonLine className="h-3 w-36 sm:w-48" />
            </div>
          ))}
        </div>
      </section>

      {/* Privacy note */}
      <section className="flex items-start gap-2 py-4 sm:py-5">
        <SkeletonLine className="mt-0.5 h-4 w-4 shrink-0 rounded-full" />
        <SkeletonLine className="h-3 w-full max-w-md" />
      </section>
    </div>
  );
}

export function HealthClient() {
  const [data, setData] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [checkedAt, setCheckedAt] = useState<string | null>(null);

  const loadHealth = useCallback(() => {
    setLoading(true);
    setError(null);
    fetch("/api/health", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return (await res.json()) as HealthResponse;
      })
      .then((json) => {
        setData(json);
        setCheckedAt(new Date().toLocaleTimeString());
      })
      .catch((err) => setError(err instanceof Error ? err.message : "Could not check status"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadHealth();
  }, [loadHealth]);

  const ok = data?.status === "ok";
  const b = data?.analytics.benchmarks;
  const agentList: AgentBenchmark[] =
    data?.analytics.agentBenchmarks && data.analytics.agentBenchmarks.length > 0
      ? data.analytics.agentBenchmarks
      : (() => {
          const clients = data?.analytics.topClients ?? [];
          const total = clients.reduce((sum, c) => sum + c.count, 0);
          return clients.map((c) => ({
            client: c.client,
            count: c.count,
            avgLatencyMs: null,
            sharePct: total > 0 ? Math.round((c.count / total) * 100) : 0,
          }));
        })();

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <div className="mx-auto max-w-3xl px-4 py-7 sm:px-6 sm:py-12">
        <div className="mb-6 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </Link>
          <button
            type="button"
            onClick={loadHealth}
            disabled={loading}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)] disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Check Again</span>
          </button>
        </div>

        <header className="mb-6 flex items-center gap-3">
          <img
            src="/logo.svg"
            alt="Faber MCP logo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-xl border border-[var(--border)]"
          />
          <div className="min-w-0">
            <h1 className="text-lg font-semibold tracking-tight sm:text-2xl">
              Service Status &amp; Usage
            </h1>
            <p className="truncate text-xs text-[var(--text-secondary)]">
              Live speed &amp; usage
              {loading && !checkedAt ? (
                <>
                  {" · "}
                  <SkeletonLine className="h-2.5 w-16 align-middle" />
                </>
              ) : checkedAt ? (
                ` · Updated ${checkedAt}`
              ) : null}
            </p>
          </div>
        </header>

        {error && !loading && (
          <div className="flex items-center gap-2 border-y border-red-500/30 py-4 text-sm text-red-400">
            <XCircle className="h-4 w-4 shrink-0" />
            <span>Temporarily unreachable ({error}). Please try again shortly.</span>
          </div>
        )}

        {(loading || (!data && !error)) && <HealthSkeleton />}

        {data && !loading && (
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {/* Status row */}
            <section className="flex items-center justify-between gap-3 py-4 sm:py-5">
              <div className="flex min-w-0 items-center gap-2.5">
                {ok ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                ) : (
                  <XCircle className="h-5 w-5 shrink-0 text-amber-500" />
                )}
                <div className="min-w-0">
                  <div className="text-sm font-semibold sm:text-base">
                    {ok ? "Online & Ready" : `Status: ${data.status}`}
                  </div>
                  <div className="truncate text-xs text-[var(--text-secondary)]">
                    v{data.version} · Open to all AI apps
                  </div>
                </div>
              </div>
              <Link
                href="/connect"
                className="shrink-0 text-xs font-medium text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--text)]"
              >
                Connect
              </Link>
            </section>

            {/* 1. Usage totals — TOP, compact 2x2 mobile, 4-col desktop */}
            <section className="grid grid-cols-2 gap-x-4 gap-y-4 py-4 sm:grid-cols-4 sm:py-5">
              <div>
                <div className="text-xs text-[var(--text-secondary)]">Total Uses</div>
                <div className="mt-0.5 font-mono text-xl font-semibold sm:text-2xl">
                  {data.analytics.totalRequests.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-xs text-[var(--text-secondary)]">Uses Today</div>
                <div className="mt-0.5 font-mono text-xl font-semibold sm:text-2xl">
                  {data.analytics.todayRequests.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-xs text-[var(--text-secondary)]">Web Skills</div>
                <div className="mt-0.5 font-mono text-xl font-semibold sm:text-2xl">{data.skillsLoaded}</div>
              </div>
              <div>
                <div className="text-xs text-[var(--text-secondary)]">Helpers</div>
                <div className="mt-0.5 font-mono text-xl font-semibold sm:text-2xl">{data.hubToolsCount}</div>
              </div>
            </section>

            {/* 2. AI Agents Ranking */}
            <section className="py-4 sm:py-5">
              <h2 className="mb-3 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                AI Agents Ranking
              </h2>
              {agentList.length === 0 ? (
                <p className="text-xs text-[var(--text-secondary)]">No app visits recorded yet.</p>
              ) : (
                <ul className="space-y-3">
                  {agentList.map((a, idx) => {
                    const icon = getAgentIcon(a.client);
                    return (
                      <li key={a.client} className="space-y-1.5">
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="flex min-w-0 items-center gap-2">
                            <span className="w-4 shrink-0 font-mono text-[11px] text-[var(--text-secondary)]">
                              #{idx + 1}
                            </span>
                            {icon ? (
                              <AgentIcon src={icon.src} name={a.client} size={15} mono={icon.mono} />
                            ) : (
                              <Globe className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]" />
                            )}
                            <span className="truncate font-medium">{a.client}</span>
                          </span>
                          <span className="shrink-0 font-mono text-[11px] text-[var(--text-secondary)]">
                            {a.avgLatencyMs != null ? `${a.avgLatencyMs} ms · ` : ""}
                            {a.sharePct}% · {a.count.toLocaleString()}
                          </span>
                        </div>
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
                          <div
                            className="h-full rounded-full bg-[var(--text)]/70 transition-all duration-500"
                            style={{ width: `${Math.max(4, a.sharePct)}%` }}
                          />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            {/* 3. MCP Rankings (Top Skills & Top Helpers) */}
            <section className="grid grid-cols-2 gap-x-5 gap-y-4 py-4 sm:py-5">
              <div className="min-w-0">
                <h2 className="mb-2.5 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  Top MCP Skills
                </h2>
                {data.analytics.topSkills.length === 0 ? (
                  <p className="text-xs text-[var(--text-secondary)]">None yet.</p>
                ) : (
                  <ul className="divide-y divide-[var(--border)]/60 text-xs">
                    {data.analytics.topSkills.slice(0, 5).map((s, idx) => (
                      <li key={s.skill} className="flex items-center justify-between gap-2 py-1.5">
                        <span className="flex min-w-0 items-center gap-1.5">
                          <span className="shrink-0 font-mono text-[10px] text-[var(--text-secondary)]">
                            #{idx + 1}
                          </span>
                          <span className="truncate font-mono">{s.skill}</span>
                        </span>
                        <span className="shrink-0 text-[var(--text-secondary)]">{s.count.toLocaleString()}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="min-w-0">
                <h2 className="mb-2.5 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  Top MCP Helpers
                </h2>
                {data.analytics.topTools.length === 0 ? (
                  <p className="text-xs text-[var(--text-secondary)]">None yet.</p>
                ) : (
                  <ul className="divide-y divide-[var(--border)]/60 text-xs">
                    {data.analytics.topTools.slice(0, 5).map((t, idx) => (
                      <li key={t.tool} className="flex items-center justify-between gap-2 py-1.5">
                        <span className="flex min-w-0 items-center gap-1.5">
                          <span className="shrink-0 font-mono text-[10px] text-[var(--text-secondary)]">
                            #{idx + 1}
                          </span>
                          <span className="truncate font-mono">{t.tool}</span>
                        </span>
                        <span className="shrink-0 text-[var(--text-secondary)]">{t.count.toLocaleString()}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>

            {/* 4. Speed & Reliability benchmarks */}
            <section className="py-4 sm:py-5">
              <h2 className="mb-3 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                Speed &amp; Reliability
              </h2>
              <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
                <div>
                  <div className="text-xs text-[var(--text-secondary)]">Live Ping</div>
                  <div className="mt-0.5 font-mono text-base font-semibold sm:text-lg">
                    {b ? `${b.pingMs} ms` : "—"}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-secondary)]">Avg Reply</div>
                  <div className="mt-0.5 font-mono text-base font-semibold sm:text-lg">
                    {b?.avgLatencyMs != null ? `${b.avgLatencyMs} ms` : "—"}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-secondary)]">Success Rate</div>
                  <div className="mt-0.5 font-mono text-base font-semibold sm:text-lg">
                    {b ? `${b.successRate}%` : "100%"}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[var(--text-secondary)]">Uptime</div>
                  <div className="mt-0.5 font-mono text-base font-semibold sm:text-lg">
                    {b ? formatUptime(b.uptimeSeconds) : "—"}
                  </div>
                </div>
              </div>
              {b && (
                <p className="mt-2.5 text-[11px] text-[var(--text-secondary)]">
                  {b.fastestMs != null ? `Fastest: ${b.fastestMs} ms` : "Waiting for replies"}
                  {b.p95LatencyMs != null ? ` · 95% under ${b.p95LatencyMs} ms` : ""}
                  {` · ${b.requestsPerMin}/min`}
                  {b.samplesCount > 0 ? ` · ${b.samplesCount} recent checks` : ""}
                </p>
              )}
            </section>

            {/* 5. Faber Browser Relay metrics + Browsers Used — backend URL never exposed */}
            {data.browser && (
              <section className="py-4 sm:py-5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h2 className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                    Faber Browser Relay
                  </h2>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        data.browser.status === "ok"
                          ? "bg-emerald-500"
                          : data.browser.status === "unconfigured"
                            ? "bg-zinc-500"
                            : "bg-amber-500"
                      }`}
                    />
                    <span className="text-[var(--text-secondary)]">
                      {data.browser.status === "ok"
                        ? "Online"
                        : data.browser.status === "unconfigured"
                          ? "Not set"
                          : "Waking / Offline"}
                    </span>
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-4">
                  <div>
                    <div className="text-xs text-[var(--text-secondary)]">Connected Now</div>
                    <div className="mt-0.5 font-mono text-base font-semibold sm:text-lg">
                      {data.browser.connectedBrowsers.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[var(--text-secondary)]">Browser Actions</div>
                    <div className="mt-0.5 font-mono text-base font-semibold sm:text-lg">
                      {data.browser.totalCommands.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[var(--text-secondary)]">Success Rate</div>
                    <div className="mt-0.5 font-mono text-base font-semibold sm:text-lg">
                      {`${data.browser.successRate}%`}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[var(--text-secondary)]">Avg Action</div>
                    <div className="mt-0.5 font-mono text-base font-semibold sm:text-lg">
                      {data.browser.avgLatencyMs != null ? `${data.browser.avgLatencyMs} ms` : "—"}
                    </div>
                  </div>
                </div>
                <p className="mt-2.5 text-[11px] text-[var(--text-secondary)]">
                  {data.browser.pingMs != null ? `Ping: ${data.browser.pingMs} ms` : "Waiting for relay"}
                  {data.browser.fastestMs != null ? ` · Fastest: ${data.browser.fastestMs} ms` : ""}
                  {data.browser.p95LatencyMs != null ? ` · 95% under ${data.browser.p95LatencyMs} ms` : ""}
                  {data.browser.uptimeSeconds > 0 ? ` · Up ${formatUptime(data.browser.uptimeSeconds)}` : ""}
                  {` · ${data.browser.totalConnections.toLocaleString()} sessions`}
                  {data.browser.zeroStorage ? " · Zero storage" : ""}
                </p>
                {data.browser.topBrowsers && data.browser.topBrowsers.length > 0 && (
                  <div className="mt-3 border-t border-[var(--border)]/60 pt-3">
                    <div className="mb-2.5 text-[11px] font-medium text-[var(--text-secondary)]">
                      Browsers Used
                    </div>
                    <ul className="space-y-2.5">
                      {data.browser.topBrowsers.map((br, idx) => (
                        <li key={br.browser} className="space-y-1">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="flex items-center gap-2 font-medium">
                              <span className="w-4 font-mono text-[10px] text-[var(--text-secondary)]">
                                #{idx + 1}
                              </span>
                              <BrowserIcon name={br.browser} size={15} />
                              <span>{br.browser}</span>
                            </span>
                            <span className="font-mono text-[11px] text-[var(--text-secondary)]">
                              {br.sharePct}% · {br.count.toLocaleString()}
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
                            <div
                              className="h-full rounded-full bg-[var(--text)]/60 transition-all duration-500"
                              style={{ width: `${Math.max(4, br.sharePct)}%` }}
                            />
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {data.browser.topActions.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-[var(--border)]/60">
                    <div className="mb-2 text-[11px] font-medium text-[var(--text-secondary)]">
                      Top Browser Actions
                    </div>
                    <ul className="grid grid-cols-1 gap-x-5 sm:grid-cols-2 text-xs">
                      {data.browser.topActions.slice(0, 6).map((a) => (
                        <li
                          key={a.action}
                          className="flex items-center justify-between gap-2 py-1 border-b border-[var(--border)]/40 last:border-b-0"
                        >
                          <span className="truncate font-mono">{a.action}</span>
                          <span className="shrink-0 text-[var(--text-secondary)]">
                            {a.count.toLocaleString()}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}

            {/* Compact Service Info */}
            <section className="py-4 sm:py-5">
              <h2 className="mb-2 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                Service Info
              </h2>
              <dl className="divide-y divide-[var(--border)]/60 text-xs">
                <div className="flex items-center justify-between gap-3 py-2">
                  <dt className="shrink-0 text-[var(--text-secondary)]">Hub Link</dt>
                  <dd className="truncate font-mono">{data.endpoint}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2">
                  <dt className="shrink-0 text-[var(--text-secondary)]">Password Needed?</dt>
                  <dd>{data.authRequired ? "Yes" : "No — free & open"}</dd>
                </div>
                <div className="flex items-center justify-between gap-3 py-2">
                  <dt className="shrink-0 text-[var(--text-secondary)]">Usage Counter</dt>
                  <dd>{data.analytics.enabled ? "Active (counts only)" : "Standby"}</dd>
                </div>
              </dl>
            </section>

            {/* Privacy note */}
            <section className="flex items-start gap-2 py-4 text-[11px] text-[var(--text-secondary)] sm:py-5 sm:text-xs">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <p>
                Privacy first: only anonymous counts and reply speeds are measured — never your prompts, messages, answers, names, emails, or IP addresses.
              </p>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
