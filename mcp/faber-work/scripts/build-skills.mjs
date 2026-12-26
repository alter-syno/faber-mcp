import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const rulesMd = readFileSync(path.join(rootDir, "shared/rules.md"), "utf8");
const skillsOutDir = path.join(rootDir, "skills");

const SKILLS = [
  {
    name: "faber-work",
    description:
      "Entry point router for Faber Work — picks the right skill for resumes, work emails, meetings, reports, SOPs, interviews, spreadsheets, presentations, contracts, invoices, schedules, and government documents.",
    body: `# Faber Work (Router)

Read \`references/rules.md\` first. Pick one skill and hand over:

| Work task | Skill | Modes |
|---|---|---|
| Government memos, orders, transmittals, endorsements, resolutions, accomplishment reports | \`faber-gov\` | Local, Web |
| Resume / CV & cover letter tailoring | \`faber-resume\` | Web |
| Professional emails, replies, follow-ups, announcements | \`faber-email-work\` | Web |
| Meeting agenda, minutes, decisions, owners & deadlines | \`faber-meeting\` | Local, Web |
| Progress reports, executive summaries, proposals | \`faber-report\` | Local, Web |
| SOPs, onboarding guides, checklists, internal wikis | \`faber-sop\` | Local, Web |
| Mock interviews & STAR story coaching | \`faber-interview\` | Web |
| Excel / Google Sheets formulas, CSV cleanup, summaries | \`faber-spreadsheet\` | Local, Web |
| Pitch decks, status slides, speaker notes | \`faber-present\` | Local, Web |
| Contract / job offer plain-English summary & red flags | \`faber-contract\` | Web |
| Freelance / project invoice & payment follow-up | \`faber-invoice\` | Web |
| Task prioritization, daily/weekly schedules & deadlines | \`faber-schedule\` | Web |`,
  },
  {
    name: "faber-gov",
    description:
      "Formats formal government employee documents (Memorandum, Office/Special Order, Transmittal Letter, Endorsement, Notice of Meeting, Accomplishment Report, Resolution, Routing Slip). Asks agency template first, verifies official issuances, never invents memo numbers or laws.",
    body: `# Faber Gov (Government Document Formats)

Read \`references/rules.md\` before starting.

## First Step (Interactive Prompt Fields)
Ask only what is missing:
\`\`\`text
Country / Agency: ______ (e.g., Philippines — DepEd / LGU / DOH / Agency)
Document Type: [ Memorandum / Office Order / Special Order / Transmittal Letter / Indorsement / Notice of Meeting / Accomplishment Report / Resolution / Routing Slip ]
Have Official Letterhead/Template?: [ Yes (upload/paste) / No (use DEFAULT format) ]
Document / Memo No. & Date: ______ (leave blank -> [TO BE ASSIGNED])
Signatory Name & Position: ______
\`\`\`

## Strict Rules
- Agency templates, manuals, and official issuances (e.g., CSC, DBM, COA, DepEd, DILG) override every default.
- Never invent memorandum numbers, Republic Acts, Executive Orders, dates, budget figures, or signatures — use \`[TO BE ASSIGNED]\` or \`[NEEDS VERIFICATION]\`.
- Search official government sources when citing laws or policies. If no web search is available, say so clearly.
- Keep language formal, exact, respectful, and ready to transfer onto agency letterhead.
- Use \`build_gov_document\` when available; export to DOCX/PDF locally if requested.`,
  },
  {
    name: "faber-resume",
    description:
      "Web-only resume, CV, and cover letter tailor. Matches real experience to a target job post without inventing skills, dates, or achievements.",
    body: `# Faber Resume (Web Only)

Read \`references/rules.md\` before starting.

Ask with prompted fields: target role, job posting text, current resume/experience, country format (PH/US/EU), and tone. Never fabricate jobs, metrics, degrees, or skills — ask the user for real numbers instead. Offer ATS-friendly bullet improvements and a concise tailored cover letter.`,
  },
  {
    name: "faber-email-work",
    description:
      "Web-only professional email assistant for drafting, replying to, and polishing workplace emails, follow-ups, escalations, and team announcements.",
    body: `# Faber Email Work (Web Only)

Read \`references/rules.md\` before starting.

Ask with prompted fields: goal (request / update / follow-up / apology / escalation / announcement), recipient role, tone ([ Formal / Neutral / Friendly ]), language ([ English / Filipino / Taglish ]), and key facts. Keep emails concise with a clear subject line and single next action.`,
  },
  {
    name: "faber-meeting",
    description:
      "Turns meeting notes or transcripts into structured agendas, minutes, decisions, action items with owners and due dates (local or web).",
    body: `# Faber Meeting (Local + Web)

Read \`references/rules.md\` before starting.

Ask for meeting title, date, attendees, and raw notes/transcript (or file path in local mode). Never invent decisions, attendees, or deadlines — mark unclear owners/dates \`[TO BE CONFIRMED]\`. Use \`format_meeting_minutes\` when available.`,
  },
  {
    name: "faber-report",
    description:
      "Builds progress reports, weekly/monthly updates, executive summaries, and proposals strictly from real data and notes (local or web).",
    body: `# Faber Report (Local + Web)

Read \`references/rules.md\` before starting.

Ask report type ([ Weekly Update / Monthly / Accomplishment / Executive Summary / Proposal ]), audience, time period, and source data. Never invent KPIs, percentages, or budgets; mark missing numbers \`[NEEDS VERIFICATION]\`. Lead with key outcomes, blockers, and next steps.`,
  },
  {
    name: "faber-sop",
    description:
      "Creates step-by-step Standard Operating Procedures (SOPs), onboarding guides, checklists, and internal wiki docs from workflows or existing files.",
    body: `# Faber SOP (Local + Web)

Read \`references/rules.md\` before starting.

Ask process name, who performs it, tools used, prerequisites, and existing rough steps/docs. Structure output with Purpose, Scope, Roles, Prerequisites, numbered Step-by-Step Instructions (one verb per step), Exceptions/Escalation, and Review Date.`,
  },
  {
    name: "faber-interview",
    description:
      "Web-only mock interview coach: asks one question at a time for your target role, gives concrete feedback, and tightens real STAR stories.",
    body: `# Faber Interview (Web Only)

Read \`references/rules.md\` before starting.

Ask target role, company/industry, experience level, and interview type ([ HR / Behavioral / Technical / Panel ]). Ask **one question at a time**, wait for the answer, then give honest, specific feedback and help shape the user's *real* experience using STAR (Situation, Task, Action, Result).`,
  },
  {
    name: "faber-spreadsheet",
    description:
      "Builds and explains Excel & Google Sheets formulas, cleans pasted CSV/table data, and summarizes real datasets without inventing missing values.",
    body: `# Faber Spreadsheet (Local + Web)

Read \`references/rules.md\` before starting.

Ask platform ([ Excel / Google Sheets / CSV ]), column headers, exact goal, and sample rows (remove sensitive/personal data). Explain each formula in plain English, flag blank/duplicate/malformed values clearly, and never fill in invented numbers.`,
  },
  {
    name: "faber-present",
    description:
      "Structures pitch decks, status presentations, and speaker notes — asks slide count, audience, goal, and style first.",
    body: `# Faber Present (Local + Web)

Read \`references/rules.md\` before starting.

Ask topic, audience, slide count, style ([ Minimal Executive / Visual / Technical / Government Briefing ]), and key data. Output slide-by-slide title, bullet points (short & scannable), suggested visual, and concise speaker notes.`,
  },
  {
    name: "faber-contract",
    description:
      "Web-only plain-English summary and red-flag checklist for contracts, NDAs, and job offers. Always includes a clear 'not legal advice' notice.",
    body: `# Faber Contract (Web Only)

Read \`references/rules.md\` before starting.

**Always state clearly:** this is a plain-English review helper, **not legal advice** — consult a qualified lawyer before signing binding agreements. Summarize key obligations, payment/compensation, termination, IP/confidentiality, renewal/penalties, and missing/ambiguous clauses to ask about.`,
  },
  {
    name: "faber-invoice",
    description:
      "Web-only invoice builder and payment follow-up drafter. Computes exact subtotal, discount, tax, and total from user-provided line items.",
    body: `# Faber Invoice (Web Only)

Read \`references/rules.md\` before starting.

Ask seller/client details (no sensitive bank passwords/keys), invoice number, date, due date, currency, line items, discount, and tax rate. Use \`generate_invoice_md\` for exact math — never invent rates or totals. Also offer polite payment follow-up email drafts.`,
  },
  {
    name: "faber-schedule",
    description:
      "Web-only task prioritization and work schedule planner. Groups tasks into High/Medium/Low priority blocks with realistic deadlines.",
    body: `# Faber Schedule (Web Only)

Read \`references/rules.md\` before starting.

Ask task list, deadlines, available hours per day, and fixed meetings/constraints. Use \`build_task_schedule\` to organize clear priority blocks, flag overloaded days honestly, and let the user adjust before finalizing.`,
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

console.log(`Built ${SKILLS.length} standalone Faber Work skills into ${skillsOutDir}`);
