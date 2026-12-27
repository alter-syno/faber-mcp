"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Activity, ArrowLeft, CheckCircle2, ShieldCheck, XCircle } from "lucide-react";

interface HealthResponse {
  status: string;
  name: string;
  version: string;
  transport: string;
  endpoint: string;
  skillsLoaded: number;
  promptsCount: number;
  hubToolsCount: number;
  privacyNote: string;
  analytics: {
    enabled: boolean;
    totalRequests: number;
    todayRequests: number;
    topSkills: Array<{ skill: string; count: number }>;
    topTools: Array<{ tool: string; count: number }>;
  };
}

export default function HealthPage() {
  const [data, setData] = useState<HealthResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/health", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return (await res.json()) as HealthResponse;
      })
      .then(setData)
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load health"));
  }, []);

  const ok = data?.status === "ok";

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Library</span>
          </Link>
          <a
            href="/api/health"
            className="font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--text)]"
          >
            /api/health (JSON)
          </a>
        </div>

        <header className="mb-8 flex items-center gap-3">
          <img
            src="/logo.svg"
            alt="Faber MCP"
            width={40}
            height={40}
            className="h-10 w-10 rounded-xl border border-[var(--border)]"
          />
          <div>
            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">API Health &amp; Stats</h1>
            <p className="text-xs text-[var(--text-secondary)]">
              Live status for https://fabermcp.vercel.app/mcp
            </p>
          </div>
        </header>

        {error && (
          <div className="flex items-center gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
            <XCircle className="h-4 w-4 shrink-0" />
            <span>Unable to load health status ({error}).</span>
          </div>
        )}

        {!data && !error && (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6 text-sm text-[var(--text-secondary)]">
            Checking MCP gateway status...
          </div>
        )}

        {data && (
          <div className="space-y-6">
            <div className="flex items-center justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4">
              <div className="flex items-center gap-2.5">
                {ok ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                ) : (
                  <Activity className="h-5 w-5 text-amber-500" />
                )}
                <div>
                  <div className="text-sm font-semibold">
                    {ok ? "Operational" : data.status}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    v{data.version} · {data.transport}
                  </div>
                </div>
              </div>
              <span className="font-mono text-xs text-[var(--text-secondary)]">
                {data.endpoint}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Total Requests", value: data.analytics.totalRequests.toLocaleString() },
                { label: "Today", value: data.analytics.todayRequests.toLocaleString() },
                { label: "Web Skills", value: data.skillsLoaded },
                { label: "Hub Tools", value: data.hubToolsCount },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4"
                >
                  <div className="text-xs text-[var(--text-secondary)]">{stat.label}</div>
                  <div className="mt-1 font-mono text-xl font-semibold">{stat.value}</div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
                <h2 className="mb-3 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  Top Skills
                </h2>
                {data.analytics.topSkills.length === 0 ? (
                  <p className="text-xs text-[var(--text-secondary)]">No skill calls recorded yet.</p>
                ) : (
                  <ul className="space-y-2 text-xs">
                    {data.analytics.topSkills.map((s) => (
                      <li key={s.skill} className="flex items-center justify-between">
                        <span className="font-mono">{s.skill}</span>
                        <span className="text-[var(--text-secondary)]">{s.count.toLocaleString()}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
                <h2 className="mb-3 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  Top Tools
                </h2>
                {data.analytics.topTools.length === 0 ? (
                  <p className="text-xs text-[var(--text-secondary)]">No tool calls recorded yet.</p>
                ) : (
                  <ul className="space-y-2 text-xs">
                    {data.analytics.topTools.map((t) => (
                      <li key={t.tool} className="flex items-center justify-between">
                        <span className="font-mono">{t.tool}</span>
                        <span className="text-[var(--text-secondary)]">{t.count.toLocaleString()}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="flex items-start gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-xs text-[var(--text-secondary)]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <p>{data.privacyNote}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
