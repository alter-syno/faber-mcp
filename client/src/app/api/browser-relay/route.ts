import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const wsUrl = (process.env.FABER_BROWSER_WS_URL || "").trim();
  if (!wsUrl) {
    return NextResponse.json(
      { ok: false, error: "FABER_BROWSER_WS_URL is not configured." },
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
