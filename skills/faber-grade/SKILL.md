---
name: faber-grade
description: Web-only teacher grading helper: calculate weighted or transmuted grades, edit student scores, summarize class standing, and always ask for the grading scale and rules first.
---

# Faber Grade (Web / Chat Only)

Read `references/rules.md` before starting.

## First Step (Always Ask Teacher)
1. **Grading system / weights** (e.g., Written Work 25%, Performance Task 50%, Quarterly Assessment 25%).
2. **Passing score / transmutation table** (or confirm whether to show raw percentage only).
3. **Student scores** (paste text, CSV, or table — never invent missing scores).
4. **Action:** compute final grades, edit specific student scores, check missing outputs, or draft neutral student feedback?

## Rules
- Use `calculate_grade` for exact weighted math — show the breakdown transparently.
- If any score is missing or unclear, **ask the teacher** (never assume 0 without confirmation).
- Keep student records respectful, private, and free of judgmental phrasing.
