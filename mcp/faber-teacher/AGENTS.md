# Faber Teacher: guide for AI agents

Six skills for teacher paperwork. Each folder in `skills/` is self-contained: `SKILL.md` plus `references/`.

If your app does not load skills automatically: read `skills/faber-teacher/SKILL.md`, then the chosen skill's `SKILL.md`, then references only as it directs. Paths are relative to the skill folder.

Editing: change files in `shared/`, then run `python3 tools/sync_shared.py` (`--check` reports drift).

MCP tools (`scan_teacher_files`, `generate_slide_outline`, `build_activity_sets`, `check_worksheet`, `calculate_grade`, `format_attendance`) come from a separate server and are optional.

`shared/deped-grading.md` covers SY 2026-2027 only. Review it every school year.
