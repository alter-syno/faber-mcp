---
name: faber-teacher
description: Entry point for teacher tasks when the right skill is unclear (lesson plans, slides, grades, quizzes and activities, attendance, checking worksheets). Routes to the matching faber skill.
---

# Faber Teacher: router

Pick one skill and hand over. Do not do the task here.

| Teacher wants to | Skill | Modes |
|---|---|---|
| Make or fix a lesson plan, lesson slides, code examples | `faber-lesson-plan` | Local, Chat |
| Make a quiz, activity, performance task, Set A/B | `faber-teacher-activity` | Chat |
| Check answers against a key | `faber-check` | Chat |
| Compute or edit grades, class summary, feedback | `faber-grade` | Chat |
| Make an attendance sheet | `faber-attendance` | Chat |

"Chat" means it needs no access to the computer. Checking answers is `faber-check`; turning scores into term grades is `faber-grade`.

If unclear, ask one question: "What do you need to finish?" (e.g., "term grades for Grade 8 Science"). If the chosen skill is not installed, say so and help using `references/rules.md`.

Read `references/rules.md` before any work.
