---
name: faber-clean-code
description: Token-efficient clean-code and Prettier-style formatter skill. Fixes indentation, trailing whitespace, blank lines, duplicate imports, redundant comments, and structure without wasting AI tokens. Use when the user types /faber-clean-code.
---

# Faber Clean Code — Low-Token Code Cleaner & Formatter

Use `/faber-clean-code` to clean and format code cleanly like Prettier without wasting tokens rewriting entire files by hand.

## Companion MCP Tools (`faber-clean-code`)
- `clean_scan_file` — reports trailing whitespace, tabs, multi-blank blocks, single-line comments, and duplicate imports.
- `clean_format_file` (**`confirm: true`**) — applies deterministic Prettier-style cleanup in-place (2-space indent, trim trailing spaces, collapse blank lines, dedupe imports, optional safe comment stripping while preserving `@ts-` directives).
- `clean_checklist` — concise clean-code standards.

## Linked Skills & Workflow
- Run **`faber-anti-slop`** (`scan_slop`) for broader slop/bug detection.
- Run **`faber-clean-code`** (`clean_scan_file` → ask user → `clean_format_file` with `confirm: true`) to polish formatting & strip redundancy safely.
- For backend architecture organization, pair with **`faber-mvc`**.
