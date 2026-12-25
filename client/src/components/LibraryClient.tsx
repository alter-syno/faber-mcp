"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import {
  AlertCircle,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  Globe,
  HardDrive,
  Laptop,
  Loader2,
  Moon,
  Search,
  Sparkles,
  Sun,
  Terminal,
  X,
} from "lucide-react";
import { InfoTooltip } from "@/components/InfoTooltip";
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
  icon: string;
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
  icon: string;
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
type ToastNotice = { id: number; kind: "success" | "error" | "info"; text: string };

const INSTALL_PS1 = "irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex";
const INSTALL_SH = "curl -fsSL https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.sh | bash";

const ALL_AGENTS = [
  { name: "Antigravity", flag: "antigravity", icon: "/icons/agents/antigravity.svg", mono: false, config: "~/.gemini/config/plugins/faber-mcp/mcp_config.json" },
  { name: "Claude Code", flag: "claude-code", icon: "/icons/agents/claude-code.svg", mono: false, config: "~/.claude.json" },
  { name: "Claude Desktop", flag: "claude-desktop", icon: "/icons/agents/claude-desktop.svg", mono: false, config: "%APPDATA%/Claude/claude_desktop_config.json" },
  { name: "Cursor", flag: "cursor", icon: "/icons/agents/cursor-badge.svg", mono: false, config: "~/.cursor/mcp.json" },
  { name: "Windsurf", flag: "windsurf", icon: "/icons/agents/windsurf-badge.svg", mono: false, config: "~/.codeium/windsurf/mcp_config.json" },
  { name: "Codex CLI", flag: "codex", icon: "/icons/agents/codex.svg", mono: false, config: "~/.codex/config.toml" },
  { name: "Gemini CLI", flag: "gemini", icon: "/icons/agents/gemini.svg", mono: false, config: "~/.gemini/settings.json" },
  { name: "GitHub Copilot", flag: "copilot", icon: "/icons/agents/copilot.svg", mono: false, config: "Code/User/mcp.json" },
  { name: "Devin (IDE / CLI)", flag: "devin", icon: "/icons/agents/devin.png", mono: false, config: "%APPDATA%/devin/mcp_config.json" },
  { name: "OpenCode", flag: "opencode", icon: "/icons/agents/opencode.svg", mono: true, config: "~/.config/opencode/opencode.json" },
  { name: "Cline", flag: "cline", icon: "/icons/agents/cline.svg", mono: true, config: "saoudrizwan.claude-dev/settings/cline_mcp_settings.json" },
  { name: "Roo Code", flag: "roo-code", icon: "/icons/agents/roo-code.png", mono: false, config: "rooveterinaryinc.roo-cline/settings/mcp_settings.json" },
  { name: "Continue", flag: "continue", icon: "/icons/agents/continue.png", mono: false, config: "~/.continue/config.json" },
  { name: "Zed", flag: "zed", icon: "/icons/agents/zed.svg", mono: true, config: "~/.config/zed/settings.json" },
];

function AgentIcon({ src, name, size = 16, mono = false }: { src: string; name: string; size?: number; mono?: boolean }) {
  const [broken, setBroken] = useState(false);
  if (broken) {
    return (
      <span
        className="inline-flex shrink-0 items-center justify-center rounded bg-[var(--bg-surface)] font-mono text-[10px] font-semibold text-[var(--text-secondary)]"
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        {name.slice(0, 1).toUpperCase()}
      </span>
    );
  }
  return (
    <img
      src={src}
      alt={name}
      width={size}
      height={size}
      className={`shrink-0 object-contain select-none ${mono ? "theme-mono-icon" : ""}`}
      style={{ width: size, height: size }}
      draggable={false}
      onError={() => setBroken(true)}
    />
  );
}

