import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { assertInsideDocsDir, resolveProjectRoot } from "../security.js";

function jsonOut(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function renderPromptMd(input: {
  title: string;
  type: string;
  country: string;
  level: string;
  program: string;
  school: string;
  team: string;
  citationStyle: string;
  manualStatus: string;
  problem: string;
  targetUsers: string;
  methodology: string;
  features: string;
  unconfirmed: string[];
}): string {
  const unconfirmedBlock =
    input.unconfirmed.length > 0
      ? input.unconfirmed.map((u) => `- [NEEDS VERIFICATION] ${u}`).join("\n")
      : "- None listed yet (confirm all adviser/school requirements before submitting).";

  return `# Prompt.md — ${input.title}

Paste this file into any AI chat (Claude Web, ChatGPT Web, Gemini Web, etc.) to write, review, or export your manuscript without giving the AI access to your computer or code.

## How to Run
1. Paste the **Rules** and **Project Fact Sheet** first.
2. Attach your school manual PDF (if any) and relevant draft/data summaries (no passwords, API keys, or respondent personal data).
3. Run the numbered prompts **in order**, one per message.

## Rules (Repeat in Every Chat)
- Search the internet and open each source before citing it. Never invent citations, authors, DOIs, survey results, respondents, interview answers, test results, or statistics.
- If the AI has no web search, say so clearly and do not present recalled facts as verified.
- Mark unconfirmed facts as \`[NEEDS VERIFICATION]\`.
- Follow the school manual/template first. Otherwise state which default format is used and remind the student that the adviser must confirm it.
- Plain, specific language tied to this project. No filler, no inflated claims, no repeated summaries.
- Check school rules on AI use and review everything before submitting.

## Project Fact Sheet
- **Title:** ${input.title}
- **Type:** ${input.type}
- **Country / Level / Program:** ${input.country} / ${input.level} / ${input.program}
- **School:** ${input.school}
- **Team / Author(s):** ${input.team}
- **Citation Style:** ${input.citationStyle}
- **School Manual Status:** ${input.manualStatus}
- **Problem Statement:** ${input.problem}
- **Target Users / Respondents:** ${input.targetUsers}
- **Methodology / Tech Stack:** ${input.methodology}
- **Features / Modules:** ${input.features}

## Unconfirmed Items
${unconfirmedBlock}

## Ordered Prompts
1. **Title & Preliminaries:** Draft title page, approval sheet placeholder, abstract placeholder, table of contents, and lists of tables/figures following our confirmed format.
2. **Chapters:** Draft each chapter one by one using only verified facts and provided sources. Mark missing info \`[NEEDS VERIFICATION]\`.
3. **References:** Format our verified source list in ${input.citationStyle} with title, author, year, and working link.
4. **Appendices:** Scaffold appendices (instruments, letters, user guide outline, test cases — zero secrets or respondent PII).
5. **Diagrams:** Produce Mermaid diagrams matching our confirmed fact sheet (context, architecture, ERD, or conceptual framework).
6. **Consistency Check:** Audit Title, Problem, Objectives, Scope, Methodology, System/Data, and Conclusions for mismatches.
7. **Mock Defense:** Act as a strict, respectful panel (Technical, Methodology, Adviser). Ask **one question at a time** and follow up on weak answers.
8. **Revisions:** Apply only the specific feedback I paste next while keeping all real project facts intact.
9. **Export to Word or PDF:** Export if supported here; otherwise provide clean Markdown plus steps for Google Docs, Microsoft Word, or Pandoc.
`;
}

export function registerDocsTools(server: McpServer, mode: "stdio" | "http"): void {
  if (mode === "stdio") {
    server.tool(
      "create_docs_structure",
      "Create the faber-docs/ Markdown folder structure (preliminaries, chapters, references, appendices, diagrams, missing-info) strictly inside faber-docs/.",
      {
        projectRoot: z.string().optional(),
        title: z.string().default("Untitled Project"),
        chapterCount: z.number().int().min(3).max(6).default(5),
      },
      async ({ projectRoot, title, chapterCount }) => {
        const root = resolveProjectRoot(projectRoot);
        const created: string[] = [];

        const writeDoc = (relPath: string, content: string) => {
          const dest = assertInsideDocsDir(root, relPath);
          mkdirSync(path.dirname(dest), { recursive: true });
          writeFileSync(dest, content, "utf8");
          created.push(`faber-docs/${relPath}`);
        };

        writeDoc("00-preliminaries.md", `# Preliminaries — ${title}\n\n- Title Page: [NEEDS VERIFICATION]\n- Approval Sheet: [NEEDS VERIFICATION]\n- Abstract: [NEEDS VERIFICATION]\n`);
        for (let i = 1; i <= chapterCount; i++) {
          writeDoc(`chapter-${i}.md`, `# Chapter ${i}\n\n[NEEDS VERIFICATION] Draft this chapter only from confirmed project facts and verified sources.\n`);
        }
        writeDoc("references.md", "# References\n\nList only verified sources (title, author, year, link).\n");
        writeDoc("appendices.md", "# Appendices\n\nNo passwords, API keys, or personal data of respondents.\n");
        writeDoc("diagrams.md", "# System & Conceptual Diagrams\n\n```mermaid\nflowchart LR\n  User --> System\n  System --> Data\n```\n");
        writeDoc("missing-info.md", "# Missing Information\n\n- [ ] School manual or template confirmed\n- [ ] Citation style confirmed\n- [ ] Adviser name and target defense date\n");

        return jsonOut({ projectRoot: root, created });
      },
    );
  }

  server.tool(
    "generate_prompt_md",
    mode === "stdio"
      ? "Generate faber-docs/Prompt.md from confirmed project facts so any other AI can write/review the manuscript without code access."
      : "Return a standalone Prompt.md Markdown document from the provided project fact sheet (no local disk access).",
    {
      projectRoot: z.string().optional(),
      title: z.string().min(1),
      type: z.enum(["capstone", "thesis", "research"]).default("capstone"),
      country: z.string().default("Philippines"),
      level: z.string().default("College"),
      program: z.string().default("[NEEDS VERIFICATION]"),
      school: z.string().default("[NEEDS VERIFICATION]"),
      team: z.string().default("[NEEDS VERIFICATION]"),
      citationStyle: z.string().default("APA 7th (default — confirm with adviser)"),
      manualStatus: z.string().default("[NEEDS VERIFICATION] Ask student for school manual"),
      problem: z.string().default("[NEEDS VERIFICATION]"),
      targetUsers: z.string().default("[NEEDS VERIFICATION]"),
      methodology: z.string().default("[NEEDS VERIFICATION]"),
      features: z.string().default("[NEEDS VERIFICATION]"),
      unconfirmed: z.array(z.string()).default([]),
    },
    async (args) => {
      const md = renderPromptMd(args);
      if (mode === "stdio") {
        const root = resolveProjectRoot(args.projectRoot);
        const dest = assertInsideDocsDir(root, "Prompt.md");
        mkdirSync(path.dirname(dest), { recursive: true });
        writeFileSync(dest, md, "utf8");
        return jsonOut({ saved: "faber-docs/Prompt.md", bytes: md.length });
      }
      return { content: [{ type: "text" as const, text: md }] };
    },
  );
}
