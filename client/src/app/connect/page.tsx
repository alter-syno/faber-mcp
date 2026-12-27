import { Suspense } from "react";
import type { Metadata } from "next";
import catalog from "@/data/catalog.json";
import type { CatalogData } from "@/Types/Catalog";
import { ConnectClient } from "@/Components/Connect/ConnectClient";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://fabermcp.vercel.app").replace(
  /\/+$/,
  "",
);

export const metadata: Metadata = {
  title: "Connect Faber MCP — Endpoint Guide",
  description:
    "Connect Faber MCP's all-in-one endpoint (60 web skills across Faber Student, Teacher, Work & Gov, and Dev/Web/QA/Design) or install all 72 skills locally for Claude, ChatGPT, Gemini, Cursor, Zed, and Antigravity.",
  alternates: { canonical: "/connect" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/connect`,
    siteName: "Faber MCP",
    title: "Connect Faber MCP — Endpoint Guide",
    description:
      "Paste the Faber MCP URL into Claude Web, ChatGPT Web, Gemini Web, Cursor, Zed, or Antigravity to load all 60 web-accessible skills.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Connect Faber MCP — Endpoint Guide",
    description:
      "Paste the Faber MCP URL into Claude Web, ChatGPT Web, Gemini Web, Cursor, Zed, or Antigravity.",
  },
};

const connectJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Faber MCP Library", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Connect Guide", item: `${SITE_URL}/connect` },
  ],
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(connectJsonLd) }}
      />
      <Suspense fallback={<ConnectClient catalog={catalog as CatalogData} />}>
        <ConnectContent searchParams={searchParams} />
      </Suspense>
    </>
  );
}
