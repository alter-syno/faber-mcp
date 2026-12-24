---
name: faber-documentation
description: Generate or edit crisp, structured, anti-slop README.md and project documentation (with icons/logos, setup instructions, guides, tables, and credits) using the faber-documentation MCP server. Always creates documentation_plan.md first, waits for user approval, applies the docs, and auto-deletes documentation_plan.md afterward.
---

# Faber Documentation — Agent Skill Guide

Use `faber-documentation` whenever the user asks to create, rewrite, or upgrade `README.md` or project documentation.

## Mandatory 4-Step Approval Workflow
1. **Scan first (`doc_scan_project`)**: Collect the compact repo tree, `package.json` metadata/scripts, icons, license, and existing docs. Do **not** read every source file whole (keep token usage low).
2. **Create plan (`doc_create_plan`)**: Write `documentation_plan.md` listing exact target file, planned sections, visual/icon header design, real detected commands, credits, and anti-slop checks.
3. **Stop & ask for user approval**: Show the plan summary clearly. Do **not** edit `README.md` yet.
4. **Apply & auto-delete plan (`doc_apply_plan`)**: Only after explicit approval, call `doc_apply_plan` with `approved: true` and `deletePlan: true` so `documentation_plan.md` is deleted automatically once the docs are written.
   - If the user cancels, run `doc_delete_plan` to keep the repo clean.

## Tools (4)
- `doc_scan_project` — compact, token-friendly scan of directory structure, scripts, metadata, and existing docs.
- `doc_create_plan` — writes structured `documentation_plan.md` for review before editing docs.
- `doc_apply_plan` — writes final `README.md` (or target doc file) with `approved: true` and deletes `documentation_plan.md`.
- `doc_delete_plan` — removes `documentation_plan.md` if cancelled.

## Anti-Slop & Token-Friendly Design Standards
- **Real data only**: Every command, path, flag, env var, and script must come from the scanned repo — never invent commands.
- **Visual identity**: Include a centered logo/icon header (`icons/logo.svg` or project logo) and concise nav links.
- **Readable tables over walls of text**: Summarize tools, scripts, env vars, and credits in compact Markdown tables.
- **No AI slop**: Zero generic buzzwords ("revolutionary", "seamless", "elevate"), zero placeholder text (`lorem ipsum`, `your-api-key-here`), zero redundant prose.
- **Credits & license**: Always include author/maintainer attribution, key open-source dependencies/tools, and the repo license link.
