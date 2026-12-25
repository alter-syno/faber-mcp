"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowLeft, ExternalLink, Loader2, Moon, Sun } from "lucide-react";

const RAW_BASE = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/";
const README_RAW_URL = `${RAW_BASE}README.md`;

function resolveGitHubUrl(src: string): string {
  if (/^(https?:|data:|#)/i.test(src)) return src;
  return `${RAW_BASE}${src.replace(/^\.\//, "").replace(/^\/+/, "")}`;
}

function normalizeReadme(md: string): string {
  return md
    .replace(/<img([^>]*?)src="([^"]+)"([^>]*?)\/?>/gi, (_m, _pre, src, rest) => {
      const altMatch = rest.match(/alt="([^"]*)"/i);
      const alt = altMatch ? altMatch[1] : "";
      return `![${alt}](${resolveGitHubUrl(src)})`;
    })
    .replace(/<p\s+align="center">([\s\S]*?)<\/p>/gi, "$1")
    .replace(/<h1\s+align="center">([\s\S]*?)<\/h1>/gi, "# $1")
    .replace(/&nbsp;/g, " ")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/?(?:strong|em|a|code)[^>]*>/gi, (tag) => tag)
    .replace(/<a\s+href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi, "[$2]($1)")
    .replace(/<strong>([\s\S]*?)<\/strong>/gi, "**$1**")
    .replace(/<em>([\s\S]*?)<\/em>/gi, "*$1*")
    .replace(/<code>([\s\S]*?)<\/code>/gi, "`$1`")
    .trim();
}

export default function AboutPage() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [markdown, setMarkdown] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem("faber-theme");
    if (saved === "light" || saved === "dark") {
      setTheme(saved);
      document.documentElement.setAttribute("data-theme", saved);
    }
    fetch(README_RAW_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`GitHub returned ${res.status}`);
        return res.text();
      })
      .then((text) => setMarkdown(normalizeReadme(text)))
      .catch((err) => setError(err instanceof Error ? err.message : "Failed to load README.md"));
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.classList.add("theme-switching");
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    window.localStorage.setItem("faber-theme", next);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.documentElement.classList.remove("theme-switching");
      });
    });
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text)]">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Library</span>
          </Link>

          <div className="flex items-center gap-2">
            <a
              href="https://github.com/alter-syno/faber-mcp/blob/main/README.md"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 rounded-lg border border-[var(--border)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)]"
            >
              GitHub README
              <ExternalLink className="h-3 w-3" />
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text)] cursor-pointer"
            >
              {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="mb-8 flex items-center gap-3">
          <img src="/logo.svg" alt="Faber MCP" width={36} height={36} className="h-9 w-9 rounded-lg" />
          <div>
            <h1 className="font-editorial text-2xl font-medium sm:text-3xl">About Faber MCP</h1>
            <p className="text-xs text-[var(--text-muted)]">Loaded live from GitHub README.md</p>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-xs text-rose-400">
            Could not load README.md from GitHub: {error}
          </div>
        )}

        {!markdown && !error && (
          <div className="flex items-center gap-2 py-12 text-xs text-[var(--text-muted)]">
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Loading latest README.md from GitHub</span>
          </div>
        )}

        {markdown && (
          <article className="rounded-2xl border border-[var(--border)] bg-[var(--bg-elevated)] p-5 sm:p-8 text-sm leading-relaxed text-[var(--text-secondary)] [&_h1]:font-editorial [&_h1]:text-2xl [&_h1]:font-medium [&_h1]:text-[var(--text)] [&_h1]:mb-4 [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-[var(--text)] [&_h3]:mt-5 [&_h3]:mb-2 [&_h3]:text-sm [&_h3]:font-semibold [&_h3]:text-[var(--text)] [&_p]:mb-3 [&_a]:text-[var(--accent-text)] [&_a]:underline [&_img]:inline-block [&_img]:max-h-12 [&_img]:w-auto [&_img]:rounded-md [&_img]:align-middle [&_code]:rounded [&_code]:bg-[var(--bg)] [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:text-xs [&_code]:text-[var(--text)] [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-[var(--border)] [&_pre]:bg-[var(--bg)] [&_pre]:p-4 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_table]:my-4 [&_table]:block [&_table]:w-full [&_table]:overflow-x-auto [&_table]:text-xs [&_th]:border-b [&_th]:border-[var(--border)] [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:text-[var(--text)] [&_td]:border-b [&_td]:border-[var(--border)] [&_td]:px-3 [&_td]:py-2 [&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:my-1 [&_hr]:my-6 [&_hr]:border-[var(--border)] [&_blockquote]:my-3 [&_blockquote]:border-l-2 [&_blockquote]:border-[var(--border-strong)] [&_blockquote]:pl-4 [&_blockquote]:text-[var(--text-muted)]">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                img: ({ src, alt }) => (
                  <img
                    src={resolveGitHubUrl(typeof src === "string" ? src : "")}
                    alt={alt || ""}
                    className="inline-block h-7 w-7 rounded-md object-contain align-middle"
                  />
                ),
                a: ({ href, children }) => (
                  <a
                    href={href ? resolveGitHubUrl(href) : "#"}
                    target={href?.startsWith("#") ? undefined : "_blank"}
                    rel={href?.startsWith("#") ? undefined : "noreferrer"}
                  >
                    {children}
                  </a>
                ),
              }}
            >
              {markdown}
            </ReactMarkdown>
          </article>
        )}
      </main>
    </div>
  );
}
