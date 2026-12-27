import type { SkillMeta } from "./skills.js";

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface PageOptions {
  endpointUrl: string;
  skill?: SkillMeta;
  totalSkills: number;
}

const WEB_AGENTS = ["Claude Web", "ChatGPT Web", "Gemini Web"];
const LOCAL_AGENTS = [
  "Antigravity", "Claude Code", "Claude Desktop", "Cursor", "Windsurf",
  "Codex CLI", "Gemini CLI", "GitHub Copilot", "Cline", "Roo Code",
  "Devin", "OpenCode", "Continue", "Zed",
];
const AUTOMATION_CLIENTS = ["n8n", "Zapier", "LangChain", "CrewAI"];

export function renderMcpBrowserPage({ endpointUrl, skill, totalSkills }: PageOptions): string {
  const safeUrl = escapeHtml(endpointUrl);
  const title = skill ? `Faber MCP — ${escapeHtml(skill.name)}` : "Faber MCP Endpoint";
  const heading = skill ? `/${escapeHtml(skill.name)}` : "This is an MCP endpoint";
  const subtitle = skill
    ? escapeHtml(skill.description)
    : `Paste this URL into an MCP-compatible AI agent to load all ${totalSkills} web skills (Faber Student, Faber Teacher, Faber Work & Gov, and Dev/Web/QA/Design) — it is not meant to be opened directly in a web browser.`;

  const pills = (items: string[]) =>
    items.map((item) => `<span class="pill">${escapeHtml(item)}</span>`).join("");

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${title}</title>
  <style>
    :root { color-scheme: dark; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif;
      background: #0c0c0e;
      color: #f4f4f5;
      line-height: 1.55;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px 16px;
    }
    .card {
      width: 100%;
      max-width: 720px;
      background: #141417;
      border: 1px solid #27272a;
      border-radius: 14px;
      padding: 28px;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 18px;
    }
    .brand img {
      width: 36px;
      height: 36px;
      border-radius: 8px;
    }
    .brand-text {
      display: flex;
      flex-direction: column;
    }
    .brand-name { font-size: 15px; font-weight: 600; color: #f4f4f5; }
    .brand-meta { font-size: 12px; color: #a1a1aa; }
    .brand-meta a { color: #d4d4d8; text-decoration: none; }
    .brand-meta a:hover { text-decoration: underline; }
    h1 { font-size: 24px; font-weight: 600; letter-spacing: -0.02em; margin-bottom: 8px; }
    .subtitle { font-size: 14px; color: #a1a1aa; margin-bottom: 20px; }
    .copy-box {
      display: flex;
      align-items: center;
      gap: 10px;
      background: #0c0c0e;
      border: 1px solid #27272a;
      border-radius: 10px;
      padding: 10px 12px;
      margin-bottom: 22px;
    }
    .copy-box code {
      flex: 1;
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 13px;
      color: #e4e4e7;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    button.copy-btn {
      background: #f4f4f5;
      color: #0c0c0e;
      border: 0;
      border-radius: 7px;
      padding: 7px 14px;
      font-size: 13px;
      font-weight: 600;
      cursor: pointer;
      white-space: nowrap;
      transition: opacity 0.15s ease;
    }
    button.copy-btn:hover { opacity: 0.88; }
    .section {
      border-top: 1px solid #232327;
      padding-top: 18px;
      margin-top: 18px;
    }
    .section h2 {
      font-size: 12px;
      text-transform: uppercase;
      letter-spacing: 0.06em;
      color: #a1a1aa;
      margin-bottom: 10px;
    }
    .suites {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 10px;
    }
    .suite {
      background: #1a1a1e;
      border: 1px solid #27272a;
      border-radius: 8px;
      padding: 10px 12px;
    }
    .suite strong { display: block; font-size: 13px; color: #f4f4f5; }
    .suite span { font-size: 12px; color: #a1a1aa; }
    .group-label {
      font-size: 12px;
      color: #d4d4d8;
      margin: 10px 0 6px;
      font-weight: 500;
    }
    .pills {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .pill {
      font-size: 12px;
      color: #d4d4d8;
      background: #1a1a1e;
      border: 1px solid #27272a;
      border-radius: 6px;
      padding: 4px 9px;
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 22px;
    }
    .btn {
      display: inline-block;
      font-size: 13px;
      font-weight: 500;
      text-decoration: none;
      padding: 9px 15px;
      border-radius: 8px;
      border: 1px solid #27272a;
      color: #f4f4f5;
      background: #1a1a1e;
    }
    .btn:hover { background: #232328; }
    .btn.primary { background: #f4f4f5; color: #0c0c0e; border-color: #f4f4f5; }
    .btn.primary:hover { opacity: 0.9; }
    .note {
      margin-top: 16px;
      font-size: 12px;
      color: #71717a;
    }
    @media (max-width: 480px) {
      .card { padding: 20px; }
      h1 { font-size: 20px; }
      .copy-box { flex-direction: column; align-items: stretch; }
      button.copy-btn { width: 100%; }
    }
  </style>
</head>
<body>
  <main class="card">
    <div class="brand">
      <img src="https://raw.githubusercontent.com/alter-syno/faber-mcp/main/icons/logo.svg" alt="Faber MCP" />
      <div class="brand-text">
        <span class="brand-name">Faber MCP</span>
        <span class="brand-meta">Created by <a href="https://github.com/alter-syno" target="_blank" rel="noreferrer">alter-syno</a> · MIT License</span>
      </div>
    </div>

    <h1>${heading}</h1>
    <p class="subtitle">${subtitle}</p>

    <div class="copy-box">
      <code id="endpoint-url">${safeUrl}</code>
      <button class="copy-btn" type="button" onclick="copyEndpoint()">Copy URL</button>
    </div>

    ${skill ? `<p class="subtitle" style="margin-top:-10px;">Want every suite and skill in one connection? Use <code>https://fabermcp.vercel.app/mcp</code>.</p>` : ""}

    <section class="section">
      <h2>What's bundled (32 MCP servers · 72 skills)</h2>
      <div class="suites">
        <div class="suite"><strong>Faber Student</strong><span>9 skills · Research, essays, learn</span></div>
        <div class="suite"><strong>Faber Teacher</strong><span>6 skills · Plans, grades, check</span></div>
        <div class="suite"><strong>Faber Work &amp; Gov</strong><span>13 skills · Memos, SOPs, invoices</span></div>
        <div class="suite"><strong>Dev, Web, QA &amp; Design</strong><span>32 web skills · Full-stack &amp; QA</span></div>
      </div>
      <p class="note">12 local-PC skills (SQL, NoSQL, API, env, seed, migrate, ports, docker, logs, mail, run-dev, secret-injector) require the local installer.</p>
    </section>

    <section class="section">
      <h2>Add this URL to a supported AI agent</h2>
      <div class="group-label">Web AI Apps</div>
      <div class="pills">${pills(WEB_AGENTS)}</div>
      <div class="group-label">Local IDEs &amp; CLIs</div>
      <div class="pills">${pills(LOCAL_AGENTS)}</div>
      <div class="group-label">Automation &amp; SDKs</div>
      <div class="pills">${pills(AUTOMATION_CLIENTS)}</div>
    </section>

    <div class="actions">
      <a class="btn primary" href="https://fabermcp.vercel.app">Browse Web Library</a>
      <a class="btn" href="https://github.com/alter-syno/faber-mcp" target="_blank" rel="noreferrer">View GitHub Repo</a>
    </div>
  </main>

  <script>
    function copyEndpoint() {
      var text = document.getElementById('endpoint-url').textContent;
      var btn = document.querySelector('.copy-btn');
      navigator.clipboard.writeText(text).then(function () {
        btn.textContent = 'Copied!';
        setTimeout(function () { btn.textContent = 'Copy URL'; }, 1800);
      });
    }
  </script>
</body>
</html>`;
}
