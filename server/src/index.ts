#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/streamableHttp.js";
import { detectClientLabel, getAnalyticsSummary, recordRequestTiming, requestClientContext } from "./analytics.js";
import { applyCors, checkAuth, checkRateLimit } from "./auth.js";
import { BROWSER_TOOL_COUNT, registerRemoteBrowserTools, RemoteBrowserRelay } from "./browserRelay.js";
import { loadConfig } from "./config.js";
import { loadAllSkills, LOCAL_ONLY_SKILLS, type SkillMeta } from "./skills.js";
import { getScopedToolNames, registerHubTools, registerScopedSkillTools } from "./tools.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const LOGO_RAW_SVG_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/icons/logo.svg";
const LOGO_RAW_PNG_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/icons/logo.png";

function loadLogoAsset(fileName: string): Buffer | null {
  const candidates = [
    path.resolve(__dirname, "../icons", fileName),
    path.resolve(__dirname, "../../icons", fileName),
    path.join("/app/server/icons", fileName),
    path.join("/app/icons", fileName),
  ];
  for (const p of candidates) {
    if (existsSync(p)) return readFileSync(p);
  }
  return null;
}

const config = loadConfig();
const skills = loadAllSkills(config.skillsDir, { webOnly: true });
const browserRelay = new RemoteBrowserRelay();
const logoSvg = loadLogoAsset("logo.svg");
const logoPng = loadLogoAsset("logo.png");
const logoIcons = [
  ...(logoPng ? [{ src: `${config.publicUrl}/logo.png`, mimeType: "image/png", sizes: ["256x256"] }] : []),
  ...(logoSvg ? [{ src: `${config.publicUrl}/logo.svg`, mimeType: "image/svg+xml", sizes: ["any"] }] : []),
  ...(logoSvg ? [{ src: `data:image/svg+xml;base64,${logoSvg.toString("base64")}`, mimeType: "image/svg+xml", sizes: ["any"] }] : []),
  { src: LOGO_RAW_PNG_URL, mimeType: "image/png", sizes: ["256x256"] },
  { src: LOGO_RAW_SVG_URL, mimeType: "image/svg+xml", sizes: ["any"] },
];

