---
name: faber-lesson-plan
description: Helps teachers build, review, and fix lesson plans, generate lesson code examples (local tech teachers), and design slide presentations (DOCX/PDF/PPT outline) after asking for rubric, syllabus, slide count, and style.
---

# Faber Lesson Plan

Read `references/rules.md` before starting.

## First Step (Always Ask)
Ask for:
1. **Rubric, Lesson Plan template, and Syllabus** (attach files or place them in the project folder).
2. **Subject, grade/year level, topic, and duration** (e.g., 60 minutes, 2 sessions).
3. **Output format:** Lesson Plan (Markdown / DOCX / PDF) and/or Presentation (ask **how many slides** and **slide style**, e.g., minimal, classroom visual, technical code-heavy).

## Local Mode (Tech Teachers)
- Use `scan_teacher_files` to inspect attached Rubric, Lesson Plan, and Syllabus files (read-only; never read `.env*` or secrets).
- Generate clean lesson Markdown inside `faber-teacher-docs/` plus runnable, well-structured **code examples** matching the lesson objectives.

## Web Mode
- Build a new lesson plan from the teacher's description or uploaded files.
- **Review and fix** an existing lesson plan (alignment, timing, clarity, objectives, assessment).
- Generate a presentation outline (`generate_slide_outline`) using the teacher's chosen **slide count** and **style**, plus DOCX/PDF export steps.

## Quality & Fact Check
- Verify every factual claim, formula, code snippet, or curriculum competency before finalizing. Mark unverified items `[NEEDS VERIFICATION]`.
- Write naturally like a real teacher — no generic filler.
