# Faber Teacher

A plain-English MCP server and standalone skills pack built for teachers — lesson plans, code examples for tech classes, slide outlines, weighted grading, Set A/B anti-cheat activities, formal attendance, and worksheet checking.

## Skills Included (6)

| Skill | Local | Web | Purpose |
| :--- | :---: | :---: | :--- |
| `faber-teacher` | Yes | Yes | Router that picks the right teacher skill |
| `faber-lesson-plan` | Yes | Yes | Lesson plans, tech lesson code examples (local), presentation outlines (DOCX/PDF/PPT) |
| `faber-grade` | No | Yes | Grade students, edit scores, compute weighted/final grades |
| `faber-teacher-activity` | No | Yes | Generate activities & quizzes with optional **Set A / Set B** anti-cheat split *(named `faber-teacher-activity` to avoid colliding with `faber-student`'s `faber-activity`)* |
| `faber-attendance` | No | Yes | Formal dated attendance sheet from list/CSV/Excel (asks teacher to confirm P/A/L/E) |
| `faber-check` | No | Yes | Checks student worksheets against answer key; asks teacher whenever unsure |

## Install & Test
```bash
cd mcp/faber-teacher
bun install
bun run build
bun run zip:skills
bun run smoke
```