const FABER_ABOUT_INSTRUCTIONS = [
  "Faber MCP (v6.4.0) — Created by alter-syno (https://github.com/alter-syno) | MIT License",
  "All-in-one bundled MCP suite uniting 158 MCP & suite packages and 1,218 token-optimized AI agent skills (1,186 web-accessible here + 32 local-PC-only via installer).",
  "CRITICAL BROWSER TOOL OPT-IN RULE (READ FIRST):",
  "  - NEVER call any `browser_*` tool (including `browser_status`, `browser_list_tabs`, `browser_open_site`, `browser_screenshot`, etc.) and NEVER ask the user for a Faber Browser pairing token UNLESS the user EXPLICITLY asks you to control, open, click, type in, navigate, read, or screenshot a live website/tab in their browser.",
  "  - For normal requests (e.g. making a 3D mockup, designing UI, writing code, generating images/SVGs, drafting text, research, math, or using any non-browser skill), DO NOT call `browser_*` tools and DO NOT ask for a pairing token — fulfill the request directly or use `search_skills` / `get_skill` (which NEVER need a pairing token).",
  "Links:",
  "  - GitHub Repository: https://github.com/alter-syno/faber-mcp",
  "  - Web Library: https://fabermcp.vercel.app",
  "  - Connect Guide: https://fabermcp.vercel.app/connect",
  "  - Live Server Health & Usage: https://fabermcp.vercel.app/health",
  "  - Bundled Hub Endpoint: https://fabermcp.vercel.app/mcp",
  "  - Isolated Skill Endpoint Pattern: https://fabermcp.vercel.app/mcp/<skill-name>",
  "Bundled Web Suites (1,186 skills available right here — NO pairing token needed):",
  "  - Physical Document & Signature Digitization + Document Tools (paper flatten, transparent signature PNG/SVG, faithful retype, OCR, tables, fillable forms, PII redaction, watermarks, PDF compress, templates, mail-merge, Bates, PDF/A), ID Photos & Formal Attire (2x2/1x1/Passport/Coat/Blazer/Shirt/Barong/Toga/4R Sheets), Corporate Headshots & Appearance Styling, Print Shop, Apparel/Jerseys, ID & Merch, Celebrate, Logo & Official Seals, Merch Design, Souvenirs/Calendars (flat print-ready templates!), Cloud, Data-Eng, Rust-Go, UX-Res, Freelance, 3D-Art, Swim-Tri, Aquatic, Plant-In, Board-RPG, Arch, Sec-Dev, AI-Eng, Mobile, QA-Auto, Design-Sys, Marketing, Ecom, Sales, Photo, Video, Podcast, Events, Teach-Tech, Fitness, Outdoor, DIY Wood, Cycling, Chess, Baking, Student, Teacher, Work & Gov, Finance, Creator, Legal Plain, Health Info, Accessibility, Translate, Studio, Hardware, Agri, Pets, Auto, Food, Realty, Games, Parent, Nonprofit, Music, Utilities, Productivity, Everyday Life, Product, Data, Career, Writing, Cyber, Home, Comm, DevOps, Debunk, Think, Story, Memory, Spaces, Civic, Vintage, Sky, Craft Bar, Green, Travel, Wedding, Beauty, Baby, Host, Local Biz, Speak, Commute, Non-Tech Guides, and Dev/Web/QA/Design.",
  "Local-PC-Only (32 skills — require local installer):",
  "  - Core Local Infra (12): faber-sql, faber-nosql, faber-api, faber-env, faber-seed, faber-migrate, faber-ports, faber-docker, faber-logs, faber-mail, faber-run-dev, secret-injector",
  "  - Local Dev & Ops MCPs (20): faber-git, faber-test, faber-deps, faber-perf, faber-mock, faber-media, faber-ssh, faber-cron, faber-ast, faber-schema, faber-cert, faber-bench-db, faber-i18n, faber-backup, faber-sysinfo, faber-regex, faber-openapi, faber-fonts, faber-scaffold, faber-diff",
  "  - Windows: irm https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.ps1 | iex",
  "  - macOS/Linux: curl -fsSL https://raw.githubusercontent.com/alter-syno/faber-mcp/main/install.sh | bash",
  "When formatting URLs for the user, write plain links cleanly (never wrap Markdown links inside backticks).",
  "Image & Design Quality Rule: For ALL image, photo, logo, print, document scan, and visual generations, ALWAYS output maximum native high resolution (>= 2048 px or 300-600 DPI print master, or lossless vector SVG/PDF) with sharp anti-aliased edges and ZERO pixelation or blurry compression.",
  "STRICT NO-AI-FACE & NO-AI-BODY RULE (Real User Photos): When a user uploads a real photo, selfie, or full-body photo of a person (e.g. for 2x2 ID photo, formal coat, blazer, shirt, Barong, toga, headshot, tarp, or outfit edit), FIRST inspect the photo quality: if it is a dark/distant mirror selfie, phone screenshot, or small low-res face (<25% frame width), STOP and warn the user BEFORE generating (upscaling a tiny dark face forces AI to hallucinate a fake stranger's face) and ask for a well-lit front-facing chest-up photo. On clear photos, keep the lighting and face 100% NORMAL, NATURAL, and UN-ENHANCED (ordinary real camera look — NO HDR boost, NO beauty filter, NO artificial skin clarity/pore sharpening, NO uncanny facial symmetry) and lock realistic adult head-to-coat proportions (full natural shoulder width ~2.0x-2.4x head width — NEVER a big bobblehead on a narrow tiny coat). Edit ONLY the explicitly requested clothing or background, matching the new clothing's ordinary lighting and camera softness TO the untouched real person.",
  "MANDATORY ASK-FIRST GATE (STOP ON TURN 1): Whenever key preferences are missing (e.g. scan vs editable copy, paper size, output format, attire color, background, scope, or stack), STOP IMMEDIATELY and ask the user FIRST — DO NOT run code, DO NOT run Python, and DO NOT generate files on Turn 1 unless the user already gave every preference or explicitly said 'skip' / 'use defaults'. ALWAYS use your host's NATIVE clickable interactive question/choice widget + custom input when available; on plain-chat hosts without clickable widgets (like Gemini Web), ALWAYS present clean structured numbered questions with clear A / B / C / D choices plus an 'Optional custom input: ____' line under each question.",
  "DOCUMENT DIGITIZATION RULE (Physical Paper -> Digital Copy, AFTER the user answers): Prioritize HIGH-RES IMAGE FORMAT (300 DPI lossless PNG) as the default digital copy format when digitizing photographed physical documents, and ALWAYS PRIORITIZE THE DOCUMENT'S CONTENT (100% readable text, handwritten entries, stamps & signatures with ZERO clipped lines). NEVER send photographed contracts, forms, letters, IDs, or signed documents to a generative image-editing model (that hallucinates text AND triggers safety refusals). Instead, ALWAYS use deterministic Python image processing (when code execution is available) OR a verbatim editable print-ready HTML/CSS @page A4/Letter / .docx replica. When running Python to flatten scanned pages: (1) visually read the document's content (title, clause numbers, signature block) to deduplicate and sort strictly Page 1 -> Page 2 -> ... (NEVER raw upload order); (2) NEVER use crude binary cv2.adaptiveThreshold / 1-bit B&W thresholding (that breaks thin ink strokes and creates speckles); (3) use smooth background-division normalization (divide by large Gaussian/morphological illumination map * 255, gently push paper >=235 to #FFFFFF, and smoothly deepen text/handwriting ink with gamma ~1.25 keeping full anti-aliased RGB/grayscale so every word and signature is crisp and legible); (4) protect the full content bounding box (1.5-2% inset from outer table edge ONLY outside text, centered cleanly onto a 300 DPI A4/Letter/Legal PNG canvas with generous margins so ZERO top headers, clause numbers, or bottom signatures ever clip).",
  "Privacy: Collects anonymous aggregate skill/tool call counts only — never prompts, outputs, usernames, emails, or IP addresses. Public status: https://fabermcp.vercel.app/health",
  "Note: This is NOT Josh Trebilco's Laravel faber-mcp or Fractary's @fractary/faber-mcp.",
].join("\n");

