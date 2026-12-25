import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const rulesMd = readFileSync(path.join(rootDir, "shared/rules.md"), "utf8");
const skillsOutDir = path.join(rootDir, "skills");

const SKILLS = [
  {
    name: "faber-teacher",
    description:
      "Router entry point for Faber Teacher — guides teachers to faber-lesson-plan, faber-grade, faber-teacher-activity, faber-attendance, or faber-check.",
    body: `# Faber Teacher (Router)

Read \`references/rules.md\` first. Pick one skill and hand over:

| Teacher needs help with | Skill | Modes |
|---|---|---|
| Lesson plan, syllabus/rubric coding examples, lesson slides | \`faber-lesson-plan\` | Local, Web |
| Grade students, edit scores, compute weighted/final grades | \`faber-grade\` | Web |
| Create activities/quizzes with scoring & optional Set A / Set B | \`faber-teacher-activity\` | Web |
| Formal attendance sheet from list/CSV/Excel | \`faber-attendance\` | Web |
| Check student worksheets against an answer key | \`faber-check\` | Web |

Ask what the teacher is working on and whether they are using Local (files on PC) or Web (chat only).`,
  },
  {
    name: "faber-lesson-plan",
    description:
      "Helps teachers build, review, and fix lesson plans, generate lesson code examples (local tech teachers), and design slide presentations (DOCX/PDF/PPT outline) after asking for rubric, syllabus, slide count, and style.",
    body: `# Faber Lesson Plan

Read \`references/rules.md\` before starting.

## First Step (Always Ask)
Ask for:
1. **Rubric, Lesson Plan template, and Syllabus** (attach files or place them in the project folder).
2. **Subject, grade/year level, topic, and duration** (e.g., 60 minutes, 2 sessions).
3. **Output format:** Lesson Plan (Markdown / DOCX / PDF) and/or Presentation (ask **how many slides** and **slide style**, e.g., minimal, classroom visual, technical code-heavy).

## Local Mode (Tech Teachers)
- Use \`scan_teacher_files\` to inspect attached Rubric, Lesson Plan, and Syllabus files (read-only; never read \`.env*\` or secrets).
- Generate clean lesson Markdown inside \`faber-teacher-docs/\` plus runnable, well-structured **code examples** matching the lesson objectives.

## Web Mode
- Build a new lesson plan from the teacher's description or uploaded files.
- **Review and fix** an existing lesson plan (alignment, timing, clarity, objectives, assessment).
- Generate a presentation outline (\`generate_slide_outline\`) using the teacher's chosen **slide count** and **style**, plus DOCX/PDF export steps.

## Quality & Fact Check
- Verify every factual claim, formula, code snippet, or curriculum competency before finalizing. Mark unverified items \`[NEEDS VERIFICATION]\`.
- Write naturally like a real teacher — no generic filler.`,
  },
  {
    name: "faber-grade",
    description:
      "Web-only teacher grading helper: calculate weighted or transmuted grades, edit student scores, summarize class standing, and always ask for the grading scale and rules first.",
    body: `# Faber Grade (Web / Chat Only)

Read \`references/rules.md\` before starting.

## First Step (Always Ask Teacher)
1. **Grading system / weights** (e.g., Written Work 25%, Performance Task 50%, Quarterly Assessment 25%).
2. **Passing score / transmutation table** (or confirm whether to show raw percentage only).
3. **Student scores** (paste text, CSV, or table — never invent missing scores).
4. **Action:** compute final grades, edit specific student scores, check missing outputs, or draft neutral student feedback?

## Rules
- Use \`calculate_grade\` for exact weighted math — show the breakdown transparently.
- If any score is missing or unclear, **ask the teacher** (never assume 0 without confirmation).
- Keep student records respectful, private, and free of judgmental phrasing.`,
  },
  {
    name: "faber-teacher-activity",
    description:
      "Web-only teacher activity builder: generates classroom activities, quizzes, and performance tasks from lesson content, asks type/structure/scoring first, and supports optional Set A and Set B anti-cheat splits.",
    body: `# Faber Teacher Activity (Web / Chat Only)

Read \`references/rules.md\` before starting.

## First Step (Always Ask Teacher)
1. **Lesson material:** paste text, describe the topic, or upload a lesson file.
2. **Activity type:** multiple choice, identification, true/false, short answer, problem-solving, lab task, or performance task?
3. **Structure & count:** number of items, difficulty, time limit, and sections.
4. **Scoring / rubric:** points per item, total score, or rubric criteria.
5. **Anti-cheat Set A & Set B?** Ask if the teacher wants items shuffled into **Set A** and **Set B** (with matching answer keys!).
6. **Output format:** clean Markdown, DOCX, PDF, or slide outline.

## Rules
- Use \`build_activity_sets\` when Set A / Set B is requested.
- Fact-check every question and answer key. Mark unverified items \`[NEEDS VERIFICATION]\`.
- Write clear, natural instructions students can understand without confusion.`,
  },
  {
    name: "faber-attendance",
    description:
      "Web-only formal attendance helper: accepts a pasted student list, CSV, or Excel table, asks the teacher to confirm Present/Absent/Late/Excused marks, and outputs a formal dated attendance sheet.",
    body: `# Faber Attendance (Web / Chat Only)

Read \`references/rules.md\` before starting.

## Workflow
1. Ask the teacher to paste/upload the **student list** (names, IDs/sections if needed) plus **date**, **subject/section**, and **teacher name**.
2. **Always ask the teacher to mark each student** as **Present (P)**, **Absent (A)**, **Late (L)**, or **Excused (E)** — never assume everyone is present without confirmation.
3. Ask about any **remarks** (e.g., excused letter submitted, late minutes).
4. Use \`format_attendance\` to produce a clean, formal, printable attendance table with totals and percentage present.

## Rules
- Do not invent student names, IDs, dates, or statuses.
- Keep formatting formal, neutral, and ready to paste into Excel, Google Sheets, Word, or PDF.`,
  },
  {
    name: "faber-check",
    description:
      "Web-only worksheet checker: asks for the answer key, activity type, total score, and custom grading rules, checks student answers right/wrong, and always asks the teacher when uncertain.",
    body: `# Faber Check (Web / Chat Only)

Read \`references/rules.md\` before starting.

## First Step (Always Ask Teacher)
1. **Answer key** (paste or attach).
2. **Activity type** (multiple choice, identification, short answer, essay, math/code problem).
3. **Total score / points per item** (and whether partial credit is allowed).
4. **Extra checking rules / notes** (e.g., spelling counts? synonyms accepted? unit required?).
5. **Student worksheet(s)** (pasted text or uploaded file).

## Rules
- Use \`check_worksheet\` for objective items.
- For subjective, blurry, ambiguous, or close-enough answers: **mark \`needs_teacher_review\` and ask the teacher** — never silently guess right or wrong!
- Show a clear item-by-item breakdown (student answer, key, result, reason, points) and final score summary.`,
  },
];

rmSync(skillsOutDir, { recursive: true, force: true });
mkdirSync(skillsOutDir, { recursive: true });

for (const skill of SKILLS) {
  const dir = path.join(skillsOutDir, skill.name);
  const refs = path.join(dir, "references");
  mkdirSync(refs, { recursive: true });
  const md = `---\nname: ${skill.name}\ndescription: ${skill.description}\n---\n\n${skill.body}\n`;
  writeFileSync(path.join(dir, "SKILL.md"), md, "utf8");
  writeFileSync(path.join(refs, "rules.md"), rulesMd, "utf8");
}

console.log(`Built ${SKILLS.length} standalone Faber Teacher skills into ${skillsOutDir}`);
