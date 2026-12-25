# Faber Student: guide for AI agents

Six skills that help students with academic work. Each folder in `skills/` is self-contained: `SKILL.md` plus `references/`.

## If your app does not load skills automatically
1. Read `skills/faber-student/SKILL.md` to choose a skill.
2. Read that skill's `SKILL.md`.
3. Open reference files only when its Load table or text says to.

Paths in a `SKILL.md` are relative to that skill's folder.

## Editing
- `shared/` is the source of truth. Do not edit copies in `skills/*/references/`.
- After editing: `python3 tools/sync_shared.py`. To check for drift: `python3 tools/sync_shared.py --check`.
- A new shared file must be added to the map in that script.

## MCP
Some skills can use `scan_project`, `read_file_chunk`, and `scan_status` from a separate MCP server. They are optional; without them, use normal file access.