function createHubMcpInstance(browserToken = ""): McpServer {
  const mcp = new McpServer(
    {
      name: "fabermcp",
      title: "Faber MCP (All-in-One Hub)",
      version: "6.4.0",
      description: `All-in-one bundled MCP hub by alter-syno (https://github.com/alter-syno/faber-mcp) uniting 158 MCP & suite packages and ${skills.size} web-accessible skills (1,218 total with 32 local-only via installer) in one endpoint, plus isolated /mcp/<skill-name> URLs.`,
      websiteUrl: "https://fabermcp.vercel.app",
      icons: logoIcons,
    },
    { instructions: FABER_ABOUT_INSTRUCTIONS },
  );
  registerHubTools(mcp, skills);
  registerRemoteBrowserTools(mcp, browserRelay, browserToken);
  return mcp;
}

function createScopedMcpInstance(skill: SkillMeta, browserToken = ""): McpServer {
  const mcp = new McpServer(
    {
      name: skill.name,
      title: `Faber MCP — ${skill.name}`,
      version: "6.4.0",
      description: `Isolated MCP endpoint for ${skill.name} by alter-syno (https://github.com/alter-syno/faber-mcp): ${skill.description}`,
      websiteUrl: "https://fabermcp.vercel.app",
      icons: logoIcons,
    },
    { instructions: FABER_ABOUT_INSTRUCTIONS },
  );
  registerScopedSkillTools(mcp, skill);
  if (skill.name === "faber-browser") {
    registerRemoteBrowserTools(mcp, browserRelay, browserToken);
  }
  return mcp;
}

