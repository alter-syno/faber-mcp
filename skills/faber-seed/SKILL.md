---
name: faber-seed
description: Snapshots, restores, diffs, anonymizes, and seeds local databases, application logs, and test fixtures using the faber-seed MCP server. ALWAYS ask the user if they want to save a seed file based on their request before writing files.
---

# Faber Seed — Agent Skill Guide

Use `faber-seed` to generate realistic deterministic fake data — **for databases, application logs, AND unit/integration test fixtures** — plus snapshots, diffs, and PII anonymization.

## Critical Rule: Always Ask Before Creating Seed Files
Whenever the user asks for fake data, mock logs, or test fixtures:
1. **Ask the user clearly** whether they want you to **just preview the output** OR **save it as a seed file** (and confirm the filename/format: `.sql`, `.csv`, `.json`, `.jsonl`, `.log`, or `.ts`).
2. Only pass `saveToFile` with `confirmWrite: true` (or call `seed_write_file`) **after** the user says yes.

## Tools (10)
- **Database Seeding**: `seed_generate` (JSON/CSV/SQL, deterministic PRNG), `seed_write_file`
- **Log Seeding**: `seed_generate_logs` (realistic JSONL or plain-text app logs; asks before saving with `saveToFile` + `confirmWrite: true`)
- **Test Fixture Seeding**: `seed_generate_test_fixtures` (JSON or TypeScript `export const ... as const;`; asks before saving with `saveToFile` + `confirmWrite: true`)
- **Snapshots & Diff**: `snapshot_save` (with SHA-256), `snapshot_list`, `snapshot_diff`
- **Privacy / Anonymization**: `anonymize_json` (scrubs emails, phones, IPs, passwords, tokens, API keys)
- **Risky (`confirm: true`)**: `snapshot_restore` (overwrites target file), `snapshot_delete` (permanently deletes snapshot)

## Recommended Workflow
1. Confirm the target environment is **local** — never seed fake data into production.
2. Ask whether the user wants a **seed file written** for their DB rows, logs, or test fixtures before saving to disk.
3. Prefer deterministic `seed` numbers so tests and team setups stay reproducible.
4. Always run `anonymize_json` before sharing local dumps containing real user data.
5. Confirm with the user before calling `snapshot_restore` or `snapshot_delete` with `confirm: true`.
