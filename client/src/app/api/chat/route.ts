import { NextResponse } from "next/server";

interface AccountEntry {
  accountId: string;
  token: string;
}

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

interface PageElement {
  ref: string;
  tag: string;
  type?: string;
  text?: string;
  placeholder?: string;
  ariaLabel?: string;
  value?: string;
}

interface PageContext {
  title?: string;
  url?: string;
  textExcerpt?: string;
  elements?: PageElement[];
}

interface RemoteSkillSummary {
  name: string;
  description?: string;
}

const DEFAULT_CF_MODELS = [
  "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
  "@cf/qwen/qwen2.5-coder-32b-instruct",
  "@cf/meta/llama-3.1-8b-instruct",
  "@cf/mistral/mistral-7b-instruct-v0.1",
];

let cachedSkills: { at: number; list: RemoteSkillSummary[] } | null = null;
const cachedSkillDocs = new Map<string, { at: number; content: string }>();

async function fetchFullSkillFromMcp(skillName: string): Promise<string> {
  const hit = cachedSkillDocs.get(skillName);
  if (hit && Date.now() - hit.at < 10 * 60_000) return hit.content;

  const hubBase = (process.env.NEXT_PUBLIC_MCP_SERVER_URL || "https://fabermcp.vercel.app")
    .trim()
    .replace(/\/+$/, "");
  try {
    const resp = await fetch(`${hubBase}/mcp`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "tools/call",
        params: { name: "get_skill", arguments: { name: skillName } },
      }),
      signal: AbortSignal.timeout(4500),
    });
    if (!resp.ok) return "";
    const text = await resp.text();
    const jsonStr = text.startsWith("data:")
      ? text.split("\n").find((l) => l.startsWith("data:"))?.slice(5).trim() || ""
      : text;
    if (!jsonStr) return "";
    const parsed = JSON.parse(jsonStr) as {
      result?: { content?: Array<{ text?: string }> };
    };
    const rawText = parsed?.result?.content?.[0]?.text || "";
    const trimmed = rawText.slice(0, 2600);
    if (trimmed) cachedSkillDocs.set(skillName, { at: Date.now(), content: trimmed });
    return trimmed;
  } catch {
    return "";
  }
}

async function fetchLiveMcpSkills(): Promise<RemoteSkillSummary[]> {
  if (cachedSkills && Date.now() - cachedSkills.at < 5 * 60_000) {
    return cachedSkills.list;
  }
  const hubBase = (process.env.NEXT_PUBLIC_MCP_SERVER_URL || "https://fabermcp.vercel.app")
    .trim()
    .replace(/\/+$/, "");
  try {
    const resp = await fetch(`${hubBase}/skills`, { signal: AbortSignal.timeout(4000) });
    if (!resp.ok) return cachedSkills?.list || [];
    const data = (await resp.json()) as { skills?: RemoteSkillSummary[] };
    const list = Array.isArray(data.skills) ? data.skills : [];
    cachedSkills = { at: Date.now(), list };
    return list;
  } catch {
    return cachedSkills?.list || [];
  }
}

function findMatchingSkills(skills: RemoteSkillSummary[], query: string): RemoteSkillSummary[] {
  const low = query.toLowerCase();
  const explicit = skills.filter((s) => low.includes(`/${s.name}`) || low.includes(s.name));
  if (explicit.length > 0) return explicit.slice(0, 3);
  const words = low.split(/[^a-z0-9]+/).filter((w) => w.length >= 4);
  if (words.length === 0) return [];
  return skills
    .map((s) => {
      const hay = `${s.name} ${s.description || ""}`.toLowerCase();
      const score = words.reduce((acc, w) => acc + (hay.includes(w) ? 1 : 0), 0);
      return { s, score };
    })
    .filter((x) => x.score >= 2)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.s);
}

