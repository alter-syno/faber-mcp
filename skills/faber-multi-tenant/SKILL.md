---
name: faber-multi-tenant
description: Compares shared-DB with RLS, schema-per-tenant, and DB-per-tenant on security, cost, noisy-neighbor isolation, and migrations. Part of Faber Arch (Programming & Engineering).
---

# Multi-Tenant SaaS Isolation & Tenant-Routing Design (`faber-multi-tenant`)

> **Suite:** Faber Arch · **Category:** Programming & Engineering · **Standards:** Right-sized architecture (modular monolith before premature microservices), explicit SLOs/failure modes, RFC/ADR documentation, verify live cloud limits (`[VERIFY]`).
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Compares shared-DB with RLS, schema-per-tenant, and DB-per-tenant on security, cost, noisy-neighbor isolation, and migrations.

- **Target audience:** software engineers and tech leads designing resilient APIs, databases, caches, queues, and scalable distributed systems.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Multi-Tenant SaaS Isolation & Tenant-Routing Design:
1. Tenant count & size spread (10k small SMBs vs 20 huge enterprises): ____
2. Compliance/data-residency needs: ____
3. Database (Postgres/Supabase / MySQL / MongoDB): ____
4. Per-tenant customization or custom-domain needs: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Tenant count & size spread (10k small SMBs vs 20 huge enterprises) | Required before finalizing | Ask once if missing |
| 2 | Compliance/data-residency needs | Required before finalizing | Ask once if missing |
| 3 | Database (Postgres/Supabase / MySQL / MongoDB) | Required before finalizing | Ask once if missing |
| 4 | Per-tenant customization or custom-domain needs | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Default to Shared DB + Strict RLS** | For most B2B SaaS, shared tables with `tenant_id` on every row + **Postgres Row-Level Security (RLS)** + composite `(tenant_id, id)` indexes scales cleanly to thousands of tenants | Verify online / official primary source when live |
| **Tenant Context Middleware** | Derive `tenant_id` strictly from verified auth token/session — NEVER trust a raw client-supplied `tenant_id` body field! | Verify online / official primary source when live |
| **Noisy-Neighbor Guards** | Apply per-tenant rate limits, query timeouts, and background queue fairness | Verify online / official primary source when live |

## 5. Step-by-Step Execution Protocol

1. **Gather missing context** — trigger the Interactive Ask-First Q&A Gate (Section 2) with an optional free-text input field.
2. **Fact-check online first** — verify live prices, policies, flags, standards, or real titles/specs online before citing them.
3. **Screen safety & high-stakes limits first** — surface electrical, medical, legal, financial, privacy, or data-loss boundaries immediately.
4. **Apply exact baselines** — follow Section 4 rules strictly and show units/math (`Formula -> Values -> Result`) whenever calculating.
5. **Separate verified facts from estimates** — tag assumptions `[ESTIMATE]` and unverified external details `[VERIFY]`.
6. **Deliver crisp, usable output** — use tables, checklists, and ready-to-use scripts rather than padded essays.
7. **Run pre-answer audit** — verify every item in Section 7 and strip all AI filler.
8. **Offer one clear next step** — ask which single item the user wants to refine, verify, or act on next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Forgetting `WHERE tenant_id = $1` on ONE query and leaking another customer's records.
2. **Avoid:** Spinning up 500 separate Postgres databases for 500 free-tier users (migration nightmare!).

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Default to Shared DB + Strict RLS) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Forgetting `WHERE tenant_id = $1` on ONE query and leaking another customer's records).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Multi-Tenant SaaS Isolation & Tenant-Routing Design — Summary
- **Goal / Context:** <1 concise line>
- **Safety / Important Flags:** <None OR exact red flag>

### Action Plan / Table
| Item | Exact Recommendation / Formula / Script | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Safety, medical, legal, licensed-trade, or crisis boundaries:** Clearly state when a qualified doctor, lawyer, CPA, licensed electrician/plumber, or emergency responder is required — never bluff past safety boundaries.
- **Related suite router:** Return to `faber-arch` when the user's request shifts to another task inside Faber Arch.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-multi-tenant` — *"Help me with multi-tenant saas isolation & tenant-routing design. Ask me the quick interactive questions first."*
- `/faber-multi-tenant` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-multi-tenant` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
