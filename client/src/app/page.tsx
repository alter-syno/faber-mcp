import catalog from "@/data/catalog.json";
import { LibraryClient } from "@/Components/Library/LibraryClient";
import type { CatalogData } from "@/Types/Catalog";

const MCP_BASE = (
  process.env.NEXT_PUBLIC_MCP_SERVER_URL || "https://fabermcp-jqic.onrender.com"
).replace(/\/+$/, "");

export default function HomePage() {
  const raw = catalog as CatalogData;
  const data: CatalogData = {
    ...raw,
    hubUrl: `${MCP_BASE}/mcp`,
    skillsDirectoryUrl: `${MCP_BASE}/skills`,
    skills: raw.skills.map((s) => ({
      ...s,
      mcpUrl: s.scope === "web" ? `${MCP_BASE}/mcp/${s.name}` : null,
    })),
    servers: raw.servers.map((srv) => ({
      ...srv,
      mcpUrl: srv.scope === "web" ? `${MCP_BASE}/mcp/${srv.name}` : null,
    })),
  };
  return <LibraryClient data={data} />;
}
