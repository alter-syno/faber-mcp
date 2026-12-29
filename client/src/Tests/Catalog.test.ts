import { describe, expect, it } from "vitest";
import catalog from "@/data/catalog.json";
import { ALL_AGENTS, type CatalogData } from "@/Types/Catalog";

const data = catalog as CatalogData;

describe("Faber MCP Catalog", () => {
  it("contains 494 total skills split into 482 web and 12 local", () => {
    expect(data.counts.totalSkills).toBe(494);
    expect(data.counts.webSkills).toBe(482);
    expect(data.counts.localSkills).toBe(12);
    expect(data.skills.filter((s) => s.scope === "web")).toHaveLength(482);
    expect(data.skills.filter((s) => s.scope === "local")).toHaveLength(12);
  });

  it("contains 74 MCP servers with icon paths", () => {
    expect(data.counts.mcpServers).toBe(74);
    expect(data.servers).toHaveLength(74);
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
