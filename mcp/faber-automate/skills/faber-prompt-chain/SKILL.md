---
name: faber-prompt-chain
description: Breaks fragile mega-prompts into reliable, verifiable multi-step prompt chains with strict JSON contracts, validation gates, and fallbacks. Part of Faber Automate (Productivity).
---

# Multi-Step AI Prompt Chain & Structured Output Pipeline (`faber-prompt-chain`)

> **Suite:** Faber Automate · **Category:** Productivity · **Standards:** Idempotency keys, exponential backoff & dead-letter queues, HMAC webhook signature verification, 3-2-1 backup rule, least-privilege OAuth scopes, SPF/DKIM/DMARC & email filters.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Breaks fragile mega-prompts into reliable, verifiable multi-step prompt chains with strict JSON contracts, validation gates, and fallbacks.

- **Target audience:** makers, operators, developers, and small teams building reliable Zapier, Make, n8n, Google Sheets, email, form, webhook, backup, calendar, Notion, and AI prompt workflows.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Multi-Step AI Prompt Chain & Structured Output Pipeline:
1. End-to-end task to automate with an LLM: ____
2. Input type (docs, emails, CSV, tickets, code) & output format: ____
3. Model/runtime (API / n8n / Zapier / local script): ____
4. Accuracy vs cost/latency priority: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | End-to-end task to automate with an LLM | Required before finalizing | Ask once if missing |
| 2 | Input type (docs, emails, CSV, tickets, code) & output format | Required before finalizing | Ask once if missing |
| 3 | Model/runtime (API / n8n / Zapier / local script) | Required before finalizing | Ask once if missing |
| 4 | Accuracy vs cost/latency priority | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Decompose by Role** | Split into distinct stages: **Extract/Normalize → Verify/Classify → Transform/Draft → QA Check** | Verify online / official docs when version-sensitive |
| **Strict JSON Schema** | Enforce structured JSON output (`response_format` / schema validation) between steps — never regex-scrape prose | Verify online / official docs when version-sensitive |
| **Deterministic First** | Handle math, date parsing, regex validation, and lookups in **code**, NOT inside the LLM | Verify online / official docs when version-sensitive |
| **Eval Before Shipping** | Test the chain on 10–20 real examples (including messy edge cases) before automating | Verify online / official docs when version-sensitive |
| **Fallback Path** | Route low-confidence or schema-invalid outputs to human review instead of auto-sending | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Stuffing 8 unrelated instructions into one 3,000-word mega-prompt that silently drops step 6.
2. **Avoid:** Asking an LLM to do exact arithmetic or CSV totals instead of a 3-line code node.
3. **Avoid:** Auto-sending unverified AI output directly to customers without a confidence/validation gate.
4. **Avoid:** Using the most expensive flagship model for simple classification when a small fast model works better.

## 7. Pre-Answer Action Checklist

- [ ] Break workflow into clear single-responsibility stages with explicit I/O schemas.
- [ ] Offload deterministic math/validation to code steps.
- [ ] Define exact JSON schema + failure/retry/human-review fallback.
- [ ] Include a starter 5-case edge-test checklist.
- [ ] Estimate token/cost profile and suggest model tiering per step.

## 8. Compact Output Template

```markdown
### Multi-Step AI Prompt Chain & Structured Output Pipeline — Summary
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
- **Related suite router:** Return to `faber-automate` when the user's request shifts to another task inside Faber Automate.
- **Strict literal mode:** If the user asks for blunt verification or *"tell me literally"*, apply `faber-literal` discipline — exact evidence or honest uncertainty, zero sugar-coating.

## 10. Quick Prompt Examples
- `/faber-prompt-chain` — *"Help me with multi-step ai prompt chain & structured output pipeline. Ask me the quick interactive questions first."*
- `/faber-prompt-chain` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-prompt-chain` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
