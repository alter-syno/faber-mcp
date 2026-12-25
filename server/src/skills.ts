import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export interface SkillMeta {
  name: string;
  description: string;
  filePath: string;
  content: string;
}

function extractDescription(markdown: string): string {
  const fm = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (fm) {
    const descLine = fm[1].match(/^description:\s*(.+)$/m);
    if (descLine) return descLine[1].trim().replace(/^["']|["']$/g, "");
  }
  const firstPara = markdown.split(/\r?\n/).find((l) => l.trim() && !l.startsWith("#") && !l.startsWith("---"));
  return firstPara ? firstPara.trim().slice(0, 180) : "Faber MCP skill guide.";
}

export function loadAllSkills(skillsDir: string): Map<string, SkillMeta> {
  const map = new Map<string, SkillMeta>();
  if (!existsSync(skillsDir)) return map;
  for (const entry of readdirSync(skillsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const skillFile = path.join(skillsDir, entry.name, "SKILL.md");
    if (!existsSync(skillFile)) continue;
    const content = readFileSync(skillFile, "utf8");
    map.set(entry.name, {
      name: entry.name,
      description: extractDescription(content),
      filePath: skillFile,
      content,
    });
  }
  return map;
}
