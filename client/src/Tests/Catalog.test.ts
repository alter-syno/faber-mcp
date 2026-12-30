import { describe, expect, it } from "vitest";
import catalog from "@/data/catalog.json";
import { ALL_AGENTS, type CatalogData } from "@/Types/Catalog";

const data = catalog as CatalogData;

describe("Faber MCP Catalog", () => {
  it("contains 1218 total skills split into 1186 web and 32 local", () => {
    expect(data.counts.totalSkills).toBe(1218);
    expect(data.counts.webSkills).toBe(1186);
    expect(data.counts.localSkills).toBe(32);
    expect(data.skills.filter((s) => s.scope === "web")).toHaveLength(1186);
    expect(data.skills.filter((s) => s.scope === "local")).toHaveLength(32);
  });

  it("contains 158 MCP servers with icon paths", () => {
    expect(data.counts.mcpServers).toBe(158);
    expect(data.servers).toHaveLength(158);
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
