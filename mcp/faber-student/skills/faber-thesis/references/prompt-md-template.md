# Prompt.md Template (Standalone Handoff for Any AI)

Paste this file into any AI chat (Claude Web, ChatGPT Web, Gemini Web, etc.) to produce your manuscript, diagrams, consistency check, mock defense, or Word/PDF export **without needing access to your computer or code**.

## How to Use This File
1. Start a new chat and paste the **Rules** and **Project Fact Sheet** first.
2. Attach any relevant draft, data summary, or school manual PDF (remove secrets and respondent personal data first).
3. Run the numbered prompts **in order** — one prompt per message.
4. Review and confirm every `[NEEDS VERIFICATION]` item before submitting.

## Non-Negotiable Rules
- Never invent citations, authors, DOIs, survey results, respondents, interview answers, test results, or statistics.
- Search the internet and open each source before citing it. If you have no web search, state that clearly.
- Mark unconfirmed facts as `[NEEDS VERIFICATION]`.
- Follow the school manual/template first. Otherwise state which default format you are using and note that the adviser must confirm it.
- Plain, specific language only. No filler, no inflated claims, no repeated summaries.
- Never include passwords, API keys, `.env` values, or personal data of respondents.

## Project Fact Sheet
- **Title:** {{TITLE}}
- **Project Type:** {{TYPE}}
- **Country / Level / Program:** {{COUNTRY}} / {{LEVEL}} / {{PROGRAM}}
- **School:** {{SCHOOL}}
- **Team / Author(s):** {{TEAM}}
- **Citation Style:** {{CITATION_STYLE}}
- **School Manual Confirmed:** {{MANUAL_STATUS}}
- **Problem Statement:** {{PROBLEM}}
- **Target Users / Respondents:** {{TARGET_USERS}}
- **Tech Stack / Methodology:** {{METHODOLOGY}}
- **Key Features / Modules:** {{FEATURES}}
- **Unconfirmed Items (`[NEEDS VERIFICATION]`):** {{UNCONFIRMED}}

## Ordered Prompts

### 1. Title Page & Preliminaries
"Using the Project Fact Sheet above, draft the title page, approval sheet placeholder, abstract placeholder, table of contents, list of tables, and list of figures following our confirmed school format. Mark missing adviser/panel names and dates as `[NEEDS VERIFICATION]`."

### 2. Chapter by Chapter
"Draft **Chapter {{N}}** using ONLY verified facts from the Project Fact Sheet and sources I provide. Do not invent data, respondents, or citations. List every source with title, author, year, and URL, and mark gaps as `[NEEDS VERIFICATION]`."

### 3. References
"Format our verified source list in **{{CITATION_STYLE}}**. Flag any entry missing an author, year, page, DOI, or working URL as `[NEEDS VERIFICATION]`."

### 4. Appendices
"List and scaffold the appendices (instruments, letters, user manual outline, test cases, raw data placeholders — NO passwords, keys, or personal data of respondents)."

### 5. System / Conceptual Diagrams
"Generate clean Mermaid diagrams matching our confirmed fact sheet (e.g., Context Diagram, System Architecture, ERD / Data Flow, or Conceptual Framework / IPO)."

### 6. Consistency Check
"Audit every chapter against our Title, Problem, Objectives, Scope, Methodology, System/Data, and Conclusions. List each mismatch with severity (`Critical`, `Major`, `Minor`), exact section, why a panelist would flag it, and how to fix it."

### 7. Strict Mock Defense
"Act as a strict but respectful defense panel (Technical, Methodology, and Adviser viewpoints). Ask **one question at a time** and follow up on weak or vague answers."

### 8. Revisions
"Apply only the specific revisions I paste below. Keep my project's real facts intact and mark any newly needed evidence as `[NEEDS VERIFICATION]`."

### 9. Export to Word or PDF
"Produce clean, structured Markdown (or generate `.docx`/`.pdf` if this app supports file downloads). If file export is unavailable here, give plain step-by-step instructions to convert via Google Docs, Microsoft Word, or Pandoc."
