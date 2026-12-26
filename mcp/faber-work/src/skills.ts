import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export interface WorkSkill {
  name: string;
  description: string;
  content: string;
}

function extractDescription(md: string): string {
  const clean = md.replace(/^\uFEFF/, "");
  const fm = clean.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (fm) {
    const m = fm[1].match(/^description:\s*(.+)$/m);
    if (m) return m[1].trim().replace(/^["']|["']$/g, "");
  }
  return "Faber Work skill.";
}

export function loadWorkSkills(): Map<string, WorkSkill> {
  const skillsDir = path.resolve(__dirname, "../skills");
  const map = new Map<string, WorkSkill>();
  if (!existsSync(skillsDir)) return map;
  for (const entry of readdirSync(skillsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const skillPath = path.join(skillsDir, entry.name, "SKILL.md");
    if (!existsSync(skillPath)) continue;
    const content = readFileSync(skillPath, "utf8");
    map.set(entry.name, { name: entry.name, description: extractDescription(content), content });
  }
  return map;
}
