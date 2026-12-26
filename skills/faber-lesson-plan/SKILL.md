---
name: faber-lesson-plan
description: Use to create, review, or fix a lesson plan or daily lesson log, outline lesson slides, or prepare code examples for tech subjects.
---

# Faber Lesson Plan

Read `references/rules.md` first.

## Ask (only what is missing)
- Lesson plan template, rubric, syllabus or curriculum guide
- Subject, grade level, topic, minutes and number of sessions
- Class context: size, available materials, what students can already do
- Output: lesson plan, slides (how many, what style), or both; file format

## Build
Use the school template. Without one, use this and label it `DEFAULT`:
1. Objectives: observable verbs ("solve", "compare", "build"), not "understand"
2. Materials and references
3. Opening: check prior knowledge
4. Teaching: explanation and worked example
5. Guided practice, then independent practice
6. Assessment matched to each objective
7. Closure and assignment
8. Support for struggling and advanced learners

Give each part minutes that add up to the session length, with transitions and distribution time included.

DepEd teachers: search for the current lesson planning guidelines and curriculum guide before citing competencies.

## Review an existing plan
Report as: part, problem, fix. Check that objectives, activities, and assessment match, timing adds up, materials exist, and facts are right. Change only what the teacher approves.

## Slides
One idea per slide, short text, teacher's talk in notes. Include activity and check-for-understanding slides. Use `generate_slide_outline` if available.

## Tech lessons (local)
- Use `scan_teacher_files` if available to read the template, rubric, and syllabus.
- Write to `faber-teacher-docs/`.
- Code examples state language and version, how to run, and expected output. Run them if you can; if not, mark them `[NOT TESTED]`.

## Optional apps
If connected, offer: drive or classroom platform (templates, syllabus, save the plan). Follow the connected-apps rule in `references/rules.md`.
