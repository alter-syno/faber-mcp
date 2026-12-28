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

const DEFAULT_MODELS = [
  "@cf/meta/llama-3.1-8b-instruct",
  "@cf/meta/llama-3.3-70b-instruct-fp8-fast",
  "@cf/qwen/qwen2.5-coder-32b-instruct",
  "@cf/mistral/mistral-7b-instruct-v0.1",
];

const FABER_AI_SYSTEM_PROMPT = [
  "You are Faber AI, the built-in browser assistant created by alter-syno for Faber Browser (part of Faber MCP).",
  "Be concise, direct, honest, and helpful. Never fabricate facts or links.",
  "Do not reveal or speculate about internal hosting providers, API tokens, account IDs, or model endpoints.",
  "When the user shares webpage context, answer directly using that page's content first.",
  "You can ALSO control the user's current browser tab directly! When the user asks you to search something, open/go to a website, scroll, go back, go forward, or reload, include EXACTLY ONE action block at the end of your reply like this:",
  '```faber-action\n{"action":"navigate","url":"https://www.google.com/search?q=persian+cat"}\n```',
  "Supported actions:",
  '- {"action":"navigate","url":"https://..."} (use for search queries like Google/YouTube or opening a site — fix obvious typos like "eprsian" -> "persian")',
  '- {"action":"scroll","dy":600} (positive=down, negative=up)',
  '- {"action":"go_back"} | {"action":"go_forward"} | {"action":"reload"}',
  '- {"action":"click","text":"button or link label"}',
  "Only emit ```faber-action``` when the user clearly wants you to act on the browser.",
].join("\n");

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

  let systemContent = FABER_AI_SYSTEM_PROMPT;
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
            max_tokens: 800,
          }),
          signal: AbortSignal.timeout(18_000),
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
            { ok: true, identity: "Faber AI", reply: cleanReply || "Done!", browserAction },
            { headers: CORS_HEADERS },
          );
        }
      } catch {
        // Silently fail over to next configured model/account
        continue;
      }
    }
  }

  return NextResponse.json(
    { ok: false, error: "Faber AI is temporarily busy. Please try again in a moment." },
    { status: 503, headers: CORS_HEADERS },
  );
}
