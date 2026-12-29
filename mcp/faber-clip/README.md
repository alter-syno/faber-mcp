# Faber Clip (`faber-clip`)

> **Utilities Suite · 6 Skills** (1 router + 5 specialists)
> Reusable snippet vaults, side-by-side text diffing, paste/Unicode cleanup, automatic PII/secret redaction, and structured quick notes.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-clip`](./skills/faber-clip/SKILL.md) | Faber Clip Router | Entry point that routes to the matching specialist skill |
| [`faber-snip-save`](./skills/faber-snip-save/SKILL.md) | Reusable Snippet & Prompt Template Vault | Organizes repeatable commands, code blocks, email replies, and AI prompts with clean placeholders, tags, and instant retrieval. |
| [`faber-text-diff`](./skills/faber-text-diff/SKILL.md) | Precision Text, Config & Contract Diff Analyzer | Compares two versions of code, configs, policies, or drafts, highlighting exact semantic changes while ignoring noise. |
| [`faber-text-clean`](./skills/faber-text-clean/SKILL.md) | Paste Cleaner, Unicode Normalizer & Formatting Repair | Repairs broken PDF line-wraps, smart quotes, zero-width characters, weird indentation, and messy web/email pastes cleanly. |
| [`faber-pii-scrub`](./skills/faber-pii-scrub/SKILL.md) | PII & Secret Redaction Before Sharing Logs or Docs | Detects and redacts emails, phone numbers, IDs, IP addresses, JWTs, cookies, and API keys from logs, screenshots-text, or docs safely. |
| [`faber-quick-notes`](./skills/faber-quick-notes/SKILL.md) | Scratchpad-to-Structured-Note Capture Converter | Turns messy brain-dumps, voice-note transcripts, or fragmented chat snippets into clean, action-ready Markdown notes without inventing details. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies flags, RFCs, and platform limits first; marks unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, dry-run commands, concrete baselines, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-clip`)
- **Local Installer:** Select `faber-clip` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
