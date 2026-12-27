"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Globe, RefreshCw, ShieldCheck, XCircle } from "lucide-react";
import { AgentIcon } from "@/Components/Common/AgentIcon";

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
    topClients?: Array<{ client: string; count: number }>;
  };
}

function getAgentIcon(label: string): { src: string; mono: boolean } | null {
  const l = label.toLowerCase();
  if (l.includes("claude")) return { src: "/icons/agents/claude-desktop.svg", mono: false };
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
      {/* Status summary row */}
      <section className="flex flex-col gap-3 py-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <SkeletonLine className="h-5 w-5 rounded-full" />
          <div className="flex flex-col gap-2">
            <SkeletonLine className="h-4 w-40 sm:w-48" />
            <SkeletonLine className="h-3 w-52 sm:w-64" />
          </div>
        </div>
        <SkeletonLine className="h-3 w-28" />
      </section>

      {/* Metrics row */}
      <section className="grid grid-cols-2 gap-x-6 gap-y-5 py-6 sm:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-2">
            <SkeletonLine className="h-3 w-20" />
            <SkeletonLine className="h-7 w-14 sm:w-16" />
          </div>
        ))}
      </section>

      {/* Service info */}
      <section className="py-6">
        <SkeletonLine className="mb-4 h-3 w-24" />
        <div className="divide-y divide-[var(--border)]/60">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="flex flex-col justify-between gap-2 py-2.5 sm:flex-row">
              <SkeletonLine className="h-3 w-32 sm:w-36" />
              <SkeletonLine className="h-3 w-44 sm:w-52" />
            </div>
          ))}
        </div>
      </section>

      {/* Usage breakdown (Skills, Helpers, AI Apps with logo skeletons) */}
      <section className="grid grid-cols-1 gap-8 py-6 sm:grid-cols-3">
        <div>
          <SkeletonLine className="mb-4 h-3 w-28" />
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, row) => (
              <div key={row} className="flex items-center justify-between gap-3">
                <SkeletonLine className="h-3 w-28" />
                <SkeletonLine className="h-3 w-8" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <SkeletonLine className="mb-4 h-3 w-28" />
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, row) => (
              <div key={row} className="flex items-center justify-between gap-3">
                <SkeletonLine className="h-3 w-24" />
                <SkeletonLine className="h-3 w-8" />
              </div>
            ))}
          </div>
        </div>

        <div>
          <SkeletonLine className="mb-4 h-3 w-32" />
          <div className="space-y-3">
            {Array.from({ length: 3 }).map((_, row) => (
              <div key={row} className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <SkeletonLine className="h-4 w-4 shrink-0 rounded" />
                  <SkeletonLine className="h-3 w-20" />
                </div>
                <SkeletonLine className="h-3 w-8" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Works with */}
      <section className="py-6">
        <SkeletonLine className="mb-3 h-3 w-24" />
        <div className="flex flex-col gap-2">
          <SkeletonLine className="h-3 w-48 sm:w-64" />
          <SkeletonLine className="h-3 w-56 sm:w-72" />
          <SkeletonLine className="h-3 w-64 sm:w-80" />
        </div>
      </section>

      {/* Privacy note */}
      <section className="flex items-start gap-2.5 py-6">
        <SkeletonLine className="mt-0.5 h-4 w-4 shrink-0 rounded-full" />
        <div className="flex w-full flex-col gap-2">
          <SkeletonLine className="h-3 w-full max-w-md" />
          <SkeletonLine className="h-3 w-3/4 max-w-xs" />
        </div>
      </section>
    </div>
  );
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
      .catch((err) => setError(err instanceof Error ? err.message : "Could not check status"))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    loadHealth();
  }, [loadHealth]);

  const ok = data?.status === "ok";
  const topClients = data?.analytics.topClients ?? [];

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
            <span>Check Again</span>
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
              Service Status &amp; Usage
            </h1>
            <p className="text-xs text-[var(--text-secondary)]">
              Check if Faber MCP is online and see how it&apos;s being used
              {loading && !checkedAt ? (
                <>
                  {" · "}
                  <SkeletonLine className="h-2.5 w-20 align-middle" />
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
            <span>Faber MCP is temporarily unreachable ({error}). Please try again in a moment.</span>
          </div>
        )}

        {(loading || (!data && !error)) && <HealthSkeleton />}

        {data && !loading && (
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
                    {ok ? "Online & Ready" : `Status: ${data.status}`}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    Version {data.version} · Ready for web chats, desktop apps, and editors
                  </div>
                </div>
              </div>
              <Link
                href="/connect"
                className="text-xs font-medium text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--text)]"
              >
                How to connect
              </Link>
            </section>

            {/* Key metrics — plain English */}
            <section className="grid grid-cols-2 gap-x-6 gap-y-5 py-6 sm:grid-cols-4">
              <div>
                <div className="text-xs text-[var(--text-secondary)]">Total Uses</div>
                <div className="mt-1 font-mono text-2xl font-semibold">
                  {data.analytics.totalRequests.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-xs text-[var(--text-secondary)]">Uses Today</div>
                <div className="mt-1 font-mono text-2xl font-semibold">
                  {data.analytics.todayRequests.toLocaleString()}
                </div>
              </div>
              <div>
                <div className="text-xs text-[var(--text-secondary)]">Ready-to-Use Skills</div>
                <div className="mt-1 font-mono text-2xl font-semibold">{data.skillsLoaded}</div>
              </div>
              <div>
                <div className="text-xs text-[var(--text-secondary)]">Built-in Helpers</div>
                <div className="mt-1 font-mono text-2xl font-semibold">{data.hubToolsCount}</div>
              </div>
            </section>

            {/* Service Info (plain English) */}
            <section className="py-6">
              <h2 className="mb-3 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                Service Info
              </h2>
              <dl className="divide-y divide-[var(--border)]/60 text-sm">
                <div className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row">
                  <dt className="text-xs text-[var(--text-secondary)]">All-in-One Connection Link</dt>
                  <dd className="break-all font-mono text-xs">{data.endpoint}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row">
                  <dt className="text-xs text-[var(--text-secondary)]">Single-Skill Link Format</dt>
                  <dd className="break-all font-mono text-xs">{data.endpoint}/&lt;skill-name&gt;</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row">
                  <dt className="text-xs text-[var(--text-secondary)]">Account or Password Needed?</dt>
                  <dd className="text-xs">{data.authRequired ? "Yes — access token required" : "No — free & open to connect"}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row">
                  <dt className="text-xs text-[var(--text-secondary)]">Usage Counter</dt>
                  <dd className="text-xs">
                    {data.analytics.enabled ? "Active (counts only — no private chats saved)" : "Standby"}
                  </dd>
                </div>
              </dl>
            </section>

            {/* Usage breakdown: Skills, Helpers, AI Apps with logos */}
            <section className="grid grid-cols-1 gap-8 py-6 sm:grid-cols-3">
              <div>
                <h2 className="mb-3 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  Popular Skills
                </h2>
                {data.analytics.topSkills.length === 0 ? (
                  <p className="text-xs text-[var(--text-secondary)]">No skill uses yet.</p>
                ) : (
                  <ul className="divide-y divide-[var(--border)]/60 text-xs">
                    {data.analytics.topSkills.map((s) => (
                      <li key={s.skill} className="flex items-center justify-between gap-2 py-2">
                        <span className="truncate font-mono">{s.skill}</span>
                        <span className="shrink-0 text-[var(--text-secondary)]">{s.count.toLocaleString()}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <h2 className="mb-3 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  Popular Helpers
                </h2>
                {data.analytics.topTools.length === 0 ? (
                  <p className="text-xs text-[var(--text-secondary)]">No helper uses yet.</p>
                ) : (
                  <ul className="divide-y divide-[var(--border)]/60 text-xs">
                    {data.analytics.topTools.map((t) => (
                      <li key={t.tool} className="flex items-center justify-between gap-2 py-2">
                        <span className="truncate font-mono">{t.tool}</span>
                        <span className="shrink-0 text-[var(--text-secondary)]">{t.count.toLocaleString()}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <h2 className="mb-3 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  AI Apps Using This
                </h2>
                {topClients.length === 0 ? (
                  <p className="text-xs text-[var(--text-secondary)]">No app visits recorded yet.</p>
                ) : (
                  <ul className="divide-y divide-[var(--border)]/60 text-xs">
                    {topClients.map((c) => {
                      const icon = getAgentIcon(c.client);
                      return (
                        <li key={c.client} className="flex items-center justify-between gap-2 py-2">
                          <span className="flex min-w-0 items-center gap-2">
                            {icon ? (
                              <AgentIcon src={icon.src} name={c.client} size={15} mono={icon.mono} />
                            ) : (
                              <Globe className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]" />
                            )}
                            <span className="truncate">{c.client}</span>
                          </span>
                          <span className="shrink-0 text-[var(--text-secondary)]">{c.count.toLocaleString()}</span>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            </section>

            {/* Works with */}
            {data.compatibleClients.length > 0 && (
              <section className="py-6">
                <h2 className="mb-2.5 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
                  Works With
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
              <p>
                Privacy first: we only count how often skills, helpers, and AI apps connect — never your prompts, messages, answers, names, emails, or IP addresses.
              </p>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
