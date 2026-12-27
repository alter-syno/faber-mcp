"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, RefreshCw, ShieldCheck, XCircle } from "lucide-react";

interface HealthResponse {
  status: string;
  name: string;
  version: string;
  transport: string;
  endpoint: string;
  connectGuide?: string;
  authRequired: boolean;
  webOnly: boolean;
  skillsLoaded: number;
  promptsCount: number;
  hubToolsCount: number;
  privacyNote: string;
  compatibleClients: string[];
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
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load health"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadHealth();
  }, [loadHealth]);

  const ok = data?.status === "ok";

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Library</span>
          </Link>
          <button
            type="button"
            onClick={loadHealth}
            disabled={loading}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)] disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>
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
            <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
              Server Health &amp; Usage
            </h1>
            <p className="text-xs text-[var(--text-secondary)]">
              Live status for https://fabermcp.vercel.app/mcp
              {checkedAt ? ` · Checked ${checkedAt}` : ""}
            </p>
          </div>
        </header>

        {error && (
          <div className="flex items-center gap-2 border-y border-red-500/30 py-4 text-sm text-red-400">
            <XCircle className="h-4 w-4 shrink-0" />
            <span>Unable to reach the MCP gateway ({error}).</span>
          </div>
        )}

        {!data && !error && (
          <div className="border-y border-[var(--border)] py-6 text-sm text-[var(--text-secondary)]">
            Checking MCP gateway status...
          </div>
        )}

        {data && (
          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {/* Status summary row */}
            <section className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                {ok ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" />
                ) : (
                  <XCircle className="h-5 w-5 shrink-0 text-amber-500" />
                )}
                <div>
                  <div className="text-base font-semibold">
                    {ok ? "All Systems Operational" : `Status: ${data.status}`}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Faber MCP v{data.version} · {data.transport} · {data.webOnly ? "Web-only scope" : "Full scope"}
                  </div>
                </div>
              </div>
              <Link
                href="/connect"
                className="text-xs font-medium text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--text)]"
              >
                Open Connect Guide
              </Link>
            </section>

            {/* Key metrics — flat row, no extra boxes */}
            <section className="grid grid-cols-2 gap-x-6 gap-y-5 py-6 sm:grid-cols-4">
              <div>
                <div className="text-xs text-[var(--text-secondary)]">Total Requests</div>
                <div className="mt-1 font-mono text-2xl font-semibold">
                  {data.analytics.totalRequests.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-xs text-[var(--text-secondary)]">Today (UTC)</div>
                <div className="mt-1 font-mono text-2xl font-semibold">
                  {data.analytics.todayRequests.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-xs text-[var(--text-secondary)]">Web Skills</div>
                <div className="mt-1 font-mono text-2xl font-semibold">{data.skillsLoaded}</div>
              </div>
              <div>
                <div className="text-xs text-[var(--text-secondary)]">Hub Tools</div>
                <div className="mt-1 font-mono text-2xl font-semibold">{data.hubToolsCount}</div>
              </div>
            </section>

            {/* Gateway details table */}
            <section className="py-6">
              <h2 className="mb-3 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                Gateway Details
              </h2>
              <dl className="divide-y divide-[var(--border)]/60 text-sm">
                <div className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row">
                  <dt className="text-xs text-[var(--text-secondary)]">Bundled Hub URL</dt>
                  <dd className="font-mono text-xs">{data.endpoint}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row">
                  <dt className="text-xs text-[var(--text-secondary)]">Isolated Skill Pattern</dt>
                  <dd className="font-mono text-xs">{data.endpoint}/&lt;skill-name&gt;</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row">
                  <dt className="text-xs text-[var(--text-secondary)]">MCP Prompts Exposed</dt>
                  <dd className="font-mono text-xs">{data.promptsCount}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row">
                  <dt className="text-xs text-[var(--text-secondary)]">Authentication</dt>
                  <dd className="text-xs">{data.authRequired ? "Bearer token required" : "None (open public gateway)"}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row">
                  <dt className="text-xs text-[var(--text-secondary)]">Analytics Storage</dt>
                  <dd className="text-xs">
                    {data.analytics.enabled ? "MongoDB Atlas connected (aggregate counts)" : "Disabled / Standby"}
                  </dd>
                </div>
              </dl>
            </section>

            {/* Usage breakdown */}
            <section className="grid grid-cols-1 gap-8 py-6 sm:grid-cols-2">
              <div>
                <h2 className="mb-3 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  Most Used Skills
                </h2>
                {data.analytics.topSkills.length === 0 ? (
                  <p className="text-xs text-[var(--text-secondary)]">
                    No skill calls recorded yet. Use any skill via /mcp to see counts here.
                  </p>
                ) : (
                  <ul className="divide-y divide-[var(--border)]/60 text-xs">
                    {data.analytics.topSkills.map((s) => (
                      <li key={s.skill} className="flex items-center justify-between py-2">
                        <span className="font-mono">{s.skill}</span>
                        <span className="text-[var(--text-secondary)]">{s.count.toLocaleString()}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <h2 className="mb-3 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  Most Used Tools
                </h2>
                {data.analytics.topTools.length === 0 ? (
                  <p className="text-xs text-[var(--text-secondary)]">
                    No tool calls recorded yet.
                  </p>
                ) : (
                  <ul className="divide-y divide-[var(--border)]/60 text-xs">
                    {data.analytics.topTools.map((t) => (
                      <li key={t.tool} className="flex items-center justify-between py-2">
                        <span className="font-mono">{t.tool}</span>
                        <span className="text-[var(--text-secondary)]">{t.count.toLocaleString()}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>

            {/* Compatible clients */}
            {data.compatibleClients.length > 0 && (
              <section className="py-6">
                <h2 className="mb-2.5 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  Supported Clients
                </h2>
                <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                  {data.compatibleClients.map((client) => (
                    <li key={client}>{client}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Privacy note */}
            <section className="flex items-start gap-2.5 py-6 text-xs text-[var(--text-secondary)]">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
              <p>{data.privacyNote}</p>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
