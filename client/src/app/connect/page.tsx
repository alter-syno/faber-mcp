import { Suspense } from "react";
import type { Metadata } from "next";
import catalog from "@/data/catalog.json";
import type { CatalogData } from "@/Types/Catalog";
import { ConnectClient } from "@/Components/Connect/ConnectClient";

export const metadata: Metadata = {
  title: "Connect Faber MCP — Endpoint Guide",
  description:
    "Paste the Faber MCP endpoint into Claude Web, ChatGPT Web, Gemini Web, Cursor, Antigravity, Zed, or any MCP-compatible AI agent.",
};

async function ConnectContent({
  searchParams,
}: {
  searchParams: Promise<{ skill?: string }>;
}) {
  const { skill } = await searchParams;
  return <ConnectClient catalog={catalog as CatalogData} skillName={skill} />;
}

export default function ConnectPage({
  searchParams,
}: {
  searchParams: Promise<{ skill?: string }>;
}) {
  return (
    <Suspense fallback={<ConnectClient catalog={catalog as CatalogData} />}>
      <ConnectContent searchParams={searchParams} />
    </Suspense>
  );
}
