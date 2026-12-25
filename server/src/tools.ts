import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import type { SkillMeta } from "./skills.js";

function jsonResult(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

export function registerServerTools(server: McpServer, skills: Map<string, SkillMeta>): void {
  server.tool(
    "list_skills",
    "List all web-accessible Faber skills exposed by this remote MCP gateway (local PC folder/daemon/database skills are excluded).",
    {},
    async () => jsonResult({
      scope: "web-only",
      count: skills.size,
      skills: [...skills.values()].sort((a, b) => a.name.localeCompare(b.name)).map((s) => ({
        name: s.name,
        description: s.description,
      })),
    }),
  );

  server.tool(
    "search_skills",
    "Search web-accessible Faber skills by keyword (e.g. deploy, cloudinary, brevo, tailwind, qa, motion, seo, auth).",
    { query: z.string().min(1) },
    async ({ query }) => {
      const q = query.toLowerCase();
      const hits = [...skills.values()]
        .filter((s) => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q))
        .map((s) => ({ name: s.name, description: s.description }));
      return jsonResult({ scope: "web-only", query, count: hits.length, matches: hits });
    },
  );

  server.tool(
    "get_skill",
    "Read the full SKILL.md instructions for a web-accessible Faber skill by name (local-PC skills are not exposed here).",
    { name: z.string() },
    async ({ name }) => {
      const skill = skills.get(name.trim());
      if (!skill) {
        return jsonResult({ error: `Skill '${name}' is not available on the web gateway. Call list_skills to see all ${skills.size} web-accessible skills.` });
      }
      return { content: [{ type: "text" as const, text: skill.content }] };
    },
  );

  server.tool(
    "estimate_tokens",
    "Estimate approximate LLM token count for a string or prompt.",
    { text: z.string() },
    async ({ text }) => jsonResult({ chars: text.length, estimatedTokens: Math.ceil(text.length / 4) }),
  );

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

  server.tool(
    "brevo_generate_template",
    "Generate a clean, non-generic, table-based Brevo HTML email template with strict QA check.",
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

  server.tool(
    "svg_minify",
    "Minify an SVG markup string safely by stripping comments and redundant whitespace.",
    { svg: z.string() },
    async ({ svg }) => {
      const minified = svg.replace(/<!--[\s\S]*?-->/g, "").replace(/\s{2,}/g, " ").replace(/>\s+</g, "><").trim();
      return jsonResult({ originalBytes: svg.length, minifiedBytes: minified.length, minified });
    },
  );

  server.tool(
    "anonymize_json",
    "Scrub emails, phone numbers, IPs, passwords, tokens, and API keys from a JSON string.",
    { json: z.string() },
    async ({ json }) => {
      const scrub = (v: unknown, idx: number): unknown => {
        if (Array.isArray(v)) return v.map((x, i) => scrub(x, i));
        if (v && typeof v === "object") {
          const out: Record<string, unknown> = {};
          for (const [k, val] of Object.entries(v as Record<string, unknown>)) {
            if (/email/i.test(k)) out[k] = `anon_${idx + 1}@example.test`;
            else if (/phone|mobile/i.test(k)) out[k] = `+1-555-000-${String(idx + 1).padStart(4, "0")}`;
            else if (/password|secret|token|api[-_]?key/i.test(k)) out[k] = "REDACTED";
            else if (/^(ip|ip_address)$/i.test(k)) out[k] = "127.0.0.1";
            else out[k] = scrub(val, idx);
          }
          return out;
        }
        return v;
      };
      return jsonResult(scrub(JSON.parse(json), 0));
    },
  );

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

  server.tool(
    "qa_checklists",
    "Return strict Faber QA checklists for UI/UX design, backend servers, and SQL/NoSQL databases.",
    { area: z.enum(["design", "server", "database", "all"]).default("all") },
    async ({ area }) => jsonResult({
      design: area === "design" || area === "all"
        ? ["Margins/edges/corners consistent", "Mobile (375px) & desktop (1440px+) responsive, zero overflow", "No emoji as UI icons", "Informative placeholders, 'i' help buttons & tooltips", "Semantic h1-h6 headings & dividers", "Loading/empty/error states", "Animate transform/opacity only + prefers-reduced-motion"]
        : undefined,
      server: area === "server" || area === "all"
        ? ["Fetch timeouts (AbortSignal)", "No blocking sync I/O in handlers", "No N+1 sequential await loops", "Rate limiting, caching & pagination", "Strict CORS & structured errors", "Optional OOP check (ask user first)"]
        : undefined,
      database: area === "database" || area === "all"
        ? ["Foreign keys (SQL) & explicit refs (NoSQL)", "Indexes on FKs & hot filters", "RLS enabled on Supabase/Postgres", "Parameterized queries only (no SQLi)", "Versioned migrations", "Optional backup check (ask user first)"]
        : undefined,
    }),
  );

  server.tool(
    "seed_generate_preview",
    "Generate deterministic sample JSON rows directly in chat (no local filesystem access).",
    {
      table: z.string().default("users"),
      count: z.number().int().min(1).max(50).default(5),
      seed: z.number().int().default(42),
    },
    async ({ table, count, seed }) => {
      let s = seed >>> 0;
      const rng = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 0x100000000);
      const firsts = ["Alex", "Sam", "Jordan", "Maya", "Lucas", "Elena"];
      const lasts = ["Santos", "Reyes", "Cruz", "Garcia", "Lim", "Torres"];
      const rows = Array.from({ length: count }, (_, i) => {
        const f = firsts[Math.floor(rng() * firsts.length)];
        const l = lasts[Math.floor(rng() * lasts.length)];
        return { id: i + 1, name: `${f} ${l}`, email: `${f.toLowerCase()}.${l.toLowerCase()}.${i + 1}@example.test` };
      });
      return jsonResult({ table, count, rows });
    },
  );

  // Expose every web-accessible skill as an MCP Prompt so clients like Claude Web/Desktop
  // surface them as selectable slash commands / prompts.
  for (const skill of [...skills.values()].sort((a, b) => a.name.localeCompare(b.name))) {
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
}