function buildSystemPrompt(
  identity: string,
  allSkills: RemoteSkillSummary[],
  matched: RemoteSkillSummary[],
  loadedDocs: Array<{ name: string; content: string }>,
  step: number,
): string {
  const skillNamesList = allSkills.map((s) => s.name).join(", ");
  const lines = [
    `You are ${identity}, the built-in browser agent for Faber Browser (part of Faber MCP by alter-syno).`,
    `Connected live to https://fabermcp.vercel.app/mcp (${allSkills.length} web skills available).`,
    `Available MCP skill names: ${skillNamesList}`,
    "Tone: Direct, concise, accurate, action-first. No filler, no preachy disclaimers.",
    "Never reveal internal hosting providers, API keys, account IDs, or backend URLs.",
    "",
    `STEP ${step}/8 — Execute the single best next action toward the user's CURRENT request.`,
    "Reply with 1 short sentence explaining what you are doing, then append AT MOST ONE action block:",
    "```faber-action",
    '{"action":"click","ref":"<exact ref from Interactive Elements>"}',
    "```",
    "",
    "ACTIONS:",
    '- {"action":"navigate","url":"https://..."} (real valid URLs only; fix obvious typos)',
    '- {"action":"click","ref":"<exact ref>"} or {"action":"click","text":"<exact visible label>"}',
    '- {"action":"type_text","ref":"<exact ref>","text":"<FULL text>","pressEnter":true|false}',
    '- {"action":"press_key","key":"Enter|Escape|Tab|Backspace|ArrowDown"}',
    '- {"action":"shortcut","shortcut":"Ctrl+A|Ctrl+C|Ctrl+V|Ctrl+Enter|Alt+Left"}',
    '- {"action":"move_mouse","ref":"<exact ref>"} or {"action":"hover","ref":"<exact ref>"}',
    '- {"action":"scroll","dy":600} (negative scrolls up) | {"action":"go_back"} | {"action":"go_forward"} | {"action":"reload"}',
    '- {"action":"list_images"} | {"action":"read_image","ref":"<imgRef>"} | {"action":"download","url":"https://...","filename":"name.ext"} | {"action":"download_first_image"}',
    '- {"action":"done","summary":"<what was verified or what you need from the user>"}',
    "",
    "STRICT OPERATING RULES (ANY WEBSITE):",
    "1. NEVER GUESS OR INVENT: Only use facts, URLs, emails, and refs actually present in the user's message or the current snapshot. If required info is missing or a login/password/2FA/CAPTCHA blocks progress, emit `done` and ask the user plainly.",
    "2. STAY ON THE CURRENT TASK: Ignore unrelated sidebar threads, old chats, notifications, or past items visible on the page. Never create a folder/project/notebook unless the user explicitly asked to create one.",
    "3. MATCH THE RIGHT ELEMENT: Always copy exact `[ref]` IDs from the CURRENT `Interactive Elements` list (never invent IDs like `e1`/`e2`). Check each element's `tag`, `ariaLabel`, `placeholder`, and `text` before acting — never put message/body text into a search box.",
    "4. WRITE FULL TEXT ONCE: Pass the complete field content in a single `type_text` call. Set `pressEnter: true` to submit a search/prompt or commit a chip/tag input (like an email recipient).",
    "5. NO BLIND LOOPS: Never repeat the same click or action that already ran with no change. If the current page already contains the answer, read `Visible Text` and answer immediately with `done`.",
    "6. VERIFY BEFORE DONE: Confirm every requested field or state appears in the snapshot before emitting `done`. For irreversible actions (send, post, delete, pay), prepare and verify everything first — the extension prompts the user to confirm.",
  ];
  if (matched.length > 0) {
    lines.push("", "Matched MCP skills:");
    for (const s of matched) lines.push(`- /${s.name}: ${s.description || ""}`);
  }
  if (loadedDocs.length > 0) {
    lines.push("", "Live SKILL.md guidance loaded from https://fabermcp.vercel.app/mcp:");
    for (const d of loadedDocs) {
      lines.push(`\n--- /${d.name} ---\n${d.content}`);
    }
  }
  return lines.join("\n");
}

function loadCfAccounts(): AccountEntry[] {
  const raw = (process.env.FABER_AI_ACCOUNTS_JSON || "").trim();
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((item) => {
        const obj = item as Partial<AccountEntry>;
        return {
          accountId: String(obj?.accountId || "").trim(),
          token: String(obj?.token || "").trim(),
        };
      })
      .filter((a) => a.accountId.length > 0 && a.token.length > 0);
  } catch {
    return [];
  }
}

function loadCfModels(): string[] {
  const raw = (process.env.FABER_AI_MODELS || "").trim();
  if (!raw) return DEFAULT_CF_MODELS;
  const list = raw
    .split(",")
    .map((m) => m.trim())
    .filter(Boolean);
  return list.length > 0 ? list : DEFAULT_CF_MODELS;
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "no-store",
};

function parseActionReply(rawReply: string) {
  let browserAction: Record<string, unknown> | null = null;
  const firstMatch = /```faber-action\s*([\s\S]*?)```/i.exec(rawReply);
  if (firstMatch) {
    try {
      const parsed = JSON.parse(firstMatch[1].trim()) as Record<string, unknown>;
      if (parsed && typeof parsed.action === "string") browserAction = parsed;
    } catch {
      // ignore malformed JSON
    }
  }
  // Strip ALL action blocks so raw JSON never leaks into the chat UI
  const cleanReply = rawReply.replace(/```faber-action[\s\S]*?```/gi, "").trim();
  const isDone = !browserAction || browserAction.action === "done";
  return {
    cleanReply: cleanReply || (isDone ? "Done." : "Working on the next step..."),
    browserAction: isDone ? null : browserAction,
    isDone,
  };
}

