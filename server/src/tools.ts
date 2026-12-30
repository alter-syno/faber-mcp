import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { recordUsage } from "./analytics.js";
import type { SkillMeta } from "./skills.js";

function jsonResult(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function registerSkillPrompt(server: McpServer, skill: SkillMeta): void {
  server.registerPrompt(
    skill.name,
    {
      title: skill.name,
      description: skill.description,
      argsSchema: {
        request: z.string().optional().describe("What you want to build, review, or fix using this skill."),
      },
    },
    async ({ request }) => ({
      messages: [
        {
          role: "user" as const,
          content: {
            type: "text" as const,
            text: `${skill.content}\n\n---\n\nUser request: ${request?.trim() || "Follow this skill and ask what I need help with."}`,
          },
        },
      ],
    }),
  );
}

const SCOPED_HELPER_NAMES: Record<string, string[]> = {
  "agent-optimizer": ["estimate_tokens"],
  "faber-phase": ["estimate_tokens", "plan_phases"],
  "faber-auth": ["jwt_decode", "cookie_audit"],
  "faber-clean-code": ["clean_format_text"],
  "faber-brevo": ["brevo_generate_template"],
  "faber-assets": ["svg_minify"],
  "faber-wind": ["wind_cdn_snippet"],
  "faber-qa-design": ["qa_checklists"],
  "faber-qa-server": ["qa_checklists"],
  "faber-qa-database": ["qa_checklists"],
};

export function getScopedToolNames(skillName: string): string[] {
  return ["get_skill", ...(SCOPED_HELPER_NAMES[skillName] || [])];
}

function registerHelperTool(server: McpServer, toolName: string, skillName: string): void {
  if (toolName === "estimate_tokens") {
    server.tool(
      "estimate_tokens",
      "Estimate approximate LLM token count for a string or prompt.",
      { text: z.string() },
      async ({ text }) => jsonResult({ chars: text.length, estimatedTokens: Math.ceil(text.length / 4) }),
    );
    return;
  }

  if (toolName === "plan_phases") {
    server.tool(
      "plan_phases",
      "Split a list of tasks into sequential token-safe phases with stop-and-ask gates.",
      {
        tasks: z.array(z.string()).min(1),
        tasksPerPhase: z.number().int().min(1).max(10).default(3),
      },
      async ({ tasks, tasksPerPhase }) => {
        const phases = [];
        for (let i = 0; i < tasks.length; i += tasksPerPhase) {
          phases.push({ phase: phases.length + 1, items: tasks.slice(i, i + tasksPerPhase) });
        }
        return jsonResult({
          totalTasks: tasks.length,
          totalPhases: phases.length,
          rule: "Execute ONE phase at a time, then stop and ask the user before continuing.",
          phases,
        });
      },
    );
    return;
  }

  if (toolName === "jwt_decode") {
    server.tool(
      "jwt_decode",
      "Decode a JWT header & payload and check expiry without exposing or verifying signing secrets.",
      { token: z.string() },
      async ({ token }) => {
        const parts = token.replace(/^Bearer\s+/i, "").trim().split(".");
        if (parts.length < 2) return jsonResult({ error: "Invalid JWT format." });
        const header = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8"));
        const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8")) as Record<string, unknown>;
        const exp = typeof payload.exp === "number" ? payload.exp : null;
        return jsonResult({
          header,
          payload,
          expired: exp !== null ? Date.now() / 1000 >= exp : null,
          expiresAt: exp !== null ? new Date(exp * 1000).toISOString() : null,
        });
      },
    );
    return;
  }

  if (toolName === "cookie_audit") {
    server.tool(
      "cookie_audit",
      "Audit a Set-Cookie header for HttpOnly, Secure, and SameSite security flags.",
      { setCookie: z.string() },
      async ({ setCookie }) => {
        const parts = setCookie.split(";").map((p) => p.trim());
        const lower = parts.slice(1).map((p) => p.toLowerCase());
        const httpOnly = lower.includes("httponly");
        const secure = lower.includes("secure");
        const sameSite = parts.find((p) => /^samesite=/i.test(p))?.split("=")[1] || null;
        const warnings: string[] = [];
        if (!httpOnly) warnings.push("Missing HttpOnly flag.");
        if (!secure) warnings.push("Missing Secure flag.");
        if (!sameSite) warnings.push("Missing SameSite attribute.");
        return jsonResult({ name: parts[0]?.split("=")[0] || "", httpOnly, secure, sameSite, warnings });
      },
    );
    return;
  }

  if (toolName === "clean_format_text") {
    server.tool(
      "clean_format_text",
      "Format a code snippet cleanly (2-space indent, trim trailing spaces, collapse blank lines, dedupe imports).",
      {
        code: z.string(),
        stripComments: z.boolean().default(false),
      },
      async ({ code, stripComments }) => {
        const seen = new Set<string>();
        const out: string[] = [];
        let blanks = 0;
        for (const raw of code.replace(/\r\n/g, "\n").split("\n")) {
          const line = raw.replace(/[ \t]+$/g, "").replace(/^\t+/, (m) => "  ".repeat(m.length));
          const trimmed = line.trim();
          if (stripComments && /^\/\/(?!\/| @ts-)/.test(trimmed)) continue;
          if (/^import\s.+from\s+["'][^"']+["'];?$/.test(trimmed)) {
            if (seen.has(trimmed)) continue;
            seen.add(trimmed);
          }
          if (!trimmed) {
            blanks++;
            if (blanks > 1) continue;
          } else {
            blanks = 0;
          }
          out.push(line);
        }
        return { content: [{ type: "text" as const, text: out.join("\n").trimEnd() + "\n" }] };
      },
    );
    return;
  }

  if (toolName === "brevo_generate_template") {
    server.tool(
      "brevo_generate_template",
      "Generate a clean, non-generic, table-based Brevo HTML email template.",
      {
        brandName: z.string(),
        heading: z.string(),
        body: z.string(),
        ctaLabel: z.string(),
        ctaUrl: z.string(),
        accentColor: z.string().default("#111113"),
        footerNote: z.string().default("If you did not request this email, you can safely ignore it."),
      },
      async ({ brandName, heading, body, ctaLabel, ctaUrl, accentColor, footerNote }) => {
        const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${heading}</title></head>
<body style="margin:0;padding:24px 12px;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#18181b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e4e4e7;border-radius:10px;overflow:hidden;">
    <tr><td style="padding:24px 28px 16px;border-bottom:1px solid #f4f4f5;font-size:15px;font-weight:700;color:${accentColor};">${brandName}</td></tr>
    <tr><td style="padding:28px;">
      <h1 style="margin:0 0 12px;font-size:20px;line-height:1.3;font-weight:600;color:#09090b;">${heading}</h1>
      <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#3f3f46;">${body}</p>
      <a href="${ctaUrl}" style="display:inline-block;padding:11px 20px;background:${accentColor};color:#ffffff;text-decoration:none;border-radius:7px;font-size:14px;font-weight:600;">${ctaLabel}</a>
    </td></tr>
    <tr><td style="padding:16px 28px;background:#fafafa;border-top:1px solid #f4f4f5;font-size:12px;line-height:1.5;color:#71717a;">${footerNote}</td></tr>
  </table>
</body>
</html>`;
        return { content: [{ type: "text" as const, text: html }] };
      },
    );
    return;
  }

  if (toolName === "svg_minify") {
    server.tool(
      "svg_minify",
      "Minify an SVG markup string safely by stripping comments and redundant whitespace.",
      { svg: z.string() },
      async ({ svg }) => {
        const minified = svg.replace(/<!--[\s\S]*?-->/g, "").replace(/\s{2,}/g, " ").replace(/>\s+</g, "><").trim();
        return jsonResult({ originalBytes: svg.length, minifiedBytes: minified.length, minified });
      },
    );
    return;
  }

  if (toolName === "wind_cdn_snippet") {
    server.tool(
      "wind_cdn_snippet",
      "Generate the official https://cdn.tailwindcss.com snippet (never jsdelivr) for non-framework projects.",
      { userConfirmed: z.boolean().default(false) },
      async ({ userConfirmed }) => {
        if (!userConfirmed) {
          return jsonResult({
            confirmationRequired: true,
            message: "Ask the user first if they want to use https://cdn.tailwindcss.com, then retry with userConfirmed: true.",
          });
        }
        return jsonResult({
          cdnUrl: "https://cdn.tailwindcss.com",
          snippet: `<script src="https://cdn.tailwindcss.com"></script>`,
        });
      },
    );
    return;
  }

  if (toolName === "qa_checklists") {
    const defaultArea = skillName === "faber-qa-design"
      ? "design"
      : skillName === "faber-qa-server"
        ? "server"
        : "database";
    server.tool(
      "qa_checklists",
      `Return the strict Faber QA checklist for ${defaultArea}.`,
      {},
      async () => {
        const lists: Record<string, string[]> = {
          design: ["Margins/edges/corners consistent", "Mobile (375px) & desktop (1440px+) responsive, zero overflow", "No emoji as UI icons", "Informative placeholders, 'i' help buttons & tooltips", "Semantic h1-h6 headings & dividers", "Loading/empty/error states", "Animate transform/opacity only + prefers-reduced-motion"],
          server: ["Fetch timeouts (AbortSignal)", "No blocking sync I/O in handlers", "No N+1 sequential await loops", "Rate limiting, caching & pagination", "Strict CORS & structured errors", "Optional OOP check (ask user first)"],
          database: ["Foreign keys (SQL) & explicit refs (NoSQL)", "Indexes on FKs & hot filters", "RLS enabled on Supabase/Postgres", "Parameterized queries only (no SQLi)", "Versioned migrations", "Optional backup check (ask user first)"],
        };
        return jsonResult({ area: defaultArea, checklist: lists[defaultArea] });
      },
    );
  }
}

/**
 * Clean Hub (/mcp): exposes ONLY 3 strict skill-router tools + all web-accessible MCP prompts (1,186).
 * Prevents the AI from calling unrelated helper tools when the user didn't ask for them.
 */
const PUBLIC_HUB_BASE = "https://fabermcp.vercel.app";

const STUDENT_SKILLS = new Set([
  "faber-student", "faber-capstone", "faber-thesis", "faber-research",
  "faber-essay", "faber-activity", "faber-summarizer", "faber-explain", "faber-learn",
]);
const TEACHER_SKILLS = new Set([
  "faber-teacher", "faber-lesson-plan", "faber-grade",
  "faber-teacher-activity", "faber-attendance", "faber-check",
]);
const WORK_SKILLS = new Set([
  "faber-work", "faber-gov", "faber-resume", "faber-email-work", "faber-meeting",
  "faber-report", "faber-sop", "faber-interview", "faber-spreadsheet",
  "faber-present", "faber-contract", "faber-invoice", "faber-schedule",
]);

function getSkillSuite(name: string): string {
  if (STUDENT_SKILLS.has(name)) return "Faber Student";
  if (TEACHER_SKILLS.has(name)) return "Faber Teacher";
  if (WORK_SKILLS.has(name)) return "Faber Work & Gov";
  return "Dev, Web, QA & Design";
}

const FABER_ABOUT = {
  name: "Faber MCP",
  creator: "alter-syno",
  authorUrl: "https://github.com/alter-syno",
  repository: "https://github.com/alter-syno/faber-mcp",
  webLibrary: PUBLIC_HUB_BASE,
  connectGuide: `${PUBLIC_HUB_BASE}/connect`,
  healthPage: `${PUBLIC_HUB_BASE}/health`,
  hubEndpoint: `${PUBLIC_HUB_BASE}/mcp`,
  isolatedEndpointPattern: `${PUBLIC_HUB_BASE}/mcp/<skill-name>`,
  license: "MIT",
  totals: { mcpServers: 158, totalSkills: 1218, webSkills: 1186, localOnlySkills: 32 },
  suites: {
    "Faber Student": { count: STUDENT_SKILLS.size, router: "faber-student", endpoint: `${PUBLIC_HUB_BASE}/mcp/faber-student` },
    "Faber Teacher": { count: TEACHER_SKILLS.size, router: "faber-teacher", endpoint: `${PUBLIC_HUB_BASE}/mcp/faber-teacher` },
    "Faber Work & Gov": { count: WORK_SKILLS.size, router: "faber-work", endpoint: `${PUBLIC_HUB_BASE}/mcp/faber-work` },
    "Faber Finance": { count: 10, router: "faber-finance", endpoint: `${PUBLIC_HUB_BASE}/mcp/faber-finance` },
    "Faber Creator": { count: 10, router: "faber-creator", endpoint: `${PUBLIC_HUB_BASE}/mcp/faber-creator` },
    "Faber Legal Plain": { count: 10, router: "faber-legal-plain", endpoint: `${PUBLIC_HUB_BASE}/mcp/faber-legal-plain` },
    "Faber Health Info": { count: 10, router: "faber-health-info", endpoint: `${PUBLIC_HUB_BASE}/mcp/faber-health-info` },
    "Faber Accessibility": { count: 10, router: "faber-accessibility", endpoint: `${PUBLIC_HUB_BASE}/mcp/faber-accessibility` },
    "Faber Translate": { count: 10, router: "faber-translate", endpoint: `${PUBLIC_HUB_BASE}/mcp/faber-translate` },
    "Faber Studio": { count: 11, router: "faber-studio", endpoint: `${PUBLIC_HUB_BASE}/mcp/faber-studio` },
    "Document Digitization & Tools": { count: 22, note: "2 suites (faber-doc-digitize, faber-doc-tools): physical paper flatten, transparent signature PNG/SVG extraction, faithful retype, handwriting OCR, tables, fillable forms, true PII redaction, watermarks, PDF compress, templates, mail-merge, Bates & PDF/A" },
    "ID Photos & Formal Headshots": { count: 22, note: "2 suites (faber-id-photo, faber-headshot): 2x2/1x1/passport/visa, American coat/suit, women's blazer, colored collared shirt, Barong/Filipiniana, graduation toga, LinkedIn/exec headshots, uniform IDs & 4R print sheets with strict real-face identity lock" },
    "Printing, Apparel, Logos & Souvenirs": { count: 77, note: "7 suites (faber-print-shop, faber-apparel, faber-id-merch, faber-celebrate, faber-logo-seal, faber-merch-design, faber-souvenirs) with flat print-ready template specs" },
    "Engineering, Cloud, Data, Growth & Everyday Suites": { count: 963, note: "90+ domain suites covering Cloud, Data-Eng, Rust-Go, Arch, Sec-Dev, AI-Eng, Mobile, QA-Auto, Design-Sys, UX-Res, Freelance, Marketing, Ecom, Sales, Photo/Video/Podcast, Events, 3D-Art, Fitness, Outdoor, Non-Tech Guides, and Everyday Life" },
    "Dev, Web, QA & Design": { count: 34, note: "Full-stack builders, QA design/server/db, anti-slop, clean-code, docs, brevo, cloudinary, wind, assets, motion, mockup, img-protect, git, CI/CD, SEO, phase, optimizer, auth, faber-literal, faber-browser" },
    "Local-PC-Only": { count: 32, note: "Require local installer (irm .../install.ps1 | iex): 12 core infra (sql, nosql, api, env, seed, migrate, ports, docker, logs, mail, run-dev, secret-injector) + 20 local Dev & Ops MCPs (git, test, deps, perf, mock, media, ssh, cron, ast, schema, cert, bench-db, i18n, backup, sysinfo, regex, openapi, fonts, scaffold, diff)" },
  },
  description: "All-in-one bundled suite of 158 MCP & suite packages and 1,218 token-optimized AI agent skills (1,186 web-accessible inside this hub + 32 local-PC-only via installer). Skill tools (list_skills, search_skills, get_skill) NEVER require a browser pairing token.",
};

export function registerHubTools(server: McpServer, skills: Map<string, SkillMeta>): void {
  server.tool(
    "list_skills",
    `Faber MCP by alter-syno (https://github.com/alter-syno/faber-mcp, MIT). Lists all ${skills.size} web-accessible skills across 158 MCP & suite packages — covering Physical Document & Signature Digitization, Document Tools (redaction, watermarks, compression, templates, mail-merge, PDF/A), ID Photos & Formal Attire (2x2/1x1/Passport/Coat/Blazer/Shirt/Barong/Toga/4R), Corporate Headshots, Printing/Apparel/IDs/Official Seals/Logos/Calendars/Souvenirs (flat print-ready templates), Cloud, Data-Eng, Rust-Go, Arch, Sec-Dev, AI-Eng, Mobile, QA-Auto, Design-Sys, UX-Res, Freelance, Growth & Media, 3D-Art, Student, Teacher, Work & Gov, Finance, Legal, Health, Non-Tech Guides, Everyday Life, Browser, and Dev/Web/QA/Design. Live health: https://fabermcp.vercel.app/health. Call when the user asks to browse skills/suites, server health, or who created Faber MCP.`,
    {},
    async () => {
      recordUsage({ endpoint: "/mcp", tool: "list_skills" });
      return jsonResult({
      about: FABER_ABOUT,
      scope: "web-only",
      count: skills.size,
      skills: [...skills.values()].sort((a, b) => a.name.localeCompare(b.name)).map((s) => ({
        name: s.name,
        suite: getSkillSuite(s.name),
        endpoint: `${PUBLIC_HUB_BASE}/mcp/${s.name}`,
        description: s.description,
      })),
      });
    },
  );

  server.tool(
    "search_skills",
    `Faber MCP by alter-syno (https://github.com/alter-syno/faber-mcp). Search all ${skills.size} bundled web skills by keyword (NO pairing token needed — use this for design, mockup, coding, writing, and domain tasks instead of browser_* tools).`,
    { query: z.string().min(1) },
    async ({ query }) => {
      recordUsage({ endpoint: "/mcp", tool: "search_skills" });
      const q = query.toLowerCase();
      const hits = [...skills.values()]
        .filter((s) =>
          s.name.toLowerCase().includes(q)
          || s.description.toLowerCase().includes(q)
          || getSkillSuite(s.name).toLowerCase().includes(q),
        )
        .map((s) => ({
          name: s.name,
          suite: getSkillSuite(s.name),
          endpoint: `${PUBLIC_HUB_BASE}/mcp/${s.name}`,
          description: s.description,
        }));
      return jsonResult({ about: FABER_ABOUT, scope: "web-only", query, count: hits.length, matches: hits });
    },
  );

  server.tool(
    "get_skill",
    "Faber MCP by alter-syno (https://github.com/alter-syno/faber-mcp). Load the full SKILL.md instructions for any bundled skill (NO pairing token needed — e.g. faber-mockup, faber-graphics, faber-studio, faber-student, faber-work, faber-qa-design).",
    { name: z.string() },
    async ({ name }) => {
      const skillName = name.trim();
      recordUsage({ endpoint: "/mcp", tool: "get_skill", skill: skillName });
      const skill = skills.get(skillName);
      if (!skill) {
        return jsonResult({ error: `Skill '${name}' is not available on the web gateway. Call list_skills to see all ${skills.size} web-accessible skills.` });
      }
      return { content: [{ type: "text" as const, text: skill.content }] };
    },
  );

  for (const skill of [...skills.values()].sort((a, b) => a.name.localeCompare(b.name))) {
    registerSkillPrompt(server, skill);
  }
}

/**
 * Scoped Skill Endpoint (/mcp/<skill-name>): exposes ONLY that single skill's
 * instructions, prompt, and matching helper tool(s) — impossible to call unrelated skills.
 */
export function registerScopedSkillTools(server: McpServer, skill: SkillMeta): void {
  server.tool(
    "get_skill",
    `Load the full SKILL.md instructions for ${skill.name}.`,
    {},
    async () => {
      recordUsage({ endpoint: `/mcp/${skill.name}`, tool: "get_skill", skill: skill.name });
      return { content: [{ type: "text" as const, text: skill.content }] };
    },
  );

  for (const helper of SCOPED_HELPER_NAMES[skill.name] || []) {
    registerHelperTool(server, helper, skill.name);
  }

  registerSkillPrompt(server, skill);
}
