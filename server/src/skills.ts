import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

export interface SkillMeta {
  name: string;
  description: string;
  filePath: string;
  content: string;
}

/**
 * Skills that require direct access to the user's local PC folders, local daemons,
 * local databases, ports, Docker, logs, Mailpit, or .env files.
 * Excluded from the remote web MCP gateway (outside web chat scope).
 */
export const LOCAL_ONLY_SKILLS = new Set<string>([
  "faber-api",
  "faber-ast",
  "faber-backup",
  "faber-bench-db",
  "faber-cert",
  "faber-cron",
  "faber-deps",
  "faber-diff",
  "faber-docker",
  "faber-env",
  "faber-fonts",
  "faber-git",
  "faber-i18n",
  "faber-logs",
  "faber-mail",
  "faber-media",
  "faber-migrate",
  "faber-mock",
  "faber-nosql",
  "faber-openapi",
  "faber-perf",
  "faber-ports",
  "faber-regex",
  "faber-run-dev",
  "faber-scaffold",
  "faber-schema",
  "faber-seed",
  "faber-sql",
  "faber-ssh",
  "faber-sysinfo",
  "faber-test",
  "secret-injector",
]);

function extractDescription(markdown: string): string {
  const fm = markdown.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (fm) {
    const descLine = fm[1].match(/^description:\s*(.+)$/m);
    if (descLine) return descLine[1].trim().replace(/^["']|["']$/g, "");
  }
  const firstPara = markdown.split(/\r?\n/).find((l) => l.trim() && !l.startsWith("#") && !l.startsWith("---"));
  return firstPara ? firstPara.trim().slice(0, 180) : "Faber MCP skill guide.";
}

export function loadAllSkills(skillsDir: string, options: { webOnly?: boolean } = {}): Map<string, SkillMeta> {
  const webOnly = options.webOnly ?? true;
  const map = new Map<string, SkillMeta>();
  if (!existsSync(skillsDir)) return map;
  for (const entry of readdirSync(skillsDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    if (webOnly && LOCAL_ONLY_SKILLS.has(entry.name)) continue;
    const skillFile = path.join(skillsDir, entry.name, "SKILL.md");
    if (!existsSync(skillFile)) continue;
    let content = readFileSync(skillFile, "utf8");
    const rulesFile = path.join(skillsDir, entry.name, "references", "rules.md");
    if (existsSync(rulesFile)) {
      const rules = readFileSync(rulesFile, "utf8").trim();
      if (rules) {
        content = `${content.trimEnd()}\n\n---\n\n<!-- Embedded from references/rules.md -->\n${rules}\n`;
      }
    }
    const globalGate = [
      "> **Mandatory Interactive Ask-First Gate (All Faber Skills & Agents):**",
      "> Whenever you have questions or key details are missing (level/audience, template/format, length/scope, style, stack, or data), **STOP and ask the user FIRST** before generating a full draft or final output (unless the user says \"skip\" or \"use defaults\", or is continuing an active chat like \"Can you make this too?\" / \"And this too\").",
      "> Use **native clickable interactive choice widgets** when supported; on plain-chat hosts (like Gemini Web), present clean structured numbered questions with **`A / B / C / D` choices + `Optional custom input: ____`**.",
    ].join("\n");
    content = `${globalGate}\n\n${content}`;
    map.set(entry.name, {
      name: entry.name,
      description: extractDescription(content),
      filePath: skillFile,
      content,
    });
  }
  return map;
}
