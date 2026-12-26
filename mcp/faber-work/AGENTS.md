# Faber Work: guide for AI agents

Thirteen workplace skills. Each folder in `skills/` is self-contained: `SKILL.md` plus `references/`.

If your app does not load skills automatically: read `skills/faber-work/SKILL.md`, then the chosen skill, then references as directed. Paths are relative to the skill folder.

Editing: change `shared/`, then run `python3 tools/sync_shared.py` (`--check` reports drift).

MCP tools (`build_gov_document`, `format_meeting_minutes`, `generate_invoice_md`, `build_task_schedule`) come from a separate server and are optional.
