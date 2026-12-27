import type { Metadata } from "next";
import catalog from "@/data/catalog.json";
import type { CatalogData } from "@/Types/Catalog";
import { ConnectClient } from "@/Components/Connect/ConnectClient";

export const metadata: Metadata = {
  title: "Connect Faber MCP — Endpoint Guide",
  description:
    "Paste the Faber MCP endpoint into Claude Web, ChatGPT Web, Gemini Web, Cursor, Antigravity, Zed, or any MCP-compatible AI agent.",
};

export default async function ConnectPage({
  searchParams,
}: {
  searchParams: Promise<{ skill?: string }>;
}) {
  const { skill } = await searchParams;
  return <ConnectClient catalog={catalog as CatalogData} skillName={skill} />;
}