const httpServer = http.createServer(async (req, res) => {
  applyCors(req, res, config);

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  const url = new URL(req.url || "/", config.publicUrl);

  if (url.pathname === "/logo.svg" || url.pathname === "/favicon.svg") {
    if (logoSvg) {
      res.writeHead(200, { "Content-Type": "image/svg+xml", "Cache-Control": "public, max-age=86400" });
      res.end(logoSvg);
    } else {
      res.writeHead(302, { Location: LOGO_RAW_SVG_URL });
      res.end();
    }
    return;
  }

  if (url.pathname === "/logo.png" || url.pathname === "/apple-touch-icon.png" || url.pathname === "/favicon.ico") {
    if (logoPng) {
      res.writeHead(200, { "Content-Type": "image/png", "Cache-Control": "public, max-age=86400" });
      res.end(logoPng);
    } else {
      res.writeHead(302, { Location: LOGO_RAW_PNG_URL });
      res.end();
    }
    return;
  }

  if (url.pathname === "/skills") {
    const list = [...skills.values()]
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((s) => ({
        name: s.name,
        description: s.description,
        endpoint: `${config.publicUrl}/mcp/${s.name}`,
        tools: getScopedToolNames(s.name),
      }));
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      scope: "web-only",
      count: list.length,
      hubEndpoint: `${config.publicUrl}/mcp`,
      skills: list,
    }, null, 2));
    return;
  }

  if (url.pathname === "/" || url.pathname === "/health") {
    const analytics = await getAnalyticsSummary();
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      status: "ok",
      name: "fabermcp",
      version: "6.4.0",
      transport: "streamable-http",
      endpoint: `${config.publicUrl}/mcp`,
      skillsDirectory: `${config.publicUrl}/skills`,
      scopedEndpointPattern: `${config.publicUrl}/mcp/<skill-name>`,
      logo: `${config.publicUrl}/logo.svg`,
      logoPng: `${config.publicUrl}/logo.png`,
      authRequired: Boolean(config.bearerToken),
      webOnly: true,
      skillsLoaded: skills.size,
      promptsCount: skills.size,
      hubToolsCount: 3 + BROWSER_TOOL_COUNT,
      analytics,
      excludedLocalSkills: [...LOCAL_ONLY_SKILLS].sort(),
      compatibleClients: [
        "Claude Web / Desktop / Code",
        "ChatGPT Web (Custom MCP Server)",
        "Gemini Web / CLI",
        "Cursor, Windsurf, Devin, OpenCode, VS Code Copilot, Cline, Roo Code, Continue, Zed",
        "n8n, Zapier, LangChain, CrewAI & any Streamable HTTP MCP client",
      ],
    }, null, 2));
    return;
  }

  if (url.pathname === "/.well-known/oauth-protected-resource") {
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({
      resource: `${config.publicUrl}/mcp`,
      bearer_methods_supported: config.bearerToken ? ["header"] : [],
      scopes_supported: ["mcp:read", "mcp:tools"],
    }, null, 2));
    return;
  }

  const isHub = url.pathname === "/mcp";
  const scopedMatch = url.pathname.match(/^\/mcp\/([^/]+)$/);
  if (!isHub && !scopedMatch) {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found. Use /mcp (hub), /mcp/<skill-name> (isolated skill), /skills, or /health." }));
    return;
  }

  let scopedSkill: SkillMeta | undefined;
  if (scopedMatch) {
    const requested = decodeURIComponent(scopedMatch[1]);
    scopedSkill = skills.get(requested);
    if (!scopedSkill) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({
        error: `Skill '${requested}' is not available on the web gateway.`,
        hint: `GET ${config.publicUrl}/skills for all ${skills.size} web-accessible per-skill MCP endpoints.`,
      }));
      return;
    }
  }

  const accept = (req.headers.accept || "").toLowerCase();
  if (req.method === "GET" && accept.includes("text/html") && !accept.includes("text/event-stream")) {
    const connectUrl = scopedSkill
      ? `https://fabermcp.vercel.app/connect?skill=${encodeURIComponent(scopedSkill.name)}`
      : "https://fabermcp.vercel.app/connect";
    res.writeHead(302, { Location: connectUrl, "Cache-Control": "no-store" });
    res.end();
    return;
  }

  if (!checkRateLimit(req, config)) {
    res.writeHead(429, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Too many requests." }));
    return;
  }

  if (!checkAuth(req, config)) {
    res.writeHead(401, {
      "Content-Type": "application/json",
      "WWW-Authenticate": 'Bearer realm="fabermcp"',
    });
    res.end(JSON.stringify({ error: "Unauthorized. Provide Authorization: Bearer <FABER_SERVER_TOKEN>." }));
    return;
  }

  const startedAt = performance.now();
  try {
    const clientLabel = detectClientLabel(req.headers["user-agent"]);
    const browserToken =
      url.searchParams.get("token") ||
      (req.headers["x-faber-browser-token"] as string | undefined) ||
      "";
    const mcp = scopedSkill ? createScopedMcpInstance(scopedSkill, browserToken) : createHubMcpInstance(browserToken);
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
    });
    res.on("close", () => {
      recordRequestTiming(clientLabel, performance.now() - startedAt, res.statusCode < 400);
      transport.close().catch(() => {});
      mcp.close().catch(() => {});
    });
    await requestClientContext.run({ client: clientLabel }, async () => {
      await mcp.connect(transport);
      await transport.handleRequest(req, res);
    });
  } catch (err) {
    recordRequestTiming(detectClientLabel(req.headers["user-agent"]), performance.now() - startedAt, false);
    if (!res.headersSent) {
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: err instanceof Error ? err.message : "Internal server error" }));
    }
  }
});

httpServer.on("upgrade", (req, socket, head) => {
  if (!browserRelay.handleUpgrade(req, socket, head)) {
    socket.destroy();
  }
});

httpServer.listen(config.port, "0.0.0.0", () => {
  console.log(`Faber MCP HTTP Gateway running on ${config.publicUrl}`);
  console.log(`  Hub MCP endpoint: ${config.publicUrl}/mcp (3 strict router tools + ${skills.size} prompts)`);
  console.log(`  Per-skill endpoints: ${config.publicUrl}/mcp/<skill-name>`);
  console.log(`  Skills directory: ${config.publicUrl}/skills`);
  console.log(`  Logo (SVG / PNG): ${config.publicUrl}/logo.svg | ${config.publicUrl}/logo.png`);
  console.log(`  Health check: ${config.publicUrl}/health`);
  console.log(`  Web-only skills loaded: ${skills.size} (${LOCAL_ONLY_SKILLS.size} local-PC skills excluded)`);
  console.log(`  Auth required: ${Boolean(config.bearerToken)}`);
});
