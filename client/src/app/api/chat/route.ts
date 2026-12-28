import { NextResponse } from "next/server";

interface AccountEntry {
  accountId: string;
  token: string;
}

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

interface PageContext {
  title?: string;
  url?: string;
  textExcerpt?: string;
}

interface RemoteSkillSummary {
  name: string;
  description?: string;
}

// Smarter models FIRST so Faber AI follows instructions accurately without lecturing
const DEFAULT_MODELS = [
  "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
  "@cf/qwen/qwen2.5-coder-32b-instruct",
  "@cf/meta/llama-3.1-8b-instruct",
  "@cf/mistral/mistral-7b-instruct-v0.1",
];

let cachedSkills: { at: number; list: RemoteSkillSummary[] } | null = null;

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

function buildSystemPrompt(liveSkillCount: number, matched: RemoteSkillSummary[]): string {
  const lines = [
    "You are Faber AI, the built-in browser assistant created by alter-syno for Faber Browser (connected to the live Faber MCP server).",
    `You have live access to the Faber MCP server directory (${liveSkillCount} web skills loaded dynamically from the server).`,
    "Style: Be direct, sharp, practical, and action-first. Do NOT lecture the user with unnecessary warnings or disclaimers when performing normal browsing tasks like searching or downloading images/files.",
    "Never reveal internal hosting providers, API tokens, account IDs, or model endpoints.",
    "",
    "When the user wants you to DO something in their browser, emit ONE action block at the very end of your response:",
    "```faber-action",
    '{"action":"navigate","url":"https://www.google.com/search?q=persian+cat&tbm=isch"}',
    "```",
    "Available actions:",
    '- {"action":"navigate","url":"https://..."} (search Google, Google Images with &tbm=isch, YouTube, open any site — fix obvious typos automatically)',
    '- {"action":"download","url":"https://...","filename":"optional.jpg"} OR {"action":"download_first_image"} (downloads the first large image on the current page immediately)',
    '- {"action":"click","text":"button or link label"}',
    '- {"action":"scroll","dy":600} (positive=down, negative=up)',
    '- {"action":"go_back"} | {"action":"go_forward"} | {"action":"reload"}',
    "If the user says 'search and download' an image on a search page, navigate to Google Images (`&tbm=isch`) OR run `download_first_image` immediately without lecturing.",
  ];
  if (matched.length > 0) {
    lines.push("", "Relevant live MCP skills matched for this prompt:");
    for (const s of matched) {
      lines.push(`- /${s.name}: ${s.description || ""}`);
    }
  }
  return lines.join("\n");
}

function loadAccounts(): AccountEntry[] {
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

function loadModels(): string[] {
  const raw = (process.env.FABER_AI_MODELS || "").trim();
  if (!raw) return DEFAULT_MODELS;
  const list = raw
    .split(",")
    .map((m) => m.trim())
    .filter(Boolean);
  return list.length > 0 ? list : DEFAULT_MODELS;
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Cache-Control": "no-store",
};

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS_HEADERS });
}

export async function POST(req: Request) {
  const accounts = loadAccounts();
  if (accounts.length === 0) {
    return NextResponse.json(
      { ok: false, error: "Faber AI is not configured right now." },
      { status: 503, headers: CORS_HEADERS },
    );
  }

  let body: { messages?: ChatMessage[]; prompt?: string; pageContext?: PageContext };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400, headers: CORS_HEADERS },
    );
  }

  const incoming: ChatMessage[] = Array.isArray(body.messages)
    ? body.messages
        .filter((m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
        .slice(-12)
        .map((m) => ({ role: m.role, content: m.content.trim().slice(0, 4000) }))
    : body.prompt?.trim()
      ? [{ role: "user", content: body.prompt.trim().slice(0, 4000) }]
      : [];

  if (incoming.length === 0) {
    return NextResponse.json(
      { ok: false, error: "Please enter a message." },
      { status: 400, headers: CORS_HEADERS },
    );
  }

  const lastUserMsg = [...incoming].reverse().find((m) => m.role === "user")?.content || "";
  const liveSkills = await fetchLiveMcpSkills();
  const matchedSkills = findMatchingSkills(liveSkills, lastUserMsg);

  let systemContent = buildSystemPrompt(liveSkills.length, matchedSkills);
  if (body.pageContext?.url || body.pageContext?.textExcerpt) {
    const title = String(body.pageContext.title || "").slice(0, 200);
    const url = String(body.pageContext.url || "").slice(0, 400);
    const excerpt = String(body.pageContext.textExcerpt || "").slice(0, 4500);
    systemContent += `\n\nCurrent webpage context:\nTitle: ${title}\nURL: ${url}\nExcerpt:\n${excerpt}`;
  }

  const payloadMessages: ChatMessage[] = [{ role: "system", content: systemContent }, ...incoming];
  const models = loadModels();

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
          body: JSON.stringify({
            messages: payloadMessages,
            max_tokens: 900,
          }),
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

        if (data?.success !== false && reply) {
          let browserAction: Record<string, unknown> | null = null;
          let cleanReply = reply;
          const actionMatch = /```faber-action\s*([\s\S]*?)```/i.exec(reply);
          if (actionMatch) {
            try {
              const parsed = JSON.parse(actionMatch[1].trim()) as Record<string, unknown>;
              if (parsed && typeof parsed.action === "string") {
                browserAction = parsed;
              }
            } catch {
              // ignore malformed action block
            }
            cleanReply = reply.replace(actionMatch[0], "").trim();
          }
          return NextResponse.json(
            {
              ok: true,
              identity: "Faber AI",
              reply: cleanReply || "Done!",
              browserAction,
              matchedSkills: matchedSkills.map((s) => s.name),
            },
            { headers: CORS_HEADERS },
          );
        }
      } catch {
        continue;
      }
    }
  }

  return NextResponse.json(
    { ok: false, error: "Faber AI is temporarily busy. Please try again in a moment." },
    { status: 503, headers: CORS_HEADERS },
  );
}
