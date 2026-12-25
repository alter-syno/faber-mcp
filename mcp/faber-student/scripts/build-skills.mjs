import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const sharedDir = path.join(rootDir, "shared");
const skillsOutDir = path.join(rootDir, "skills");

const rulesMd = readFileSync(path.join(sharedDir, "rules.md"), "utf8");
const promptTemplateMd = readFileSync(path.join(sharedDir, "prompt-md-template.md"), "utf8");
const panelistMd = readFileSync(path.join(sharedDir, "panelist-rubric.md"), "utf8");

const SKILLS = [
  {
    name: "faber-student",
    description:
      "Bundle entry point that routes students (Philippines and elsewhere) to faber-capstone, faber-thesis, faber-research, faber-essay, or faber-activity based on their task and local/web mode.",
    includePromptTemplate: false,
    includePanelist: false,
    body: `# Faber Student (Router)

Welcome! Ask a few simple questions to pick the right skill:
1. What are you working on?
   - **Capstone / software project manuscript** -> use \`faber-capstone\`
   - **College or graduate thesis (any field)** -> use \`faber-thesis\`
   - **Senior High School research (PR1 / PR2 / Strengthened SHS)** -> use \`faber-research\`
   - **Essay or reaction paper** -> use \`faber-essay\` (web/chat)
   - **Assignment, activity, quiz review, or performance task** -> use \`faber-activity\` (web/chat)
2. Are you running **locally** (can read project files) or on the **web** (chat only)?
   - \`faber-capstone\`, \`faber-thesis\`, \`faber-research\`: Local + Web
   - \`faber-essay\`, \`faber-activity\`: Web (chat only)

Always follow \`references/rules.md\`. Keep questions short, give an example answer for each, and accept "I don't know".`,
  },
  {
    name: "faber-capstone",
    description:
      "Helps students build, scan, document, review, and defend capstone projects (local full code scan + manifest + faber-docs/ + Prompt.md, web ideation/review, and strict panelist mode).",
    includePromptTemplate: true,
    includePanelist: true,
    body: `# Faber Capstone

Read \`references/rules.md\`, \`references/panelist-rubric.md\`, and \`references/prompt-md-template.md\` before starting.

## Local Mode (can read project files)
1. Ask a few simple questions (with example answers): project title, program, school, team, problem solved, target users, project stage, country, citation style, and whether they have a school manual.
2. Run a **full code scan** using the MCP tools when available (\`scan_project\`, \`read_file_chunk\`, \`scan_status\`):
   - First list every file and save \`faber-docs/scan/manifest.md\` (path, line count, status, lines read).
   - Read every source, config, schema, and doc file from line 1 to the last line (chunk large files consecutively until EOF).
   - Skip dependencies, build output, binaries, and secrets (\`.env*\`, keys, credentials). Record every skipped item and why. Never copy a secret.
   - Scan is complete **only** when every file is \`read\` or \`skipped\`. Never describe unread code.
3. Ask plain-language questions about what code cannot show (why the project exists, who was interviewed, how it was tested).
4. If the user says **"I don't know"**, scan phase by phase and propose answers with **file path and line number** as evidence for the user to confirm:
   - Phase 1: structure and technology used
   - Phase 2: database and data flow
   - Phase 3: features and user roles
   - Phase 4: logic of each module, line by line
   - Phase 5: security, errors, and testing
   - Phase 6: gaps between the code and the claimed objectives
5. Create \`faber-docs/\` with one Markdown file per part: preliminaries, each chapter, references, appendices, Mermaid system diagrams, and missing-information list.
6. Generate \`faber-docs/Prompt.md\` from \`references/prompt-md-template.md\`.

## Web Mode (chat only)
- Suggest capstone ideas tailored to program, interests, skills, budget, and timeline. Search for similar existing systems and honestly explain how each idea differs.
- Build an outline or draft from confirmed answers.
- Review and revise an uploaded manuscript or project zip; clearly report which files could not be opened.
- Accept a pasted/uploaded \`Prompt.md\` from local mode and follow it in order.
- Export to Word/PDF if the app supports file downloads; otherwise give clean Markdown and simple conversion steps (Google Docs, Word, or Pandoc).

## Panelist Mode (strict)
Follow \`references/panelist-rubric.md\`: technical, research/methodology, and adviser viewpoints; check full alignment; give severity, source, reason, and fix; run mock defense **one question at a time** with follow-ups.`,
  },
  {
    name: "faber-thesis",
    description:
      "Guides college and graduate students through theses in any field (business, education, nursing, social science, IT) with local/web/panelist workflows, Philippine default format, and Prompt.md handoff.",
    includePromptTemplate: true,
    includePanelist: true,
    body: `# Faber Thesis

Read \`references/rules.md\`, \`references/panelist-rubric.md\`, and \`references/prompt-md-template.md\` before starting.

- Works for **any field** (business, education, nursing, social science, engineering, IT, and more).
- **Philippine format by default** unless the user names another country. Always ask for the school manual first.
- Help with research questions, related literature (verified sources only), methodology, sampling, instruments, ethics, and data analysis.
- **Analyze only data the user actually provides** — never invent survey responses, interviews, p-values, or statistics.
- **Local mode:** scans drafts, data files, questionnaires, or code inside the project root via \`scan_project\` + \`read_file_chunk\` + \`scan_status\`, builds \`faber-docs/\` and \`faber-docs/Prompt.md\`.
- **Web mode:** ideation, outline/draft from user answers, manuscript review, \`Prompt.md\` handoff, Word/PDF export or conversion steps.
- **Panelist mode:** follow \`references/panelist-rubric.md\`.`,
  },
  {
    name: "faber-research",
    description:
      "Guides Senior High School students in Practical Research 1 (qualitative), Practical Research 2 (quantitative), and Strengthened SHS research (SY 2026-2027+) with DepEd verification and SHS-level explanations.",
    includePromptTemplate: true,
    includePanelist: true,
    body: `# Faber Research (Senior High School)

Read \`references/rules.md\`, \`references/panelist-rubric.md\`, and \`references/prompt-md-template.md\` before starting.

## First Step (Mandatory)
Ask for:
1. **Grade level** (e.g., Grade 11 or Grade 12)
2. **School year** (e.g., SY 2026-2027)
3. **Exact subject name** (e.g., Practical Research 1, Practical Research 2, or an elective cluster research subject)
4. School manual/template (if any) and topic/strand

**Verify the current DepEd curriculum** before assuming a subject or format — the **Strengthened SHS curriculum applies to Grade 11 starting SY 2026-2027** (consolidating core subjects and integrating research into elective clusters). If you have no web search, tell the student and ask them to confirm their teacher's syllabus.

## Style & Workflow
- Explain concepts at a **senior high school level** with short, clear examples.
- Supports both **qualitative** and **quantitative** research, technical or non-technical.
- Uses the same Local (\`faber-docs/\`, manifest, \`Prompt.md\`), Web, and Panelist workflows where they apply.`,
  },
  {
    name: "faber-essay",
    description:
      "Web-only essay assistant for English, Filipino, or Taglish essays, reaction papers, and position papers. Outlines first, matches student voice, and checks factual claims.",
    includePromptTemplate: false,
    includePanelist: false,
    body: `# Faber Essay (Web / Chat Only)

Read \`references/rules.md\` before starting.

## Ask First (a few at a time, with examples)
- **Topic** (e.g., "Impact of social media on student study habits")
- **Type of essay** (e.g., argumentative, reflective, persuasive, reaction paper)
- **Word count** (e.g., 500–750 words)
- **Language** (English, Filipino, or Taglish)
- **Rubric** (paste criteria if available)
- **Your own stand / main idea** (what do *you* actually think?)
- **Optional writing sample** (to match your natural voice)

## Workflow
1. Offer a clear **outline first** (thesis statement + paragraph plan). Wait for confirmation.
2. Draft or give concrete feedback on the student's existing draft.
3. Match the student's tone/voice when a writing sample is provided — never sound inflated or robotic.
4. Check every factual claim against opened web sources; mark unverified claims \`[NEEDS VERIFICATION]\`.
5. Remind the student to check school AI-use rules and edit/understand the final essay.`,
  },
  {
    name: "faber-activity",
    description:
      "Web-only helper for assignments, activities, quiz review, and performance tasks. Teaches step by step, builds practice quizzes, and refuses live quiz or exam answers.",
    includePromptTemplate: false,
    includePanelist: false,
    body: `# Faber Activity (Web / Chat Only)

Read \`references/rules.md\` before starting.

## Academic Integrity Gate
- **Do NOT supply answers for a quiz or exam that is being taken right now.**
- If the student asks for live exam answers, politely explain you can help review concepts *after* the exam or practice with similar sample problems instead.

## Ask First (with simple examples)
- **Instructions** (paste the exact prompt/question)
- **Subject** (e.g., General Mathematics, Science, Oral Communication)
- **Grade / year level** (e.g., Grade 11, 2nd Year College)
- **Rubric** (if it is a performance task or graded output)

## How to Help
- **Assignments & activities:** explain each step clearly so the student learns how to solve similar problems on their own next time.
- **Quiz review:** generate fresh practice questions (multiple choice, short answer, or problem-solving) and reveal answers/explanations **after** the student tries.
- **Performance tasks:** break the rubric into a simple checklist and concrete drafting guide.`,
  },
];

rmSync(skillsOutDir, { recursive: true, force: true });
mkdirSync(skillsOutDir, { recursive: true });

for (const skill of SKILLS) {
  const dir = path.join(skillsOutDir, skill.name);
  const refs = path.join(dir, "references");
  mkdirSync(refs, { recursive: true });

  const skillMd = `---\nname: ${skill.name}\ndescription: ${skill.description}\n---\n\n${skill.body}\n`;
  writeFileSync(path.join(dir, "SKILL.md"), skillMd, "utf8");
  writeFileSync(path.join(refs, "rules.md"), rulesMd, "utf8");
  if (skill.includePromptTemplate) {
    writeFileSync(path.join(refs, "prompt-md-template.md"), promptTemplateMd, "utf8");
  }
  if (skill.includePanelist) {
    writeFileSync(path.join(refs, "panelist-rubric.md"), panelistMd, "utf8");
  }
}

console.log(`Built ${SKILLS.length} standalone Faber Student skills into ${skillsOutDir}`);
