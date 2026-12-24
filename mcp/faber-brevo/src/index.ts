#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-brevo/icons/logo.svg";
const EMOJI_RX = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
const SLOP_RX = /\b(lorem ipsum|elevate your|seamless experience|unlock the power|game[- ]changing|dear valued customer)\b/i;

export function auditEmailTemplate(html: string): string[] {
  const issues: string[] = [];
  if (EMOJI_RX.test(html)) issues.push("Contains raw emoji — use clean typography or hosted PNG/SVG mark instead.");
  if (SLOP_RX.test(html)) issues.push("Contains generic AI-slop phrasing — rewrite in clear, human brand voice.");
  if (!/<table\b/i.test(html)) issues.push("Missing table-based layout for reliable Outlook/Gmail rendering.");
  if (!/max-width:\s*(?:5\d\d|600)px/i.test(html)) issues.push("Missing max-width container (~560-600px).");
  if (!/unsubscribe|preferences|didn't request|did not request|ignore this email|ignore it/i.test(html)) issues.push("Missing footer trust note (unsubscribe or safety notice).");
  if (/<img\b(?![^>]*alt=)/i.test(html)) issues.push("Contains <img> without alt attribute.");
  return issues;
}

export function buildBrevoEmailHtml(opts: {
  brandName: string;
  heading: string;
  body: string;
  ctaLabel: string;
  ctaUrl: string;
  accentColor?: string;
  footerNote: string;
}): string {
  const accent = opts.accentColor || "#111113";
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${opts.heading}</title></head>
<body style="margin:0;padding:24px 12px;background:#f4f4f5;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#18181b;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:560px;margin:0 auto;background:#ffffff;border:1px solid #e4e4e7;border-radius:10px;overflow:hidden;">
    <tr><td style="padding:24px 28px 16px;border-bottom:1px solid #f4f4f5;font-size:15px;font-weight:700;letter-spacing:-0.01em;color:${accent};">${opts.brandName}</td></tr>
    <tr><td style="padding:28px;">
      <h1 style="margin:0 0 12px;font-size:20px;line-height:1.3;font-weight:600;color:#09090b;">${opts.heading}</h1>
      <p style="margin:0 0 24px;font-size:15px;line-height:1.6;color:#3f3f46;">${opts.body}</p>
      <a href="${opts.ctaUrl}" style="display:inline-block;padding:11px 20px;background:${accent};color:#ffffff;text-decoration:none;border-radius:7px;font-size:14px;font-weight:600;">${opts.ctaLabel}</a>
    </td></tr>
    <tr><td style="padding:16px 28px;background:#fafafa;border-top:1px solid #f4f4f5;font-size:12px;line-height:1.5;color:#71717a;">${opts.footerNote}</td></tr>
  </table>
</body>
</html>`;
}

function jsonResult(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function loadIcons() {
  try {
    const svg = readFileSync(new URL("../icons/logo.svg", import.meta.url));
    return [
      { src: `data:image/svg+xml;base64,${svg.toString("base64")}`, mimeType: "image/svg+xml", sizes: ["any"] },
      { src: LOGO_URL, mimeType: "image/svg+xml", sizes: ["any"] },
    ];
  } catch { return [{ src: LOGO_URL, mimeType: "image/svg+xml", sizes: ["any"] }]; }
}

const server = new McpServer({
  name: "faber-brevo",
  title: "Faber Brevo",
  version: "1.0.0",
  description: "Enforce Brevo for all email services, inspect masked env config, generate non-generic HTML email templates, and run strict Email QA.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-brevo",
  icons: loadIcons(),
});

server.tool("brevo_check_config", "Check .env files for Brevo keys without printing raw secret values.", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  const envFiles = [".env", ".env.local", ".env.example"].filter((f) => existsSync(path.join(root, f)));
  const foundKeys = new Set<string>();
  for (const f of envFiles) {
    const text = readFileSync(path.join(root, f), "utf8");
    for (const m of text.matchAll(/^([A-Z0-9_]*BREVO[A-Z0-9_]*)\s*=/gm)) foundKeys.add(m[1]);
  }
  return jsonResult({ envFilesScanned: envFiles, foundKeys: [...foundKeys], configured: foundKeys.has("BREVO_API_KEY") });
});

server.tool("brevo_generate_template", "Generate a clean, non-generic, table-based Brevo HTML email template and automatically run strict QA on it.", {
  brandName: z.string(),
  heading: z.string(),
  body: z.string(),
  ctaLabel: z.string(),
  ctaUrl: z.string(),
  accentColor: z.string().optional(),
  footerNote: z.string().default("If you did not request this email, you can safely ignore it."),
}, async (opts) => {
  const html = buildBrevoEmailHtml(opts);
  const qaIssues = auditEmailTemplate(html);
  return jsonResult({ qaPassed: qaIssues.length === 0, qaIssues, html });
});

server.tool("brevo_qa_email_template", "Strictly audit an HTML email template for AI slop, raw emojis, table layout, container width, alt text, and footer trust note.", {
  html: z.string(),
}, async ({ html }) => {
  const issues = auditEmailTemplate(html);
  return jsonResult({ qaPassed: issues.length === 0, issueCount: issues.length, issues });
});

server.tool("brevo_policy", "Return the mandatory Brevo email architecture and security policy.", {}, async () => jsonResult({
  providerRule: "FORCE Brevo (https://api.brevo.com/v3/smtp/email or Brevo SMTP) for ALL transactional/project emails.",
  security: "Keep BREVO_API_KEY strictly server-side — never expose it in frontend bundles.",
  design: "No emoji icons, no AI-slop copy, table-based 560-600px layout, inline CSS, real brand typography, clear CTA & trust footer.",
}));

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
