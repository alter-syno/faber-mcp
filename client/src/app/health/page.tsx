import type { Metadata } from "next";
import { HealthClient } from "@/Components/Health/HealthClient";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://fabermcp.vercel.app").replace(
  /\/+$/,
  "",
);

export const metadata: Metadata = {
  title: "Service Status & Usage",
  description:
    "Check live availability, total anonymous uses, popular skills, and supported AI apps for Faber MCP (154 MCP & suite packages · 1,174 skills by alter-syno).",
  alternates: { canonical: "/health" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/health`,
    siteName: "Faber MCP",
    title: "Service Status & Usage | Faber MCP",
    description:
      "Live status and privacy-first anonymous usage counts for Faber MCP.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Service Status & Usage | Faber MCP",
    description:
      "Live status and privacy-first anonymous usage counts for Faber MCP.",
  },
};

const healthJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Faber MCP Library", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Service Status", item: `${SITE_URL}/health` },
  ],
};

export default function HealthPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(healthJsonLd) }}
      />
      <HealthClient />
    </>
  );
}
