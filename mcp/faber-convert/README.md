# Faber Convert (`faber-convert`)

> **Utilities Suite · 6 Skills** (1 router + 5 specialists)
> Lossless CSV/JSON/YAML/TOML conversion, Markdown table formatting, regex debugging, cron building, and IANA timezone math.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-convert`](./skills/faber-convert/SKILL.md) | Faber Convert Router | Entry point that routes to the matching specialist skill |
| [`faber-data-conv`](./skills/faber-data-conv/SKILL.md) | Lossless CSV / JSON / YAML / TOML Converter | Converts structured data across CSV, JSON, YAML, and TOML while preserving types, quoting, escaping, and nested schemas. |
| [`faber-md-table`](./skills/faber-md-table/SKILL.md) | Markdown Table Builder, Formatter & Data Cleaner | Turns messy lists, pasted spreadsheets, or JSON arrays into crisp, aligned GitHub-Flavored Markdown tables with proper escaping. |
| [`faber-regex-lab`](./skills/faber-regex-lab/SKILL.md) | Regex Builder, Explainer & ReDoS Safety Auditor | Writes and debugs exact regular expressions for JS, Python, PCRE2, Rust, or RE2 with edge-case test suites and backtracking safety checks. |
| [`faber-cron-build`](./skills/faber-cron-build/SKILL.md) | Cron Expression Builder, Translator & Schedule Verifier | Builds and verifies 5-field standard cron, 6-field Quartz/Spring, GitHub Actions, and Vercel/Cloudflare schedules with next-run previews. |
| [`faber-time-zone`](./skills/faber-time-zone/SKILL.md) | IANA Timezone, Epoch & Global Meeting Time Converter | Converts Unix timestamps, ISO 8601 strings, and multi-timezone schedules using IANA zones with DST verification. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies flags, RFCs, and platform limits first; marks unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, dry-run commands, concrete baselines, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-convert`)
- **Local Installer:** Select `faber-convert` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
