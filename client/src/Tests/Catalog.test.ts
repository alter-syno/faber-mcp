import { describe, expect, it } from "vitest";
import catalog from "@/data/catalog.json";
import { ALL_AGENTS, type CatalogData } from "@/Types/Catalog";

const data = catalog as CatalogData;

describe("Faber MCP Catalog", () => {
  it("contains 981 total skills split into 955 web and 26 local", () => {
    expect(data.counts.totalSkills).toBe(981);
    expect(data.counts.webSkills).toBe(955);
    expect(data.counts.localSkills).toBe(26);
    expect(data.skills.filter((s) => s.scope === "web")).toHaveLength(955);
    expect(data.skills.filter((s) => s.scope === "local")).toHaveLength(26);
  });

  it("contains 131 MCP servers with icon paths", () => {
    expect(data.counts.mcpServers).toBe(131);
    expect(data.servers).toHaveLength(131);
    for (const srv of data.servers) {
      expect(srv.icon.startsWith("/")).toBe(true);
    }
  });

  it("has real descriptions for every skill (no generic fallback)", () => {
    for (const skill of data.skills) {
      expect(skill.description.length).toBeGreaterThan(15);
      expect(skill.description).not.toBe("Faber MCP skill guide.");
    }
  });

  it("excludes local-only skills from web MCP endpoints", () => {
    const localSkills = data.skills.filter((s) => s.scope === "local");
    for (const s of localSkills) {
      expect(s.mcpUrl).toBeNull();
      expect(s.zipUrl).toBeNull();
    }
  });

  it("lists all 14 supported local AI agents with icons", () => {
    expect(ALL_AGENTS).toHaveLength(14);
    for (const agent of ALL_AGENTS) {
      expect(agent.icon.startsWith("/icons/agents/")).toBe(true);
    }
  });
});
