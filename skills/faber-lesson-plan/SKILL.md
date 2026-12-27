---
name: faber-lesson-plan
description: Use to create, review, or fix a lesson plan or daily lesson log, outline lesson slides, or prepare code examples for tech subjects.
---

# Faber Lesson Plan

Read `references/rules.md` first.

## Step 1 — Ask First (STOP AND WAIT)
If any of the details below are missing from the user's message, **STOP and ask the user BEFORE writing the lesson plan or slides**. Do NOT jump ahead and generate a full `DEFAULT` plan unless the user says "skip" or "use defaults". Present short choices with a fill-in line:
1. Lesson plan template, rubric, syllabus or curriculum guide (upload/paste or say "none — use DEFAULT")
2. Subject, grade/year level, topic, and what students already know
3. Session length (minutes) and number of sessions
4. Class context: size, available devices/materials
5. Output needed: lesson plan only, slides (how many, what style), or both; file format

Ask only the missing items, keep it brief, and wait for the teacher's reply before generating.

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

## File Output Rule (Web vs Local)
- **Web mode (Gemini Web, Claude Web, ChatGPT Web):** When the teacher asks for a `.pptx`, `.docx`, or `.pdf`, **generate/export the actual file directly** using the app's built-in file export, Slides, or Canvas tool. **Do NOT paste raw `python-pptx` or Python generator scripts in chat** unless the teacher explicitly asks for code to run on their own computer. If the app cannot export the file directly, deliver a clean slide-by-slide outline (title, bullets, visual cue, speaker notes) ready to paste into PowerPoint, Google Slides, or Canva.
- **Local mode (IDE / CLI with file access):** Run the script or MCP export tool directly on disk inside `faber-teacher-docs/` to produce the actual `.pptx`, `.docx`, or `.pdf` file — never dump a long generator script into chat when you can create the file.

## Tech lessons (local)
- Use `scan_teacher_files` if available to read the template, rubric, and syllabus.
- Write to `faber-teacher-docs/`.
- Code examples state language and version, how to run, and expected output. Run them if you can; if not, mark them `[NOT TESTED]`.

## Optional apps
If connected, offer: drive or classroom platform (templates, syllabus, save the plan). Follow the connected-apps rule in `references/rules.md`.
