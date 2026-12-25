"use client";

import { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Check,
  Copy,
  Download,
  ExternalLink,
  Globe,
  HardDrive,
  Laptop,
  Moon,
  Search,
  Server,
  Sparkles,
  Sun,
  Terminal,
  X,
} from "lucide-react";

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

type FilterTab = "web" | "all" | "local" | "servers";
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
      window.setTimeout(() => setCopied(false), 1600);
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
      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${cls}`}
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

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    const source = tab === "servers" ? data.servers : data.skills;
    source.forEach((item) => set.add(item.category));
    return Array.from(set);
  }, [data.skills, data.servers, tab]);

  const filteredSkills = useMemo(() => {
    if (tab === "servers") return [];
    const q = query.trim().toLowerCase();
    return data.skills.filter((s) => {
      if (tab === "web" && s.scope !== "web") return false;
      if (tab === "local" && s.scope !== "local") return false;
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
      {/* Minimal sticky header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
            <img
              src="/logo.svg"
              alt="Faber MCP logo"
              width={28}
              height={28}
              className="rounded-lg select-none"
              draggable={false}
            />
            <span>Faber MCP</span>
          </a>

          <nav className="hidden items-center gap-6 text-sm text-[var(--text-secondary)] sm:flex">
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
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <CopyButton text={data.hubUrl} label="Copy /mcp" variant="outline" />
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)] transition-colors cursor-pointer"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Editorial Hero */}
        <section className="mx-auto max-w-3xl pb-12 pt-16 text-center sm:pt-24">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>
              {data.counts.webSkills} Web Skills · {data.counts.localSkills} Local-Only · {data.counts.mcpServers} MCP Servers
            </span>
          </div>

          <h1 className="font-editorial text-4xl font-medium leading-tight tracking-tight sm:text-5xl md:text-6xl">
            Skills &amp; MCP servers, ready for every AI agent.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            Browse downloadable <code className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 text-sm">.zip</code> skills for literal{" "}
            <code className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 text-sm">/</code> commands in Claude &amp; Gemini, isolated{" "}
            <code className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 text-sm">/mcp</code> URLs for web chats, and local stdio servers for IDEs.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href={data.bundleZipUrl}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--text)] px-5 py-2.5 text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90"
            >
              <Download className="h-4 w-4" />
              Download Web Skills (.zip)
            </a>
            <a
              href="#guides"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--bg-hover)]"
            >
              <BookOpen className="h-4 w-4" />
              Read Setup Guides
            </a>
          </div>
        </section>

        {/* Search & Filters */}
        <section id="library" className="scroll-mt-20 pb-20">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3 sm:p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search skills or MCP servers (e.g. qa-design, brevo, wind, motion)..."
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] py-2.5 pl-10 pr-4 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-1">
                {([
                  ["web", `Web (${data.counts.webSkills})`],
                  ["all", `All Skills (${data.counts.totalSkills})`],
                  ["local", `Local (${data.counts.localSkills})`],
                  ["servers", `MCP (${data.counts.mcpServers})`],
                ] as [FilterTab, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setTab(key);
                      setCategory("All");
                    }}
                    className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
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

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`rounded-full px-3 py-1 text-xs transition-colors cursor-pointer ${
                      category === cat
                        ? "bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium"
                        : "text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <span className="text-xs text-[var(--text-muted)]">{resultCount} results</span>
            </div>
          </div>

          {/* Grid */}
          {resultCount === 0 ? (
            <div className="mt-10 rounded-2xl border border-dashed border-[var(--border)] py-16 text-center">
              <p className="text-sm text-[var(--text-secondary)]">No matching skills or MCP servers found.</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setCategory("All");
                }}
                className="mt-3 text-xs font-medium text-[var(--accent-text)] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : tab === "servers" ? (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredServers.map((srv) => (
                <article
                  key={srv.name}
                  onClick={() => setSelectedServer(srv)}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)] cursor-pointer"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--text-secondary)]">
                          <Server className="h-4 w-4" />
                        </span>
                        <div>
                          <h3 className="text-sm font-semibold tracking-tight">{srv.name}</h3>
                          <p className="text-[11px] text-[var(--text-muted)]">v{srv.version} · {srv.category}</p>
                        </div>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          srv.scope === "web"
                            ? "bg-[var(--web-bg)] text-[var(--web-text)]"
                            : "bg-[var(--local-bg)] text-[var(--local-text)]"
                        }`}
                      >
                        {srv.scope === "web" ? <Globe className="h-3 w-3" /> : <HardDrive className="h-3 w-3" />}
                        {srv.scope === "web" ? "Web" : "Local"}
                      </span>
                    </div>
                    <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {srv.description || "Faber MCP server package."}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
                    <span className="text-[11px] text-[var(--text-muted)]">Click for setup</span>
                    {srv.mcpUrl && <CopyButton text={srv.mcpUrl} label="Copy URL" />}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredSkills.map((skill) => (
                <article
                  key={skill.name}
                  onClick={() => setSelectedSkill(skill)}
                  className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)] cursor-pointer"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-mono text-sm font-semibold tracking-tight">/{skill.name}</h3>
                        <p className="mt-0.5 text-[11px] text-[var(--text-muted)]">{skill.category}</p>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium shrink-0 ${
                          skill.scope === "web"
                            ? "bg-[var(--web-bg)] text-[var(--web-text)]"
                            : "bg-[var(--local-bg)] text-[var(--local-text)]"
                        }`}
                      >
                        {skill.scope === "web" ? <Globe className="h-3 w-3" /> : <HardDrive className="h-3 w-3" />}
                        {skill.scope === "web" ? "Web Ready" : "Local PC"}
                      </span>
                    </div>
                    <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                    {skill.zipUrl ? (
                      <a
                        href={skill.zipUrl}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--text)] hover:bg-[var(--bg-hover)] transition-colors"
                      >
                        <Download className="h-3.5 w-3.5" />
                        .zip
                      </a>
                    ) : (
                      <span className="text-[11px] text-[var(--text-muted)]">IDE / CLI installer</span>
                    )}
                    {skill.mcpUrl ? (
                      <CopyButton text={skill.mcpUrl} label="Copy /mcp URL" />
                    ) : (
                      <span className="text-[11px] text-[var(--text-muted)]">View guide</span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Guides */}
        <section id="guides" className="scroll-mt-20 border-t border-[var(--border)] py-20">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-3xl font-medium tracking-tight sm:text-4xl">
              Quick setup guides
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Use <code className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 text-xs">.zip</code> uploads for literal{" "}
              <code className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 text-xs">/</code> skills in Claude &amp; Gemini, or connect an isolated{" "}
              <code className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 text-xs">/mcp</code> URL.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
                <Download className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-sm font-semibold">1. Literal / Skills (Claude &amp; Gemini)</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                Download any individual skill <strong>.zip</strong> above, then open{" "}
                <strong>Plugins → Skills → Add</strong> in Claude Web or Gemini Web and upload the archive. It immediately appears when you type{" "}
                <code>/</code> in chat.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--web-bg)] text-[var(--web-text)]">
                <Globe className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-sm font-semibold">2. Remote MCP Connector</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                Paste the clean 3-tool hub URL below, or copy any single <code>/mcp/&lt;skill&gt;</code> URL so the AI cannot call unrelated tools.
              </p>
              <div className="mt-4 flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
                <code className="truncate text-[11px] text-[var(--text-secondary)]">{data.hubUrl}</code>
                <CopyButton text={data.hubUrl} label="Copy" />
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-6">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--local-bg)] text-[var(--local-text)]">
                <Terminal className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-sm font-semibold">3. Local PC MCP (All 29 Servers)</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                For local databases, Docker, ports, logs, and <code>.env</code> tools in Antigravity, Cursor, Claude Code, Devin, or OpenCode:
              </p>
              <div className="mt-4 flex flex-col gap-2">
                <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
                  <code className="truncate text-[11px] text-[var(--text-secondary)]">PS: irm .../install.ps1 | iex</code>
                  <CopyButton text={INSTALL_PS1} label="Win" />
                </div>
                <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
                  <code className="truncate text-[11px] text-[var(--text-secondary)]">sh: curl .../install.sh | bash</code>
                  <CopyButton text={INSTALL_SH} label="Unix" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6">
          <p>Faber MCP · Web-only gateway &amp; local suite</p>
          <div className="flex items-center gap-5">
            <a href={data.skillsDirectoryUrl} target="_blank" rel="noreferrer" className="hover:text-[var(--text)]">
              /skills JSON
            </a>
            <a href={data.bundleZipUrl} className="hover:text-[var(--text)]">
              faber-web-skills.zip
            </a>
            <a href="https://github.com/alter-syno/faber-mcp" target="_blank" rel="noreferrer" className="hover:text-[var(--text)]">
              Repository
            </a>
          </div>
        </div>
      </footer>

      {/* Skill Detail Modal */}
      {selectedSkill && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setSelectedSkill(null)}
        >
          <div
            className="w-full max-w-xl rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-mono text-lg font-semibold">/{selectedSkill.name}</h2>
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
                <p className="mt-1 text-xs text-[var(--text-muted)]">{selectedSkill.category}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedSkill.description}
            </p>

            {selectedSkill.scope === "web" && (
              <div className="mt-5 flex flex-wrap gap-2">
                {selectedSkill.zipUrl && (
                  <a
                    href={selectedSkill.zipUrl}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--text)] px-4 py-2 text-xs font-medium text-[var(--bg)] hover:opacity-90"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download {selectedSkill.name}.zip
                  </a>
                )}
                {selectedSkill.mcpUrl && (
                  <CopyButton text={selectedSkill.mcpUrl} label="Copy isolated /mcp URL" variant="outline" />
                )}
              </div>
            )}

            {selectedSkill.tools.length > 0 && (
              <div className="mt-5">
                <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  Scoped MCP tools
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {selectedSkill.tools.map((t) => (
                    <code
                      key={t}
                      className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-[11px] text-[var(--text-secondary)]"
                    >
                      {t}
                    </code>
                  ))}
                </div>
              </div>
            )}

            {/* Platform guide tabs */}
            <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
              <div className="flex flex-wrap gap-1 border-b border-[var(--border)] pb-3">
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
                    className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium cursor-pointer ${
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
              <div className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                {guideTab === "claude" && selectedSkill.scope === "web" && (
                  <p>
                    For literal <code>/{selectedSkill.name}</code> autocomplete, download <strong>{selectedSkill.name}.zip</strong> and upload it under{" "}
                    <strong>claude.ai/plugins → Skills → Add</strong>. Or paste <code>{selectedSkill.mcpUrl}</code> under <strong>Connectors</strong>.
                  </p>
                )}
                {guideTab === "chatgpt" && selectedSkill.scope === "web" && (
                  <p>
                    Open <strong>chatgpt.com/plugins → Add custom MCP server</strong> and paste <code>{selectedSkill.mcpUrl}</code>. Upload{" "}
                    <code>/logo.png</code> if you want the Faber MCP icon.
                  </p>
                )}
                {guideTab === "gemini" && selectedSkill.scope === "web" && (
                  <p>
                    Open <strong>gemini.google.com/customize/connectors</strong>. Upload <strong>{selectedSkill.name}.zip</strong> under{" "}
                    <strong>Skills</strong>, or paste <code>{selectedSkill.mcpUrl}</code> under <strong>Connectors → + Custom</strong>.
                  </p>
                )}
                {(guideTab === "local" || selectedSkill.scope === "local") && (
                  <div>
                    <p>Install locally so <code>/{selectedSkill.name}</code> works inside Antigravity, Claude Code, Cursor, Devin, or OpenCode:</p>
                    <div className="mt-2 flex items-center justify-between rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2">
                      <code className="truncate text-[11px]">{INSTALL_PS1}</code>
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
            className="w-full max-w-lg rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold">{selectedServer.name}</h2>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  v{selectedServer.version} · {selectedServer.category} · {selectedServer.scope === "web" ? "Web & Local" : "Local PC Only"}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedServer(null)}
                aria-label="Close modal"
                className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {selectedServer.description || "Faber MCP server package."}
            </p>
            <div className="mt-5 flex flex-col gap-2">
              {selectedServer.mcpUrl && (
                <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
                  <code className="truncate text-xs">{selectedServer.mcpUrl}</code>
                  <CopyButton text={selectedServer.mcpUrl} label="Copy URL" />
                </div>
              )}
              <div className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
                <code className="truncate text-xs">{INSTALL_PS1}</code>
                <CopyButton text={INSTALL_PS1} label="Win" />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