function CopyButton({
  text,
  label = "Copy",
  copiedLabel = "Copied",
  toastLabel,
  onNotify,
  variant = "ghost",
  className = "",
}: {
  text: string;
  label?: string;
  copiedLabel?: string;
  toastLabel?: string;
  onNotify?: (kind: ToastNotice["kind"], text: string) => void;
  variant?: "ghost" | "primary" | "outline";
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      onNotify?.("success", toastLabel || "Copied to clipboard");
      window.setTimeout(() => setCopied(false), 1400);
    } catch {
      onNotify?.("error", "Clipboard permission blocked");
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
      className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium cursor-pointer ${cls} ${className}`}
      aria-label={label}
    >
      {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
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
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [guideTab, setGuideTab] = useState<GuidePlatform>("claude");
  const [zipState, setZipState] = useState<ZipProgress | null>(null);
  const [zipBusy, setZipBusy] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [page, setPage] = useState(1);

  const MOBILE_PAGE_SIZE = 5;

  const toastTimerRef = useRef<number | null>(null);
  const marqueeTrackRef = useRef<HTMLDivElement | null>(null);
  const marqueeTweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 639px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    setPage(1);
  }, [tab, category, query]);

  const webSkillNames = useMemo(
    () => data.skills.filter((s) => s.scope === "web").map((s) => s.name),
    [data.skills],
  );
  const allSkillNames = useMemo(() => data.skills.map((s) => s.name), [data.skills]);

  const notify = (kind: ToastNotice["kind"], text: string) => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), kind, text });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  };

  useEffect(() => {
    const saved = window.localStorage.getItem("faber-theme");
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    }
  }, []);

  // GSAP silky infinite marquee strip with left/right fade
  useEffect(() => {
    const track = marqueeTrackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      marqueeTweenRef.current = gsap.to(track, {
        xPercent: -50,
        duration: 32,
        ease: "none",
        repeat: -1,
      });
    }, track);

    return () => ctx.revert();
  }, []);

  // Elapsed seconds while zipping
  useEffect(() => {
    if (!zipBusy) {
      setElapsedSec(0);
      return;
    }
    const start = Date.now();
    const id = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - start) / 1000));
    }, 500);
    return () => window.clearInterval(id);
  }, [zipBusy]);

  const toggleTheme = (e: React.MouseEvent<HTMLButtonElement>) => {
    const next = theme === "dark" ? "light" : "dark";
    const apply = () => {
      document.documentElement.setAttribute("data-theme", next);
      window.localStorage.setItem("faber-theme", next);
      flushSync(() => setTheme(next));
    };

    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> };
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!docWithVT.startViewTransition || reduce) {
      apply();
      return;
    }

    const rect = e.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    ) + 64;

    const transition = docWithVT.startViewTransition(apply);
    transition.ready.then(() => {
      const anim = document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 420,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "forwards",
          pseudoElement: "::view-transition-new(root)",
        },
      );
      anim.finished.catch(() => {});
    }).catch(() => {});
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedSkill(null);
        setSelectedServer(null);
        setShowDownloadModal(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleOpenSkill = (skill: SkillItem) => {
    setSelectedSkill(skill);
    setGuideTab(skill.scope === "local" ? "local" : "claude");
  };

  const handleDownloadSkill = async (skill: SkillItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (skill.scope !== "web" || zipBusy) return;
    setZipBusy(true);
    try {
      await downloadSkillZipFromGitHub(skill.name, (p) => setZipState({
        ...p,
        label: p.label.replace(/\.\.\./g, ""),
      }));
      notify("success", `Downloaded ${skill.name}.zip`);
      window.setTimeout(() => setZipState(null), 2200);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Zip download failed";
      setZipState({ phase: "error", label: msg, current: 0, total: 1, percent: 0 });
      notify("error", msg);
      window.setTimeout(() => setZipState(null), 4000);
    } finally {
      setZipBusy(false);
    }
  };

  const handleDownloadBundle = async (names: string[], label: string) => {
    if (zipBusy) return;
    setShowDownloadModal(false);
    setZipBusy(true);
    try {
      await downloadBundleZipFromGitHub(names, (p) => setZipState({
        ...p,
        label: p.label.replace(/\.\.\./g, ""),
      }));
      notify("success", `Downloaded ${label} (${names.length} skills)`);
      window.setTimeout(() => setZipState(null), 2400);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Bundle zip failed";
      setZipState({ phase: "error", label: msg, current: 0, total: names.length, percent: 0 });
      notify("error", msg);
      window.setTimeout(() => setZipState(null), 4000);
    } finally {
      setZipBusy(false);
    }
  };

  const categories = useMemo(() => {
    const set = new Set<string>(["All"]);
    if (tab === "servers") {
      data.servers.forEach((s) => set.add(s.category));
    } else if (tab === "all") {
      data.skills.forEach((s) => set.add(s.category));
    } else {
      data.skills.filter((s) => s.scope === tab).forEach((s) => set.add(s.category));
    }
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
  const totalPages = Math.max(1, Math.ceil(resultCount / MOBILE_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleSkills = isMobile
    ? filteredSkills.slice((safePage - 1) * MOBILE_PAGE_SIZE, safePage * MOBILE_PAGE_SIZE)
    : filteredSkills;
  const visibleServers = isMobile
    ? filteredServers.slice((safePage - 1) * MOBILE_PAGE_SIZE, safePage * MOBILE_PAGE_SIZE)
    : filteredServers;

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex shrink-0 items-center gap-2.5 text-sm font-semibold tracking-tight">
            <img src="/logo.svg" alt="Faber MCP" width={26} height={26} className="rounded-md select-none" draggable={false} />
            <span>Faber MCP</span>
          </a>

          <nav className="hidden items-center gap-6 text-xs font-medium text-[var(--text-secondary)] sm:flex">
            <a href="#library" className="hover:text-[var(--text)]">Library</a>
            <a href="#local-agents" className="hover:text-[var(--text)]">Local Install</a>
            <a href="#guides" className="hover:text-[var(--text)]">Web Guides</a>
            <a
              href="https://github.com/alter-syno/faber-mcp"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--text)]"
            >
              GitHub
              <ExternalLink className="h-3 w-3" />
            </a>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <InfoTooltip
              align="right"
              label="About /mcp hub"
              text="Copies the clean 3-tool Streamable HTTP hub URL for Claude Web, ChatGPT Web, and Gemini Web."
            />
            <CopyButton
              text={data.hubUrl}
              label="Copy /mcp"
              toastLabel="Copied hub /mcp URL"
              onNotify={notify}
              variant="outline"
              className="w-[108px]"
            />
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              title="Toggle dark/light theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)] cursor-pointer"
            >
              {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="mx-auto max-w-2xl pb-10 pt-12 text-center sm:pt-16"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-3.5 py-1 text-xs font-medium text-[var(--text-secondary)]">
            <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>
              Local: {data.counts.totalSkills} skills &amp; {data.counts.mcpServers} MCP · Web: {data.counts.webSkills} skills
            </span>
          </div>

          <h1 className="font-editorial text-3xl font-medium leading-tight tracking-tight sm:text-5xl">
            Faber MCP Library
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
            <strong>Local AI agents</strong> (IDE &amp; CLI) support <strong>all {data.counts.totalSkills} skills</strong>. Web chats support{" "}
            <strong>{data.counts.webSkills} web-accessible skills</strong> via live GitHub{" "}
            <code className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 text-xs">.zip</code> or isolated{" "}
            <code className="rounded bg-[var(--bg-surface)] px-1.5 py-0.5 text-xs">/mcp</code> URLs.
          </p>

          {/* Infinite Marquee Strip with all 14 real agent logos & left/right fade */}
          <div
            className="marquee-fade relative mx-auto mt-6 w-full max-w-2xl overflow-hidden py-1"
            onMouseEnter={() => marqueeTweenRef.current?.pause()}
            onMouseLeave={() => marqueeTweenRef.current?.resume()}
          >
            <div ref={marqueeTrackRef} className="flex w-max items-center gap-3">
              {[...ALL_AGENTS, ...ALL_AGENTS].map((agent, idx) => (
                <a
                  key={`${agent.flag}-${idx}`}
                  href="#local-agents"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-1.5 text-[11px] font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                >
                  <AgentIcon src={agent.icon} name={agent.name} size={16} mono={agent.mono} />
                  <span>{agent.name}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setShowDownloadModal(true)}
              disabled={zipBusy}
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--text)] px-4 py-2.5 text-xs font-medium text-[var(--bg)] hover:opacity-90 disabled:opacity-50 cursor-pointer"
            >
              {zipBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
              {zipBusy ? `Processing (${elapsedSec}s)` : "Download All Skills"}
            </button>
            <a
              href="#local-agents"
              className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 py-2.5 text-xs font-medium text-[var(--text)] hover:bg-[var(--bg-hover)]"
            >
              <Terminal className="h-3.5 w-3.5" />
              Local Install Guide
            </a>
          </div>
        </motion.section>

        {/* Search & Filters */}
        <section id="library" className="scroll-mt-20 pb-16">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3 sm:p-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search skills or MCP servers"
                  placeholder="Search skills or MCP servers"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--bg)] py-2 pl-10 pr-4 text-sm text-[var(--text)] placeholder:text-[var(--text-muted)] focus:border-[var(--border-strong)] focus:outline-none"
                />
              </div>

              <div className="flex flex-nowrap items-center gap-1 overflow-x-auto whitespace-nowrap scrollbar-none rounded-xl border border-[var(--border)] bg-[var(--bg)] p-1">
                {([
                  ["web", `Web (${data.counts.webSkills})`],
                  ["all", `All Local (${data.counts.totalSkills})`],
                  ["local", `Local-Only (${data.counts.localSkills})`],
                  ["servers", `MCP (${data.counts.mcpServers})`],
                ] as [FilterTab, string][]).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setTab(key);
                      setCategory("All");
                    }}
                    className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium cursor-pointer ${
                      tab === key ? "bg-[var(--bg-surface)] text-[var(--text)]" : "text-[var(--text-secondary)] hover:text-[var(--text)]"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
              <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto whitespace-nowrap scrollbar-none">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`shrink-0 rounded-full px-3 py-1 text-xs cursor-pointer ${
                      category === cat
                        ? "bg-[var(--accent-soft)] text-[var(--accent-text)] font-medium"
                        : "text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <span className="inline-flex shrink-0 items-center gap-1.5 text-xs text-[var(--text-muted)]">
                {resultCount} shown
                <InfoTooltip
                  align="right"
                  label="Pagination info"
                  text="On mobile, items paginate 5 per page for faster scrolling. Desktop displays all matching items."
                />
              </span>
            </div>
          </div>

          {tab === "local" && (
            <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-4 py-3 text-xs leading-relaxed text-[var(--text-secondary)]">
              These <strong>{data.counts.localSkills} skills</strong> work in <strong>local AI agents (IDE &amp; CLI)</strong> because they access PC folders, local databases, Docker, ports, or <code>.env</code> files. They are excluded from web chat downloads.
            </div>
          )}

          {/* Grid */}
          {resultCount === 0 ? (
            <div className="mt-8 rounded-2xl border border-dashed border-[var(--border)] py-14 text-center">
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
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleServers.map((srv, idx) => (
                <motion.article
                  key={srv.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: Math.min(idx, 8) * 0.03, ease: "easeOut" }}
                  whileHover={{ y: -2 }}
                  onClick={() => setSelectedServer(srv)}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)] cursor-pointer"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <img src={srv.icon} alt={`${srv.name} logo`} width={32} height={32} className="h-8 w-8 shrink-0 rounded-lg select-none" draggable={false} />
                        <div className="min-w-0">
                          <h3 className="truncate text-sm font-semibold tracking-tight">{srv.name}</h3>
                          <p className="text-[11px] text-[var(--text-muted)]">v{srv.version} · {srv.category}</p>
                        </div>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          srv.scope === "web" ? "bg-[var(--web-bg)] text-[var(--web-text)]" : "bg-[var(--local-bg)] text-[var(--local-text)]"
                        }`}
                      >
                        {srv.scope === "web" ? <Globe className="h-3 w-3" /> : <HardDrive className="h-3 w-3" />}
                        {srv.scope === "web" ? "Web + Local" : "Local"}
                      </span>
                    </div>
                    <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {srv.description || "Faber MCP server package."}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
                    <span className="text-[11px] text-[var(--text-muted)]">Click for setup</span>
                    {srv.mcpUrl && <CopyButton text={srv.mcpUrl} label="Copy /mcp" toastLabel={`Copied ${srv.name} URL`} onNotify={notify} />}
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {visibleSkills.map((skill, idx) => (
                <motion.article
                  key={skill.name}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.24, delay: Math.min(idx, 8) * 0.03, ease: "easeOut" }}
                  whileHover={{ y: -2 }}
                  onClick={() => handleOpenSkill(skill)}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)] cursor-pointer"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <img src={skill.icon} alt={`${skill.name} logo`} width={32} height={32} className="h-8 w-8 shrink-0 rounded-lg select-none" draggable={false} />
                        <div className="min-w-0">
                          <h3 className="truncate font-mono text-sm font-semibold tracking-tight">/{skill.name}</h3>
                          <p className="text-[11px] text-[var(--text-muted)]">{skill.category}</p>
                        </div>
                      </div>
                      <span
                        className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          skill.scope === "web" ? "bg-[var(--web-bg)] text-[var(--web-text)]" : "bg-[var(--local-bg)] text-[var(--local-text)]"
                        }`}
                      >
                        {skill.scope === "web" ? <Globe className="h-3 w-3" /> : <HardDrive className="h-3 w-3" />}
                        {skill.scope === "web" ? "Web" : "Local"}
                      </span>
                    </div>
                    <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {skill.description}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-3">
                    {skill.scope === "web" ? (
                      <>
                        <button
                          type="button"
                          onClick={(e) => handleDownloadSkill(skill, e)}
                          disabled={zipBusy}
                          className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[var(--text)] hover:bg-[var(--bg-hover)] disabled:opacity-50 cursor-pointer"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Zip
                        </button>
                        {skill.mcpUrl && <CopyButton text={skill.mcpUrl} label="Copy /mcp" toastLabel={`Copied ${skill.name} URL`} onNotify={notify} />}
                      </>
                    ) : (
                      <a
                        href="#local-agents"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]"
                      >
                        <Terminal className="h-3.5 w-3.5" />
                        Local IDE / CLI
                      </a>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {/* Mobile-only Pagination (5 items per page) */}
          {isMobile && totalPages > 1 && (
            <div className="mt-6 flex items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2.5 sm:hidden">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>
              <span className="text-xs font-medium text-[var(--text-secondary)]">
                Page {safePage} of {totalPages}
              </span>
              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium disabled:opacity-40 cursor-pointer"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </section>

        {/* Local AI Agents Full Installation Guide (all 14 real icons) */}
        <section id="local-agents" className="scroll-mt-20 border-t border-[var(--border)] py-14">
          <div className="max-w-2xl">
            <h2 className="font-editorial text-2xl font-medium tracking-tight sm:text-3xl">
              Local AI agent installation guide (IDE &amp; CLI)
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Install <strong>all {data.counts.totalSkills} skills</strong> and any of the{" "}
              <strong>{data.counts.mcpServers} MCP servers</strong> across 14 local AI coding agents with one command.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
              <p className="text-xs font-semibold">Windows (PowerShell)</p>
              <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5">
                <code className="break-all text-xs text-[var(--text-secondary)]">{INSTALL_PS1}</code>
                <CopyButton text={INSTALL_PS1} label="Copy" toastLabel="Copied PowerShell installer" onNotify={notify} />
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
              <p className="text-xs font-semibold">macOS &amp; Linux (Bash)</p>
              <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5">
                <code className="break-all text-xs text-[var(--text-secondary)]">{INSTALL_SH}</code>
                <CopyButton text={INSTALL_SH} label="Copy" toastLabel="Copied Bash installer" onNotify={notify} />
              </div>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)]">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-[var(--border)] bg-[var(--bg-surface)] text-[var(--text-secondary)]">
                  <tr>
                    <th className="px-4 py-3 font-medium">Agent / IDE / CLI</th>
                    <th className="px-4 py-3 font-medium">CLI Flag</th>
                    <th className="px-4 py-3 font-medium">Default Config File</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {ALL_AGENTS.map((a) => (
                    <tr key={a.flag} className="hover:bg-[var(--bg-surface)]/50">
                      <td className="px-4 py-2.5 font-medium">
                        <div className="flex items-center gap-2.5">
                          <AgentIcon src={a.icon} name={a.name} size={18} mono={a.mono} />
                          <span>{a.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-2.5"><code className="rounded bg-[var(--bg)] px-1.5 py-0.5 text-[11px]">{a.flag}</code></td>
                      <td className="px-4 py-2.5 font-mono text-[11px] text-[var(--text-secondary)]">{a.config}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Web Guides */}
        <section id="guides" className="scroll-mt-20 border-t border-[var(--border)] py-14">
          <h2 className="font-editorial text-2xl font-medium tracking-tight sm:text-3xl">Web chat setup guides</h2>
          <p className="mt-2 text-sm text-[var(--text-secondary)]">
            Web skills are fetched live from GitHub and zipped directly inside your browser.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent-text)]">
                <Download className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-sm font-semibold">1. Claude &amp; Gemini / Skills</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                Click <strong>Zip</strong> or <strong>Download All Skills</strong>, then upload under{" "}
                <strong>Plugins → Skills → Add</strong> in Claude Web or Gemini Web for literal <code>/</code> autocomplete.
              </p>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--web-bg)] text-[var(--web-text)]">
                <Globe className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-sm font-semibold">2. Remote MCP Hub</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                Paste the clean 3-tool hub URL, or use any isolated <code>/mcp/&lt;skill&gt;</code> URL.
              </p>
              <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
                <code className="break-all text-[11px] text-[var(--text-secondary)]">{data.hubUrl}</code>
                <CopyButton text={data.hubUrl} label="Copy" toastLabel="Copied hub /mcp URL" onNotify={notify} />
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5">
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--local-bg)] text-[var(--local-text)]">
                <BookOpen className="h-4 w-4" />
              </div>
              <h3 className="mt-4 text-sm font-semibold">3. ChatGPT Connector Icon</h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                Download our 256×256 PNG brand icon (4.9 KB) for ChatGPT&apos;s custom MCP server modal.
              </p>
              <a
                href="/logo.png"
                download="faber-mcp-icon.png"
                onClick={() => notify("success", "Downloading faber-mcp-icon.png")}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1.5 text-xs font-medium hover:bg-[var(--bg-hover)]"
              >
                <Download className="h-3.5 w-3.5" />
                Download PNG Icon
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="Faber MCP" width={18} height={18} className="rounded" />
            <span>Faber MCP · fabermcp.vercel.app</span>
          </div>
          <div className="flex items-center gap-5">
            <a href={data.skillsDirectoryUrl} target="_blank" rel="noreferrer" className="hover:text-[var(--text)]">/skills JSON</a>
            <a href="https://github.com/alter-syno/faber-mcp" target="_blank" rel="noreferrer" className="hover:text-[var(--text)]">GitHub</a>
          </div>
        </div>
      </footer>

      {/* Live Zip Progress Toast */}
      <AnimatePresence>
        {zipState && (
          <motion.div
            key="zip-progress-toast"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 w-80 max-w-[calc(100vw-2rem)] rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-2 text-xs font-medium">
              <div className="flex items-start gap-2">
                {zipState.phase === "done" ? (
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                ) : zipState.phase === "error" ? (
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                ) : (
                  <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-[var(--accent)]" />
                )}
                <span className="break-words">{zipState.label}</span>
              </div>
              {zipBusy && <span className="shrink-0 text-[10px] text-[var(--text-muted)]">{elapsedSec}s</span>}
            </div>
            {zipState.phase !== "error" && (
              <>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${
                      zipState.phase === "done" ? "bg-emerald-500" : "bg-[var(--accent)]"
                    }`}
                    style={{ width: `${Math.max(4, zipState.percent)}%` }}
                  />
                </div>
                {zipBusy && elapsedSec >= 3 && (
                  <p className="mt-1.5 text-[10px] text-[var(--text-muted)]">
                    Processing files from GitHub — keep this tab open
                  </p>
                )}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Operation Toast */}
      <AnimatePresence>
        {toast && !zipState && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs font-medium shadow-2xl"
          >
            {toast.kind === "success" ? (
              <Check className="h-3.5 w-3.5 text-emerald-500" />
            ) : toast.kind === "error" ? (
              <AlertCircle className="h-3.5 w-3.5 text-rose-500" />
            ) : (
              <Sparkles className="h-3.5 w-3.5 text-[var(--accent)]" />
            )}
            <span>{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Download All Skills Modal */}
      <AnimatePresence>
        {showDownloadModal && (
          <motion.div
            key="download-all-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setShowDownloadModal(false)}
          >
            <motion.div
              key="download-all-dialog"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="w-full max-w-lg rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-base font-semibold">Download All Skills</h2>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    Choose a web zip bundle, all local skills zip, or terminal installer.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowDownloadModal(false)}
                  aria-label="Close download dialog"
                  className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-3">
                <button
                  type="button"
                  onClick={() => handleDownloadBundle(webSkillNames, "faber-web-skills.zip")}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-left hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)] cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-semibold">Web Skills Bundle (.zip)</p>
                    <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                      {data.counts.webSkills} web-accessible skills for Claude Web &amp; Gemini Web
                    </p>
                  </div>
                  <Download className="h-4 w-4 shrink-0 text-[var(--web-text)]" />
                </button>

                <button
                  type="button"
                  onClick={() => handleDownloadBundle(allSkillNames, "faber-all-skills.zip")}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-left hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)] cursor-pointer"
                >
                  <div>
                    <p className="text-xs font-semibold">All Local Skills Bundle (.zip)</p>
                    <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                      All {data.counts.totalSkills} skills including local DB, Docker, ports &amp; .env guides
                    </p>
                  </div>
                  <Download className="h-4 w-4 shrink-0 text-[var(--text)]" />
                </button>

                <div className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] p-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-semibold">Terminal Install (IDE &amp; CLI)</p>
                    <span className="rounded-full bg-[var(--web-bg)] px-2 py-0.5 text-[10px] font-medium text-[var(--web-text)]">
                      Recommended for Local
                    </span>
                    <InfoTooltip
                      align="left"
                      label="Why terminal install is recommended"
                      text="Automatically installs all 44 skills and selected MCP servers, safely merges configs without overwriting other servers, and lets you update or uninstall with one command."
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-[var(--text-secondary)]">
                    Installs skills and MCP servers automatically for all 14 local agents.
                  </p>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2">
                      <code className="break-all text-[11px]">Windows: {INSTALL_PS1}</code>
                      <CopyButton text={INSTALL_PS1} label="Copy" toastLabel="Copied Windows installer" onNotify={notify} />
                    </div>
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2">
                      <code className="break-all text-[11px]">macOS/Linux: {INSTALL_SH}</code>
                      <CopyButton text={INSTALL_SH} label="Copy" toastLabel="Copied macOS/Linux installer" onNotify={notify} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skill Detail Modal */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            key="skill-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setSelectedSkill(null)}
          >
            <motion.div
              key="skill-modal-dialog"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="w-full max-w-lg rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img src={selectedSkill.icon} alt={`${selectedSkill.name} logo`} width={36} height={36} className="h-9 w-9 rounded-lg" />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-mono text-base font-semibold">/{selectedSkill.name}</h2>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                          selectedSkill.scope === "web" ? "bg-[var(--web-bg)] text-[var(--web-text)]" : "bg-[var(--local-bg)] text-[var(--local-text)]"
                        }`}
                      >
                        {selectedSkill.scope === "web" ? "Web + Local" : "Local IDE / CLI Only"}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">{selectedSkill.category}</p>
                  </div>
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
                  <button
                    type="button"
                    onClick={() => handleDownloadSkill(selectedSkill)}
                    disabled={zipBusy}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--text)] px-4 py-2 text-xs font-medium text-[var(--bg)] hover:opacity-90 disabled:opacity-50 cursor-pointer"
                  >
                    {zipBusy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
                    {zipBusy ? `Processing (${elapsedSec}s)` : "Zip & Download from GitHub"}
                  </button>
                  {selectedSkill.mcpUrl && (
                    <CopyButton text={selectedSkill.mcpUrl} label="Copy isolated /mcp" toastLabel={`Copied ${selectedSkill.name} URL`} onNotify={notify} variant="outline" />
                  )}
                </div>
              )}

              {selectedSkill.tools.length > 0 && (
                <div className="mt-5">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--text-muted)]">Scoped MCP tools</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedSkill.tools.map((t) => (
                      <code key={t} className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2 py-1 text-[11px] text-[var(--text-secondary)]">
                        {t}
                      </code>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-5 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
                {selectedSkill.scope === "local" ? (
                  <div className="space-y-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                    <div className="inline-flex items-center gap-1.5 font-medium text-[var(--text)]">
                      <Laptop className="h-3.5 w-3.5" />
                      <span>Local Agent (IDE &amp; CLI Only)</span>
                    </div>
                    <p>
                      Install locally for Antigravity, Claude Code, Cursor, Windsurf, Codex CLI, Gemini CLI, Devin, or OpenCode:
                    </p>
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2">
                      <code className="break-all text-[11px]">Windows: {INSTALL_PS1}</code>
                      <CopyButton text={INSTALL_PS1} label="Copy" toastLabel="Copied Windows installer" onNotify={notify} />
                    </div>
                    <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2">
                      <code className="break-all text-[11px]">macOS/Linux: {INSTALL_SH}</code>
                      <CopyButton text={INSTALL_SH} label="Copy" toastLabel="Copied macOS/Linux installer" onNotify={notify} />
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex flex-nowrap items-center gap-1 overflow-x-auto whitespace-nowrap scrollbar-none border-b border-[var(--border)] pb-3">
                      {([
                        ["claude", "Claude Web"],
                        ["chatgpt", "ChatGPT Web"],
                        ["gemini", "Gemini Web"],
                        ["local", "Local (IDE & CLI)"],
                      ] as [GuidePlatform, string][]).map(([key, label]) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setGuideTab(key)}
                          className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium cursor-pointer ${
                            guideTab === key ? "bg-[var(--bg-surface)] text-[var(--text)]" : "text-[var(--text-muted)] hover:text-[var(--text)]"
                          }`}
                        >
                          {key === "local" && <Laptop className="h-3 w-3" />}
                          {label}
                        </button>
                      ))}
                    </div>
                    <div className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {guideTab === "claude" && (
                        <p>
                          Click <strong>Zip &amp; Download</strong>, then upload under <strong>claude.ai/plugins → Skills → Add</strong> for literal{" "}
                          <code>/{selectedSkill.name}</code>. Or paste <code>{selectedSkill.mcpUrl}</code> under <strong>Connectors</strong>.
                        </p>
                      )}
                      {guideTab === "chatgpt" && (
                        <p>
                          Open <strong>chatgpt.com/plugins → Add custom MCP server</strong> and paste <code>{selectedSkill.mcpUrl}</code>.
                        </p>
                      )}
                      {guideTab === "gemini" && (
                        <p>
                          Open <strong>gemini.google.com/customize/connectors</strong>. Upload the zip under <strong>Skills</strong>, or paste{" "}
                          <code>{selectedSkill.mcpUrl}</code> under <strong>Connectors</strong>.
                        </p>
                      )}
                      {guideTab === "local" && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2">
                            <code className="break-all text-[11px]">Windows: {INSTALL_PS1}</code>
                            <CopyButton text={INSTALL_PS1} label="Copy" toastLabel="Copied Windows installer" onNotify={notify} />
                          </div>
                          <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2">
                            <code className="break-all text-[11px]">macOS/Linux: {INSTALL_SH}</code>
                            <CopyButton text={INSTALL_SH} label="Copy" toastLabel="Copied macOS/Linux installer" onNotify={notify} />
                          </div>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Server Detail Modal */}
      <AnimatePresence>
        {selectedServer && (
          <motion.div
            key="server-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            onClick={() => setSelectedServer(null)}
          >
            <motion.div
              key="server-modal-dialog"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="w-full max-w-md rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img src={selectedServer.icon} alt={`${selectedServer.name} logo`} width={36} height={36} className="h-9 w-9 rounded-lg" />
                  <div>
                    <h2 className="text-base font-semibold">{selectedServer.name}</h2>
                    <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                      v{selectedServer.version} · {selectedServer.category} · {selectedServer.scope === "web" ? "Web + Local" : "Local IDE / CLI Only"}
                    </p>
                  </div>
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
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
                    <code className="break-all text-xs">{selectedServer.mcpUrl}</code>
                    <CopyButton text={selectedServer.mcpUrl} label="Copy" toastLabel={`Copied ${selectedServer.name} URL`} onNotify={notify} />
                  </div>
                )}
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
                  <code className="break-all text-xs">Win: {INSTALL_PS1}</code>
                  <CopyButton text={INSTALL_PS1} label="Copy" toastLabel="Copied Windows installer" onNotify={notify} />
                </div>
                <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
                  <code className="break-all text-xs">Unix: {INSTALL_SH}</code>
                  <CopyButton text={INSTALL_SH} label="Copy" toastLabel="Copied macOS/Linux installer" onNotify={notify} />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
