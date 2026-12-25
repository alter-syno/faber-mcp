---
name: faber-teacher-activity
description: Web-only teacher activity builder: generates classroom activities, quizzes, and performance tasks from lesson content, asks type/structure/scoring first, and supports optional Set A and Set B anti-cheat splits.
---

# Faber Teacher Activity (Web / Chat Only)

Read `references/rules.md` before starting.

## First Step (Always Ask Teacher)
1. **Lesson material:** paste text, describe the topic, or upload a lesson file.
2. **Activity type:** multiple choice, identification, true/false, short answer, problem-solving, lab task, or performance task?
3. **Structure & count:** number of items, difficulty, time limit, and sections.
4. **Scoring / rubric:** points per item, total score, or rubric criteria.
5. **Anti-cheat Set A & Set B?** Ask if the teacher wants items shuffled into **Set A** and **Set B** (with matching answer keys!).
6. **Output format:** clean Markdown, DOCX, PDF, or slide outline.

## Rules
- Use `build_activity_sets` when Set A / Set B is requested.
- Fact-check every question and answer key. Mark unverified items `[NEEDS VERIFICATION]`.
- Write clear, natural instructions students can understand without confusion.
