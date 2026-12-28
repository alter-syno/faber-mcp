"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen, Briefcase, Code2, ExternalLink, GraduationCap, HeartPulse, Languages, Palette, Scale, Terminal, Accessibility, Video, Wallet } from "lucide-react";
import { ALL_AGENTS, INSTALL_PS1, INSTALL_SH, type CatalogData } from "@/Types/Catalog";
import { AgentIcon } from "@/Components/Common/AgentIcon";
import { CopyButton } from "@/Components/Common/CopyButton";

const WEB_AI_APPS = [
  { name: "Claude Web", hint: "Settings → Connectors → Add custom connector" },
  { name: "ChatGPT Web", hint: "Settings → Connectors → Add custom MCP server" },
  { name: "Gemini Web", hint: "Settings → Apps / Extensions → Add custom MCP" },
];

const AUTOMATION_CLIENTS = ["n8n", "Zapier", "LangChain", "CrewAI"];

export function ConnectClient({
  catalog,
  skillName,
}: {
  catalog: CatalogData;
  skillName?: string;
}) {
  const matchedSkill = skillName ? catalog.skills.find((s) => s.name === skillName) : undefined;
  const hubUrl = "https://fabermcp.vercel.app/mcp";
  const endpointUrl = matchedSkill ? `${hubUrl}/${matchedSkill.name}` : hubUrl;

  const suites = [
    {
      name: "Faber Student",
      count: catalog.skills.filter((s) => s.category === "Student").length,
      desc: "Capstone, thesis, SHS research, essays, explain, learn & summarizer",
      icon: GraduationCap,
      href: `${hubUrl}/faber-student`,
    },
    {
      name: "Faber Teacher",
      count: catalog.skills.filter((s) => s.category === "Teacher").length,
      desc: "Lesson plans, slides, grading, Set A/B activities, attendance & check",
      icon: BookOpen,
      href: `${hubUrl}/faber-teacher`,
    },
    {
      name: "Faber Work & Gov",
      count: catalog.skills.filter((s) => s.category === "Work").length,
      desc: "Memos, orders, endorsements, SOPs, meetings, reports, resumes & invoices",
      icon: Briefcase,
      href: `${hubUrl}/faber-work`,
    },
    {
      name: "Faber Finance",
      count: catalog.skills.filter((s) => s.category === "Finance").length,
      desc: "Budget, PH tax basics, expenses, pricing, savings, debt & cashflow",
      icon: Wallet,
      href: `${hubUrl}/faber-finance`,
    },
    {
      name: "Faber Creator",
      count: catalog.skills.filter((s) => s.category === "Creator").length,
      desc: "Scripts, captions, voice editing, hooks, blogs, newsletters & calendars",
      icon: Video,
      href: `${hubUrl}/faber-creator`,
    },
    {
      name: "Faber Legal Plain",
      count: catalog.skills.filter((s) => s.category === "Legal & Rights").length,
      desc: "Leases, privacy checks, NDAs, refunds, complaints & rights (not legal advice)",
      icon: Scale,
      href: `${hubUrl}/faber-legal-plain`,
    },
    {
      name: "Faber Health Info",
      count: catalog.skills.filter((s) => s.category === "Health Info").length,
      desc: "Lab terms, meal plans, workouts, sleep, labels & doctor prep (not medical advice)",
      icon: HeartPulse,
      href: `${hubUrl}/faber-health-info`,
    },
    {
      name: "Faber Accessibility",
      count: catalog.skills.filter((s) => s.category === "Accessibility").length,
      desc: "WCAG audits, contrast, keyboard nav, ARIA, alt text & accessible forms",
      icon: Accessibility,
      href: `${hubUrl}/faber-accessibility`,
    },
    {
      name: "Faber Translate",
      count: catalog.skills.filter((s) => s.category === "Language").length,
      desc: "English, Filipino, Taglish, Bisaya, Ilocano, localize & proofreading",
      icon: Languages,
      href: `${hubUrl}/faber-translate`,
    },
    {
      name: "Faber Studio",
      count: catalog.skills.filter((s) => s.category === "Studio").length,
      desc: "Anti-slop image prompts, CSS/SVG backgrounds, wallpapers, music/SFX, voice scripts, video shots, 3D scenes, WCAG palettes & brand kits",
      icon: Palette,
      href: `${hubUrl}/faber-studio`,
    },
    {
      name: "Dev, Web, QA & Design",
      count: catalog.skills.filter(
        (s) =>
          s.scope === "web" &&
          ![
            "Student", "Teacher", "Work", "Finance", "Creator",
            "Legal & Rights", "Health Info", "Accessibility", "Language", "Studio",
          ].includes(s.category),
      ).length,
      desc: "Full-stack builders, QA design/server/db, anti-slop, brevo, wind, motion & faber-literal",
      icon: Code2,
      href: hubUrl,
    },
  ];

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
          <div className="flex items-center gap-4">
            <Link
              href="/health"
              className="text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
            >
              Health
            </Link>
            <a
              href="https://github.com/alter-syno/faber-mcp"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text)]"
            >
              <span>alter-syno/faber-mcp</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <header className="mb-8">
          <div className="mb-4 flex items-center gap-3">
            <img
              src="/logo.svg"
              alt="Faber MCP"
              width={40}
              height={40}
              className="h-10 w-10 rounded-xl border border-[var(--border)]"
            />
            <div>
              <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
                {matchedSkill ? `/${matchedSkill.name}` : "This is an MCP endpoint"}
              </h1>
              <p className="text-xs text-[var(--text-secondary)]">
                Faber MCP · Created by alter-syno · MIT License · {catalog.counts.mcpServers} MCP servers · {catalog.counts.totalSkills} skills
              </p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
            {matchedSkill
              ? matchedSkill.description
              : "Paste this URL into an MCP-compatible AI agent to load all bundled web skills (Faber Student, Faber Teacher, Faber Work & Gov, and Dev/Web/QA/Design). Opening it directly in a browser does not connect the tools."}
          </p>
        </header>

        <section className="mb-8 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-4">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-[var(--text-secondary)]">
              {matchedSkill ? "Isolated Skill MCP URL" : "All-in-One Hub MCP URL"}
            </span>
            {matchedSkill && (
              <Link
                href="/connect"
                className="text-xs font-medium text-[var(--text-secondary)] underline underline-offset-4 hover:text-[var(--text)]"
              >
                Use bundled hub instead
              </Link>
            )}
          </div>
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
            <code className="flex-1 overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 font-mono text-xs text-[var(--text)] sm:text-[13px]">
              {endpointUrl}
            </code>
            <CopyButton
              text={endpointUrl}
              label="Copy URL"
              copiedLabel="Copied"
              variant="primary"
              className="h-9 px-4"
            />
          </div>
          <p className="mt-2.5 text-[11px] text-[var(--text-secondary)]">
            Privacy: Anonymous aggregate skill/tool call counts only — never prompts, outputs, usernames, or IP addresses.{" "}
            <Link href="/health" className="underline underline-offset-2 hover:text-[var(--text)]">
              View live API health
            </Link>
          </p>
        </section>

        <section className="mb-8 border-t border-[var(--border)] pt-7">
          <h2 className="mb-4 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
            What&apos;s Bundled Inside
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {suites.map((suite) => {
              const Icon = suite.icon;
              return (
                <div
                  key={suite.name}
                  className="flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4"
                >
                  <div>
                    <div className="mb-1.5 flex items-center gap-2">
                      <Icon className="h-4 w-4 text-[var(--text-secondary)]" />
                      <span className="text-sm font-semibold">{suite.name}</span>
                      <span className="ml-auto font-mono text-[11px] text-[var(--text-secondary)]">
                        {suite.count}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                      {suite.desc}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[var(--border)] pt-2.5">
                    <span className="truncate font-mono text-[11px] text-[var(--text-secondary)]">
                      {suite.href.replace("https://", "")}
                    </span>
                    <CopyButton text={suite.href} label="Copy" copiedLabel="Copied" />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-[var(--text-secondary)]">
            Need the {catalog.counts.localSkills} local-PC-only skills (SQL, NoSQL, API, env, seed, migrate, ports, docker, logs, mail, run-dev, secret-injector)? Use the one-line installer below.
          </p>
        </section>

        <section className="mb-8 border-t border-[var(--border)] pt-7">
          <h2 className="mb-3 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
            Faber Browser Extension (Chrome, Brave, Edge, Vivaldi, Opera, Firefox)
          </h2>
          <p className="mb-3 text-xs leading-relaxed text-[var(--text-secondary)]">
            Install or update the custom Manifest V3 extension automatically when selecting{" "}
            <code className="font-mono text-[var(--text)]">faber-browser</code> in the local installer — it copies the latest extension to{" "}
            <code className="font-mono text-[var(--text)]">~/.faber-mcp/extensions/faber-browser</code>, detects your installed browsers, and opens the extensions page for 1-click load or reload.
          </p>
          <div className="space-y-2 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-4 text-xs text-[var(--text-secondary)]">
            <div>
              <span className="font-semibold text-[var(--text)]">1. Chromium browsers (Chrome / Brave / Edge / Vivaldi / Opera / Arc):</span>{" "}
              Open <code className="font-mono text-[var(--text)]">chrome://extensions</code> → enable{" "}
              <strong className="text-[var(--text)]">Developer mode</strong> → click{" "}
              <strong className="text-[var(--text)]">Load unpacked</strong> and choose{" "}
              <code className="font-mono text-[var(--text)]">~/.faber-mcp/extensions/faber-browser</code>.
            </div>
            <div>
              <span className="font-semibold text-[var(--text)]">2. Firefox:</span>{" "}
              Open <code className="font-mono text-[var(--text)]">about:debugging#/runtime/this-firefox</code> →{" "}
              <strong className="text-[var(--text)]">Load Temporary Add-on</strong> → pick{" "}
              <code className="font-mono text-[var(--text)]">manifest.json</code> inside that folder.
            </div>
            <div>
              <span className="font-semibold text-[var(--text)]">3. Updating:</span>{" "}
              Re-run <code className="font-mono text-[var(--text)]">install.ps1</code> or{" "}
              <code className="font-mono text-[var(--text)]">install.sh</code> and choose{" "}
              <strong className="text-[var(--text)]">Update</strong> for <code className="font-mono text-[var(--text)]">faber-browser</code>, then click{" "}
              <strong className="text-[var(--text)]">Reload</strong> in your browser&apos;s extensions page.
            </div>
            <div>
              <span className="font-semibold text-[var(--text)]">4. Connect Web AI Chats:</span>{" "}
              Switch the popup to <strong className="text-[var(--text)]">Web Relay</strong> (default:{" "}
              <code className="font-mono text-[var(--text)]">https://fabermcp.vercel.app/api/browser</code>), click{" "}
              <strong className="text-[var(--text)]">Connect</strong>, and paste your Pairing Token into chat when asked.
            </div>
          </div>
        </section>

        <section className="mb-8 border-t border-[var(--border)] pt-7">
          <h2 className="mb-4 text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
            Supported AI Agents
          </h2>

          <p className="mb-2.5 text-xs font-medium text-[var(--text)]">Web AI Apps</p>
          <div className="mb-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {WEB_AI_APPS.map((app) => (
              <div
                key={app.name}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-2.5"
              >
                <div className="text-xs font-semibold">{app.name}</div>
                <div className="mt-0.5 text-[11px] text-[var(--text-secondary)]">{app.hint}</div>
              </div>
            ))}
          </div>

          <p className="mb-2.5 text-xs font-medium text-[var(--text)]">Local IDEs &amp; CLIs (14)</p>
          <div className="mb-5 flex flex-wrap gap-2">
            {ALL_AGENTS.map((agent) => (
              <span
                key={agent.flag}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium"
              >
                <AgentIcon src={agent.icon} name={agent.name} size={14} mono={agent.mono} />
                <span>{agent.name}</span>
              </span>
            ))}
          </div>

          <p className="mb-2.5 text-xs font-medium text-[var(--text)]">Automation &amp; SDKs</p>
          <div className="flex flex-wrap gap-2">
            {AUTOMATION_CLIENTS.map((name) => (
              <span
                key={name}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)]"
              >
                {name}
              </span>
            ))}
          </div>
        </section>

        <section className="border-t border-[var(--border)] pt-7">
          <div className="mb-3 flex items-center gap-2">
            <Terminal className="h-4 w-4 text-[var(--text-secondary)]" />
            <h2 className="text-xs font-semibold tracking-wider text-[var(--text-secondary)] uppercase">
              Local Installer (All {catalog.counts.totalSkills} Skills + Local MCPs)
            </h2>
          </div>
          <div className="space-y-2.5">
            <div className="flex flex-col gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-3 sm:flex-row sm:items-center">
              <span className="w-20 shrink-0 text-xs font-medium text-[var(--text-secondary)]">
                Windows
              </span>
              <code className="flex-1 overflow-x-auto font-mono text-xs">{INSTALL_PS1}</code>
              <CopyButton text={INSTALL_PS1} label="Copy" copiedLabel="Copied" />
            </div>
            <div className="flex flex-col gap-2 rounded-lg border border-[var(--border)] bg-[var(--bg-elevated)] p-3 sm:flex-row sm:items-center">
              <span className="w-20 shrink-0 text-xs font-medium text-[var(--text-secondary)]">
                macOS/Linux
              </span>
              <code className="flex-1 overflow-x-auto font-mono text-xs">{INSTALL_SH}</code>
              <CopyButton text={INSTALL_SH} label="Copy" copiedLabel="Copied" />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
