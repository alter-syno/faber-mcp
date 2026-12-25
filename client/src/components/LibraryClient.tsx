"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  BookOpen,
  Check,
  Copy,
  Download,
  ExternalLink,
  Globe,
  HardDrive,
  Laptop,
  Loader2,
  Moon,
  Search,
  Server,
  Sparkles,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import {
  downloadBundleZipFromGitHub,
  downloadSkillZipFromGitHub,
  type ZipProgress,
} from "@/lib/githubZip";

export interface SkillItem {
  name: string;
  description: string;
  category: string;
  scope: "web" | "local";
  mcpUrl: string | null;
  zipUrl: string | null;
  tools: string[];
  hasMcpServer: boolean;
}

export interface ServerItem {
  name: string;
  version: string;
  description: string;
  category: string;
  scope: "web" | "local";
  mcpUrl: string | null;
}

export interface CatalogData {
  generatedAt: string;
  hubUrl: string;
  skillsDirectoryUrl: string;
  bundleZipUrl: string;
  counts: {
    totalSkills: number;
    webSkills: number;
    localSkills: number;
    mcpServers: number;
  };
  skills: SkillItem[];
  servers: ServerItem[];
}

type FilterTab = "web" | "local" | "servers";
type GuidePlatform = "claude" | "chatgpt" | "gemini" | "local";

const INSTALL_PS1 = "irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex";
const INSTALL_SH = "curl -fsSL https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.sh | bash";