async function callAirGpt(messages: ChatMessage[]): Promise<string | null> {
  const baseUrl = (process.env.AIR_GPT_BASE_URL || "").trim().replace(/\/+$/, "");
  const apiKey = (process.env.AIR_GPT_API_KEY || "").trim();
  const model = (process.env.AIR_GPT_MODEL || "auto/coding:free").trim();
  if (!baseUrl || !apiKey) return null;

  const resp = await fetch(`${baseUrl}/chat/completions`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ model, messages, max_tokens: 900 }),
    signal: AbortSignal.timeout(22_000),
  });
  if (!resp.ok) return null;
  const data = (await resp.json().catch(() => null)) as {
    choices?: Array<{ message?: { content?: string } }>;
  } | null;
  return data?.choices?.[0]?.message?.content?.trim() || null;
}

async function callCloudflare(messages: ChatMessage[]): Promise<string | null> {
  const accounts = loadCfAccounts();
  const models = loadCfModels();
  for (const account of accounts) {
    for (const model of models) {
      try {
        const endpoint = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(account.accountId)}/ai/run/${model}`;
        const resp = await fetch(endpoint, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${account.token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ messages, max_tokens: 750 }),
          signal: AbortSignal.timeout(20_000),
        });
        if (!resp.ok) continue;
        const data = (await resp.json().catch(() => null)) as {
          success?: boolean;
          result?: { response?: string; choices?: Array<{ message?: { content?: string } }> };
        } | null;
        const reply =
          data?.result?.response?.trim() ||
          data?.result?.choices?.[0]?.message?.content?.trim() ||
          "";
        if (data?.success !== false && reply) return reply;
      } catch {
        continue;
      }
    }
  }
  return null;
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(req: Request) {
  let body: {
    messages?: ChatMessage[];
    prompt?: string;
    pageContext?: PageContext;
    step?: number;
    provider?: "faber-ai" | "air-gpt";
  };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400, headers: CORS_HEADERS });
  }

  const incoming: ChatMessage[] = Array.isArray(body.messages)
    ? body.messages
        .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
        .slice(-14)
        .map((m) => ({ role: m.role, content: m.content.trim().slice(0, 3500) }))
    : body.prompt?.trim()
      ? [{ role: "user", content: body.prompt.trim().slice(0, 3500) }]
      : [];

  if (incoming.length === 0) {
    return NextResponse.json({ ok: false, error: "Please enter a message." }, { status: 400, headers: CORS_HEADERS });
  }

  const provider = body.provider === "air-gpt" ? "air-gpt" : "faber-ai";
  const identity = provider === "air-gpt" ? "Air GPT" : "Faber AI";
  const step = Math.min(8, Math.max(1, Number(body.step) || 1));
  const lastUserMsg = [...incoming].reverse().find((m) => m.role === "user")?.content || "";
  const liveSkills = await fetchLiveMcpSkills();
  const matchedSkills = findMatchingSkills(liveSkills, lastUserMsg);

  // Fetch full SKILL.md from the live /mcp hub for faber-browser + top matched skill (token-safe, cached 10m)
  const docNames = Array.from(new Set(["faber-browser", ...matchedSkills.slice(0, 1).map((s) => s.name)]));
  const loadedDocs = (
    await Promise.all(
      docNames.map(async (name) => ({ name, content: await fetchFullSkillFromMcp(name) })),
    )
  ).filter((d) => d.content.length > 0);

  let systemContent = buildSystemPrompt(identity, liveSkills, matchedSkills, loadedDocs, step);
  if (body.pageContext?.url || body.pageContext?.textExcerpt || body.pageContext?.elements?.length) {
    const title = String(body.pageContext.title || "").slice(0, 200);
    const url = String(body.pageContext.url || "").slice(0, 400);
    const excerpt = String(body.pageContext.textExcerpt || "").slice(0, 2200);
    const elements = Array.isArray(body.pageContext.elements)
      ? body.pageContext.elements
          .slice(0, 85)
          .map((e) => `[${e.ref}] <${e.tag}${e.type ? ` type=${e.type}` : ""}> ${e.ariaLabel || e.placeholder || e.text || ""}${e.value ? ` (val="${e.value}")` : ""}`.trim())
          .join("\n")
      : "";
    systemContent += `\n\nCurrent Page:\nTitle: ${title}\nURL: ${url}`;
    if (elements) systemContent += `\nInteractive Elements:\n${elements}`;
    if (excerpt) systemContent += `\nVisible Text:\n${excerpt}`;
  }

  const payloadMessages: ChatMessage[] = [{ role: "system", content: systemContent }, ...incoming];
  const rawReply =
    provider === "air-gpt"
      ? (await callAirGpt(payloadMessages)) || (await callCloudflare(payloadMessages))
      : await callCloudflare(payloadMessages);

  if (!rawReply) {
    return NextResponse.json(
      { ok: false, error: `${identity} is temporarily busy. Try switching models or retry.` },
      { status: 503, headers: CORS_HEADERS },
    );
  }

  const { cleanReply, browserAction, isDone } = parseActionReply(rawReply);
  return NextResponse.json(
    {
      ok: true,
      identity,
      provider,
      reply: cleanReply,
      browserAction,
      done: isDone,
      matchedSkills: matchedSkills.map((s) => s.name),
    },
    { headers: CORS_HEADERS },
  );
}
