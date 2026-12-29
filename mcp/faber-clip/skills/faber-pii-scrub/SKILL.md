---
name: faber-pii-scrub
description: Detects and redacts emails, phone numbers, IDs, IP addresses, JWTs, cookies, and API keys from logs, screenshots-text, or docs safely. Part of Faber Clip (Utilities).
---

# PII & Secret Redaction Before Sharing Logs or Docs (`faber-pii-scrub`)

> **Suite:** Faber Clip · **Category:** Utilities · **Standards:** Unified Diff (POSIX `diff -u`), Unicode NFC normalization, RFC 5322 email / E.164 phone redaction, OWASP secret-scrubbing patterns.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Detects and redacts emails, phone numbers, IDs, IP addresses, JWTs, cookies, and API keys from logs, screenshots-text, or docs safely.

- **Target audience:** developers, writers, support engineers, and power users managing reusable snippets, text diffs, formatting cleanup, and PII redaction.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for PII & Secret Redaction Before Sharing Logs or Docs:
1. Raw text, log excerpt, or JSON payload to scrub: ____
2. Redaction style (labeled placeholders `[EMAIL_1]` / hash-consistent tokens / `[REDACTED]`): ____
3. Fields to KEEP intact (e.g. error codes, timestamps, HTTP status): ____
4. Destination (GitHub issue / AI chat / support ticket / public blog): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Raw text, log excerpt, or JSON payload to scrub | Required before finalizing | Ask once if missing |
| 2 | Redaction style (labeled placeholders `[EMAIL_1]` / hash-consistent tokens / `[REDACTED]`) | Required before finalizing | Ask once if missing |
| 3 | Fields to KEEP intact (e.g. error codes, timestamps, HTTP status) | Required before finalizing | Ask once if missing |
| 4 | Destination (GitHub issue / AI chat / support ticket / public blog) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Consistent Tokens** | Replace repeated values with deterministic placeholders (`[USER_1]`, `[IP_1]`) so debugging relationships stay readable | Verify online / official docs when version-sensitive |
| **Secret Patterns** | Catch Bearer/JWT (`eyJ...`), AWS (`AKIA...`), GitHub (`ghp_`/`github_pat_`), Stripe (`sk_live_`), Render (`rnd_`), private key blocks, DB connection URIs | Verify online / official docs when version-sensitive |
| **PII Patterns** | Catch emails, E.164/local phone numbers, government IDs, street addresses, credit card Luhn sequences, session cookies | Verify online / official docs when version-sensitive |
| **Never Echo Raw** | Output ONLY the scrubbed version — never repeat raw secrets back in chat | Verify online / official docs when version-sensitive |
| **Manual Second Pass** | Remind user to visually scan free-text names/company clues that regex cannot guarantee 100% | Verify online / official docs when version-sensitive |

## 5. Step-by-Step Execution Protocol

1. **Collect missing context** — trigger the Interactive Ask-First Q&A Gate (Section 2) with optional free-text input.
2. **Fact-check online first** — verify any version-dependent CLI flag, platform quota, RFC rule, or standard before writing commands or claims.
3. **Screen safety & data-loss risks first** — surface destructive operations, secret-exposure risks, or irreversible steps before convenience optimizations.
4. **Apply exact baselines** — follow Section 4 standards strictly; show exact units, paths, formulas, and dry-run previews.
5. **Separate verified facts from assumptions** — label assumptions `[ESTIMATE]` and unverified external limits `[VERIFY]`.
6. **Deliver compact, usable output** — prefer tables, ready-to-paste templates, and dry-run commands over long narrative essays.
7. **Self-audit before replying** — run every item in Section 7 and verify zero generic AI filler.
8. **Offer one crisp next step** — ask what single item the user wants to execute, refine, or verify next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Redacting passwords in `DATABASE_URL` while leaving the username/host or query token exposed.
2. **Avoid:** Replacing every secret with identical `[REDACTED]` so the reader can't tell if two requests used the same user/session.
3. **Avoid:** Missing Base64-encoded Basic Auth headers (`Authorization: Basic ...`) or URL query params (`?api_key=...`).
4. **Avoid:** Echoing the raw leaked secret in the summary explanation.

## 7. Pre-Answer Action Checklist

- [ ] Scan headers, query strings, JSON bodies, stack traces, and connection URIs.
- [ ] Use consistent indexed placeholders (`[EMAIL_1]`, `[TOKEN_1]`) for readability.
- [ ] Confirm zero raw secrets or PII appear in the output.
- [ ] Preserve timestamps, status codes, and stack frames needed for debugging.
- [ ] Note any potential human-name or internal-hostname clues for final user review.

## 8. Compact Output Template

```markdown
### PII & Secret Redaction Before Sharing Logs or Docs — Summary
- **Goal / Context:** <1 concise line>
- **Safety / Risk Flags:** <None OR exact blocker>

### Action Plan / Table
| Item | Exact Value / Command / Rule | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification / dry-run step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Destructive or irreversible changes:** Always require an explicit dry-run preview and clear user confirmation before deleting, overwriting, or publishing.
- **Related suite router:** Return to `faber-clip` when the user's request shifts to another task inside Faber Clip.
- **Strict literal mode:** If the user asks for blunt verification or *"tell me literally"*, apply `faber-literal` discipline — exact evidence or honest uncertainty, zero sugar-coating.

## 10. Quick Prompt Examples
- `/faber-pii-scrub` — *"Help me with pii & secret redaction before sharing logs or docs. Ask me the quick interactive questions first."*
- `/faber-pii-scrub` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-pii-scrub` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
