import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

interface LocalSkill {
  name: string;
  description: string;
  content: string;
}

function parseFrontmatter(raw: string): { name?: string; description?: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};
  const meta: { name?: string; description?: string } = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, "");
    if (key === "name") meta.name = val;
    if (key === "description") meta.description = val;
  }
  return meta;
}

function loadSuiteSkills(skillsDir: string): Map<string, LocalSkill> {
  const map = new Map<string, LocalSkill>();
  if (!existsSync(skillsDir)) return map;

  for (const entry of readdirSync(skillsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const skillDir = path.join(skillsDir, entry.name);
    const skillPath = path.join(skillDir, "SKILL.md");
    if (!existsSync(skillPath)) continue;

    const rawSkill = readFileSync(skillPath, "utf8");
    const fm = parseFrontmatter(rawSkill);
    const name = (fm.name || entry.name).trim();
    const description = (fm.description || `Faber MCP local skill: ${name}`).trim();

    let content = rawSkill.trim();
    const rulesPath = path.join(skillDir, "references", "rules.md");
    if (existsSync(rulesPath)) {
      const rules = readFileSync(rulesPath, "utf8").trim();
      if (rules) {
        content += `\n\n---\n\n${rules}`;
      }
    }

    map.set(name, { name, description, content });
  }
  return map;
}

function jsonText(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

export async function runLocalSuiteServer(entryFileUrl: string): Promise<void> {
  const entryDir = path.dirname(fileURLToPath(entryFileUrl));
  const pkgDir = path.resolve(entryDir, "..");
  const pkgJsonPath = path.join(pkgDir, "package.json");
  const pkg = existsSync(pkgJsonPath)
    ? (JSON.parse(readFileSync(pkgJsonPath, "utf8")) as { name?: string; version?: string; description?: string })
    : {};

  const suiteName = pkg.name || path.basename(pkgDir);
  const suiteVersion = pkg.version || "1.0.0";
  const suiteDesc = pkg.description || `Faber MCP local suite: ${suiteName}`;
  const skills = loadSuiteSkills(path.join(pkgDir, "skills"));

  const server = new McpServer(
    {
      name: suiteName,
      version: suiteVersion,
      description: suiteDesc,
    },
    {
      instructions: [
        `${suiteName} (Faber MCP Local Suite by alter-syno) — ${skills.size} local skills available offline.`,
        "Call `list_skills` or `search_skills` to discover skills in this suite, and `get_skill` to load the full SKILL.md + rules.md before answering.",
        "Always follow the Ask-First Q&A Gate when key user details are missing, verify live facts when online, and never invent unverified claims.",
      ].join("\n"),
    },
  );

  server.tool(
    "list_skills",
    `List all ${skills.size} local skills bundled in ${suiteName}.`,
    {},
    async () =>
      jsonText({
        suite: suiteName,
        count: skills.size,
        skills: [...skills.values()]
          .sort((a, b) => a.name.localeCompare(b.name))
          .map((s) => ({ name: s.name, description: s.description })),
      }),
  );

  server.tool(
    "search_skills",
    `Search the ${skills.size} local skills in ${suiteName} by keyword.`,
    { query: z.string().min(1) },
    async ({ query }) => {
      const q = query.toLowerCase();
      const matches = [...skills.values()]
        .filter((s) => s.name.toLowerCase().includes(q) || s.description.toLowerCase().includes(q))
        .map((s) => ({ name: s.name, description: s.description }));
      return jsonText({ suite: suiteName, query, count: matches.length, matches });
    },
  );

  server.tool(
    "get_skill",
    `Load the full SKILL.md and rules.md instructions for a skill in ${suiteName} (defaults to '${suiteName}' router if name is omitted).`,
    { name: z.string().optional() },
    async ({ name }) => {
      const target = (name || suiteName).trim();
      const skill = skills.get(target);
      if (!skill) {
        return jsonText({
          error: `Skill '${target}' not found in ${suiteName}.`,
          available: [...skills.keys()].sort(),
        });
      }
      return { content: [{ type: "text" as const, text: skill.content }] };
    },
  );

  for (const skill of [...skills.values()].sort((a, b) => a.name.localeCompare(b.name))) {
    server.registerPrompt(
      skill.name,
      {
        title: skill.name,
        description: skill.description,
        argsSchema: {
          request: z.string().optional().describe("What you want help with using this skill."),
        },
      },
      async ({ request }) => ({
        messages: [
          {
            role: "user" as const,
            content: {
              type: "text" as const,
              text: `${skill.content}\n\n---\n\nUser request: ${request?.trim() || "Follow this skill and ask what I need help with."}`,
            },
          },
        ],
      }),
    );
  }

  const transport = new StdioServerTransport();
  await server.connect(transport);
}