function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  variant = "ghost",
}: {
  text: string;
  label?: string;
  copiedLabel?: string;
  variant?: "ghost" | "primary" | "outline";
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const cls =
    variant === "primary"
      ? "bg-[var(--text)] text-[var(--bg)] hover:opacity-90"
      : variant === "outline"
        ? "border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text)] hover:bg-[var(--bg-hover)]"
        : "text-[var(--text-secondary)] hover:text-[var(--text)] hover:bg-[var(--bg-hover)]";

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${cls}`}
      aria-label={label}
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}

export function LibraryClient({ data }: { data: CatalogData }) {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<FilterTab>("web");
  const [category, setCategory] = useState<string>("All");
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);
  const [selectedServer, setSelectedServer] = useState<ServerItem | null>(null);
  const [guideTab, setGuideTab] = useState<GuidePlatform>("claude");
  const [zipState, setZipState] = useState<ZipProgress | null>(null);
  const [zipBusy, setZipBusy] = useState(false);

  const webSkillNames = useMemo(
    () => data.skills.filter((s) => s.scope === "web").map((s) => s.name),
    [data.skills],
  );

  useEffect(() => {
    const saved = window.localStorage.getItem("faber-theme");
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("faber-theme", next);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedSkill(null);
        setSelectedServer(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleDownloadSkill = async (skill: SkillItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (skill.scope !== "web" || zipBusy) return;
    setZipBusy(true);
    try {
      await downloadSkillZipFromGitHub(skill.name, (p) => setZipState(p));
      window.setTimeout(() => setZipState(null), 3200);
    } catch (err) {
      setZipState({
        phase: "error",
        label: err instanceof Error ? err.message : "Failed to zip skill from GitHub.",
        current: 0,
        total: 1,
        percent: 0,
      });
      window.setTimeout(() => setZipState(null), 5000);
    } finally {
      setZipBusy(false);
    }
  };

  const handleDownloadBundle = async () => {
    if (zipBusy) return;
    setZipBusy(true);
    try {
      await downloadBundleZipFromGitHub(webSkillNames, (p) => setZipState(p));
      window.setTimeout(() => setZipState(null), 3500);
    } catch (err) {
      setZipState({
        phase: "error",
        label: err instanceof Error ? err.message : "Failed to build bundle from GitHub.",
        current: 0,
        total: webSkillNames.length,
        percent: 0,
      });
      window.setTimeout(() => setZipState(null), 5000);
    } finally {
      setZipBusy(false);
    }
  };

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    if (tab === "servers") {
      data.servers.forEach((s) => set.add(s.category));
    } else {
      data.skills.filter((s) => s.scope === tab).forEach((s) => set.add(s.category));
    }
    return Array.from(set);
  }, [data.skills, data.servers, tab]);

  const filteredSkills = useMemo(() => {
    if (tab === "servers") return [];
    const q = query.trim().toLowerCase();
    return data.skills.filter((s) => {
      if (s.scope !== tab) return false;
      if (category !== "All" && s.category !== category) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    });
  }, [data.skills, tab, category, query]);

  const filteredServers = useMemo(() => {
    if (tab !== "servers") return [];
    const q = query.trim().toLowerCase();
    return data.servers.filter((s) => {
      if (category !== "All" && s.category !== category) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q)
      );
    });
  }, [data.servers, tab, category, query]);

  const resultCount = tab === "servers" ? filteredServers.length : filteredSkills.length;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* Compact sticky header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-5">
          <a href="#top" className="flex items-center gap-2 text-sm font-semibold tracking-tight">
            <img
              src="/logo.svg"
              alt="Faber MCP"
              width={24}
              height={24}
              className="rounded-md select-none"
              draggable={false}
            />
            <span>Faber MCP</span>
          </a>

          <nav className="hidden items-center gap-5 text-xs text-[var(--text-secondary)] sm:flex">
            <a href="#library" className="hover:text-[var(--text)] transition-colors">
              Library
            </a>
            <a href="#guides" className="hover:text-[var(--text)] transition-colors">
              Guides
            </a>
            <a
              href="https://github.com/alter-syno/faber-mcp"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--text)] transition-colors"
            >
              GitHub
              <ExternalLink className="h-3 w-3" />
            </a>
          </nav>

          <div className="flex items-center gap-1.5">
            <CopyButton text={data.hubUrl} label="Copy /mcp" variant="outline" />
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)] transition-colors cursor-pointer"
            >
              {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-5xl px-4 sm:px-5">
        {/* Balanced, compact hero */}
        <section className="mx-auto max-w-2xl pb-8 pt-10 text-center sm:pt-14">
          <div className="mb-3.5 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
            <Sparkles className="h-3 w-3 text-[var(--accent)]" />
            <span>
              {data.counts.webSkills} Web Skills · {data.counts.localSkills} Local PC · {data.counts.mcpServers} MCP Servers
            </span>
          </div>

          <h1 className="font-editorial text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
            Faber MCP Library
          </h1>
          <p className="mx-auto mt-2.5 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)]">
            Live from GitHub — download any web skill as a <code className="rounded bg-[var(--bg-surface)] px-1 py-0.5 text-xs">.zip</code> for Claude &amp; Gemini{" "}
            <code className="rounded bg-[var(--bg-surface)] px-1 py-0.5 text-xs">/</code> commands, or copy an isolated{" "}
            <code className="rounded bg-[var(--bg-surface)] px-1 py-0.5 text-xs">/mcp</code> URL.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={handleDownloadBundle}
              disabled={zipBusy}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--text)] px-4 py-2 text-xs font-medium text-[var(--bg)] transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
            >
              {zipBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
              Zip All {data.counts.webSkills} Web Skills
            </button>
            <a
              href="#guides"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2 text-xs font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-hover)]"
            >
              <BookOpen className="h-3.5 w-3.5" />
              Setup Guides
            </a>
          </div>
        </section>

        {/* Search & Filters */}
        <section id="library" className="scroll-mt-16 pb-14">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-2.5 sm:p-3">
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search skills or MCP servers..."
                  className="w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] py-1.5 pl-8 pr-3 text-xs text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-0.5">
                {([
                  ["web", `Web Skills (${data.counts.webSkills})`],
                  ["local", `Local PC (${data.counts.localSkills})`],
                  ["servers", `MCP Servers (${data.counts.mcpServers})`],
                ] as [FilterTab, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setTab(key);
                      setCategory("All");
                    }}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      tab === key
                        ? "bg-[var(--bg-surface)] text-[var(--text)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5">
              <div className="flex flex-wrap gap-1">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] transition-colors cursor-pointer ${
                      category === cat
                        ? "bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium"
                        : "text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-[var(--text-muted)]">{resultCount} shown</span>
            </div>
          </div>

          {tab === "local" && (
            <p className="mt-3 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-2 text-xs text-[var(--text-secondary)]">
              These {data.counts.localSkills} skills access local PC folders, databases, Docker, ports, or <code>.env</code> files and are intentionally excluded from web downloads. Install them locally using <code>install.ps1</code> or <code>install.sh</code>.
            </p>
          )}

          {/* Grid */}
          {resultCount === 0 ? (
            <div className="mt-8 rounded-xl border border-dashed border-[var(--border)] py-12 text-center">
              <p className="text-xs text-[var(--text-secondary)]">No matching items found.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
                className="mt-2 text-xs font-medium text-[var(--accent-text)] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : tab === "servers" ? (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredServers.map((srv) => (
                <article
                  key={srv.name}
                  onClick={() => setSelectedServer(srv)}
                  className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)] cursor-pointer"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)]">
                          <Server className="h-3.5 w-3.5" />
                        </span>
                        <div className="min-w-0">
                          <h3 className="truncate text-[13px] font-semibold tracking-tight">{srv.name}</h3>
                          <p className="text-[10px] text-[var(--text-muted)]">v{srv.version} · {srv.category}</p>
                        </div>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          srv.scope === "web"
                            ? "bg-[var(--web-bg)] text-[var(--web-text)]"
                            : "bg-[var(--local-bg)] text-[var(--local-text)]"
                        }`}
                      >
                        {srv.scope === "web" ? <Globe className="h-2.5 w-2.5" /> : <HardDrive className="h-2.5 w-2.5" />}
                        {srv.scope === "web" ? "Web" : "Local"}
                      </span>
                    </div>
                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {srv.description || "Faber MCP server package."}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-2.5">
                    <span className="text-[10px] text-[var(--text-muted)]">Click for setup</span>
                    {srv.mcpUrl && <CopyButton text={srv.mcpUrl} label="Copy URL" />}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSkills.map((skill) => (
                <article
                  key={skill.name}
                  onClick={() => setSelectedSkill(skill)}
                  className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)] cursor-pointer"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h3 className="truncate font-mono text-[13px] font-semibold tracking-tight">/{skill.name}</h3>
                        <p className="text-[10px] text-[var(--text-muted)]">{skill.category}</p>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          skill.scope === "web"
                            ? "bg-[var(--web-bg)] text-[var(--web-text)]"
                            : "bg-[var(--local-bg)] text-[var(--local-text)]"
                        }`}
                      >
                        {skill.scope === "web" ? <Globe className="h-2.5 w-2.5" /> : <HardDrive className="h-2.5 w-2.5" />}
                        {skill.scope === "web" ? "Web" : "Local"}
                      </span>
                    </div>
                    <p className="mt-2.5 line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-1.5 border-t border-[var(--border)] pt-2.5">
                    {skill.scope === "web" ? (
                      <>
                        <button
                          type="button"
                          onClick={(e) => handleDownloadSkill(skill, e)}
                          disabled={zipBusy}
                          className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[var(--text)] hover:bg-[var(--bg-hover)] disabled:opacity-50 transition-colors cursor-pointer"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Zip
                        </button>
                        {skill.mcpUrl && <CopyButton text={skill.mcpUrl} label="Copy /mcp" />}
                      </>
                    ) : (
                      <span className="text-[10px] text-[var(--text-muted)]">Requires local installer</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Compact Setup Guides */}
        <section id="guides" className="scroll-mt-16 border-t border-[var(--border)] py-12">
          <h2 className="font-editorial text-2xl font-medium tracking-tight">Setup guides</h2>
          <p className="mt-1 text-xs text-[var(--text-secondary)]">
            Every web skill zips directly in your browser from GitHub — no stale files.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent-text)]">
                <Download className="h-3.5 w-3.5" />
              </div>
              <h3 className="mt-3 text-xs font-semibold">1. Literal / Skills</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                Click <strong>Zip</strong> on any web skill, then upload it in{" "}
                <strong>Plugins → Skills → Add</strong> on Claude Web or Gemini Web.
              </p>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--web-bg)] text-[var(--web-text)]">
                <Globe className="h-3.5 w-3.5" />
              </div>
              <h3 className="mt-3 text-xs font-semibold">2. Remote MCP URL</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                Paste the clean 3-tool hub or an isolated <code>/mcp/&lt;skill&gt;</code> URL.
              </p>
              <div className="mt-3 flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5">
                <code className="truncate text-[10px] text-[var(--text-secondary)]">{data.hubUrl}</code>
                <CopyButton text={data.hubUrl} label="Copy" />
              </div>
            </div>

            <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4">
              <div className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--local-bg)] text-[var(--local-text)]">
                <Terminal className="h-3.5 w-3.5" />
              </div>
              <h3 className="mt-3 text-xs font-semibold">3. Local PC Suite</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                For local DBs, Docker, ports, logs, and <code>.env</code> in IDEs:
              </p>
              <div className="mt-3 flex flex-col gap-1.5">
                <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1">
                  <code className="truncate text-[10px] text-[var(--text-secondary)]">Win: irm .../install.ps1 | iex</code>
                  <CopyButton text={INSTALL_PS1} label="Copy" />
                </div>
                <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1">
                  <code className="truncate text-[10px] text-[var(--text-secondary)]">Unix: curl .../install.sh | bash</code>
                  <CopyButton text={INSTALL_SH} label="Copy" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-6">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-2 px-4 text-[11px] text-[var(--text-muted)] sm:flex-row sm:px-5">
          <p>Faber MCP · fabermcp.vercel.app</p>
          <div className="flex items-center gap-4">
            <a href={data.skillsDirectoryUrl} target="_blank" rel="noreferrer" className="hover:text-[var(--text)]">
              /skills JSON
            </a>
            <a href="https://github.com/alter-syno/faber-mcp" target="_blank" rel="noreferrer" className="hover:text-[var(--text)]">
              GitHub
            </a>
          </div>
        </div>
      </footer>

      {/* Live Zip Progress Toast */}
      {zipState && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-50 w-72 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-3.5 shadow-2xl"
        >
          <div className="flex items-center gap-2 text-xs font-medium">
            {zipState.phase === "done" ? (
              <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            ) : zipState.phase === "error" ? (
              <AlertCircle className="h-3.5 w-3.5 shrink-0 text-rose-400" />
            ) : (
              <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin text-[var(--accent)]" />
            )}
            <span className="truncate">{zipState.label}</span>
          </div>
          {zipState.phase !== "error" && (
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
              <div
                className={`h-full rounded-full transition-all duration-200 ${
                  zipState.phase === "done" ? "bg-emerald-400" : "bg-[var(--accent)]"
                }`}
                style={{ width: `${Math.max(4, zipState.percent)}%` }}
              />
            </div>
          )}
        </div>
      )}

      {/* Skill Detail Modal */}
      {selectedSkill && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedSkill(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-mono text-base font-semibold">/{selectedSkill.name}</h2>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                      selectedSkill.scope === "web"
                        ? "bg-[var(--web-bg)] text-[var(--web-text)]"
                        : "bg-[var(--local-bg)] text-[var(--local-text)]"
                    }`}
                  >
                    {selectedSkill.scope === "web" ? "Web Ready" : "Local PC Only"}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{selectedSkill.category}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                aria-label="Close modal"
                className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              {selectedSkill.description}
            </p>

            {selectedSkill.scope === "web" && (
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => handleDownloadSkill(selectedSkill)}
                  disabled={zipBusy}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--text)] px-3.5 py-1.5 text-xs font-medium text-[var(--bg)] hover:opacity-90 disabled:opacity-50 cursor-pointer"
                >
                  {zipBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
                  Zip &amp; Download from GitHub
                </button>
                {selectedSkill.mcpUrl && (
                  <CopyButton text={selectedSkill.mcpUrl} label="Copy isolated /mcp" variant="outline" />
                )}
              </div>
            )}

            {selectedSkill.tools.length > 0 && (
              <div className="mt-4">
                <p className="text-[10px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  Scoped MCP tools
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {selectedSkill.tools.map((t) => (
                    <code
                      key={t}
                      className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 text-[11px] text-[var(--text-secondary)]"
                    >
                      {t}
                    </code>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3.5">
              <div className="flex flex-wrap gap-1 border-b border-[var(--border)] pb-2.5">
                {([
                  ["claude", "Claude Web"],
                  ["chatgpt", "ChatGPT Web"],
                  ["gemini", "Gemini Web"],
                  ["local", "Local IDE"],
                ] as [GuidePlatform, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setGuideTab(key)}
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium cursor-pointer ${
                      guideTab === key
                        ? "bg-[var(--bg-surface)] text-[var(--text)]"
                        : "text-[var(--text-muted)] hover:text-[var(--text)]"
                    }`}
                  >
                    {key === "local" && <Laptop className="h-3 w-3" />}
                    {label}
                  </button>
                ))}
              </div>
              <div className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                {guideTab === "claude" && selectedSkill.scope === "web" && (
                  <p>
                    Click <strong>Zip &amp; Download</strong>, then upload it under{" "}
                    <strong>claude.ai/plugins → Skills → Add</strong> for literal <code>/{selectedSkill.name}</code>. Or paste{" "}
                    <code>{selectedSkill.mcpUrl}</code> under <strong>Connectors</strong>.
                  </p>
                )}
                {guideTab === "chatgpt" && selectedSkill.scope === "web" && (
                  <p>
                    Open <strong>chatgpt.com/plugins → Add custom MCP server</strong> and paste <code>{selectedSkill.mcpUrl}</code>.
                  </p>
                )}
                {guideTab === "gemini" && selectedSkill.scope === "web" && (
                  <p>
                    Open <strong>gemini.google.com/customize/connectors</strong>. Upload the zipped skill under{" "}
                    <strong>Skills</strong>, or paste <code>{selectedSkill.mcpUrl}</code> under <strong>Connectors</strong>.
                  </p>
                )}
                {(guideTab === "local" || selectedSkill.scope === "local") && (
                  <div>
                    <p>Install locally for Antigravity, Claude Code, Cursor, Devin, or OpenCode:</p>
                    <div className="mt-2 flex items-center justify-between rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1.5">
                      <code className="truncate text-[10px]">{INSTALL_PS1}</code>
                      <CopyButton text={INSTALL_PS1} label="Copy" />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Server Detail Modal */}
      {selectedServer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedServer(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold">{selectedServer.name}</h2>
                <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                  v{selectedServer.version} · {selectedServer.category} · {selectedServer.scope === "web" ? "Web & Local" : "Local PC Only"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedServer(null)}
                aria-label="Close modal"
                className="rounded-md p-1 text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              {selectedServer.description || "Faber MCP server package."}
            </p>
            <div className="mt-4 flex flex-col gap-2">
              {selectedServer.mcpUrl && (
                <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5">
                  <code className="truncate text-[11px]">{selectedServer.mcpUrl}</code>
                  <CopyButton text={selectedServer.mcpUrl} label="Copy" />
                </div>
              )}
              <div className="flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5">
                <code className="truncate text-[11px]">{INSTALL_PS1}</code>
                <CopyButton text={INSTALL_PS1} label="Win" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
