import { NextResponse } from "next/server";

function resolveRelayConfig() {
  const wsUrl = (process.env.FABER_BROWSER_WS_URL || "").trim();
  const httpUrl = (process.env.FABER_BROWSER_RELAY_URL || "")
    .trim()
    .replace(/\/+$/, "");

  // If only one env var is set, derive the matching counterpart cleanly
  const derivedWs =
    wsUrl ||
    (httpUrl
      ? `${httpUrl.replace(/^https:/i, "wss:").replace(/^http:/i, "ws:")}/ws/browser`
      : "");
  const derivedHttp =
    httpUrl ||
    (wsUrl
      ? wsUrl
          .replace(/^wss:/i, "https:")
          .replace(/^ws:/i, "http:")
          .replace(/\/ws\/browser\/?$/i, "")
      : "");

  return { wsUrl: derivedWs, httpUrl: derivedHttp };
}

export async function GET() {
  const { wsUrl } = resolveRelayConfig();
  if (!wsUrl) {
    return NextResponse.json(
      { ok: false, error: "FABER_BROWSER_WS_URL is not configured on Vercel." },
      { status: 503 },
    );
  }
  return NextResponse.json(
    { ok: true, wsUrl },
    {
      headers: {
        "Cache-Control": "no-store",
        "Access-Control-Allow-Origin": "*",
      },
    },
  );
}

export async function POST(req: Request) {
  const { httpUrl } = resolveRelayConfig();
  if (!httpUrl) {
    return NextResponse.json(
      { ok: false, error: "FABER_BROWSER_RELAY_URL / FABER_BROWSER_WS_URL is not configured." },
      { status: 503 },
    );
  }
  const body = await req.text();
  const relayKey = (process.env.FABER_BROWSER_RELAY_KEY || "").trim();
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (relayKey) headers["x-relay-key"] = relayKey;

  const upstream = await fetch(`${httpUrl}/command`, {
    method: "POST",
    headers,
    body,
    cache: "no-store",
  });
  const text = await upstream.text();
  return new NextResponse(text, {
    status: upstream.status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": "*",
    },
  });
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization, x-faber-browser-token",
    },
  });
}
