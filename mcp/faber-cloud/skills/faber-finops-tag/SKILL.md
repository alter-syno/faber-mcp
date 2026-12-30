---
name: faber-finops-tag
description: Cuts 20–50% off monthly cloud bills with strict resource tagging, budget alerts, right-sizing, and non-prod auto-shutdown. Part of Faber Cloud (Programming & Engineering).
---

# Cloud Cost Allocation, Tagging & Idle-Spend Elimination (`faber-finops-tag`)

> **Suite:** Faber Cloud · **Category:** Programming & Engineering · **Standards:** Least-privilege IAM, Infrastructure-as-Code (Terraform/OpenTofu), explicit RPO/RTO DR drills, verify live cloud quotas/pricing (`[VERIFY]`).
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Cuts 20–50% off monthly cloud bills with strict resource tagging, budget alerts, right-sizing, and non-prod auto-shutdown.

- **Target audience:** cloud engineers and developers designing secure, cost-controlled AWS, GCP, Azure, and Cloudflare production environments.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Cloud Cost Allocation, Tagging & Idle-Spend Elimination:
1. Cloud provider(s) & approximate monthly spend: ____
2. Top 3 line items on current bill (compute, DB, egress, logs): ____
3. Staging/dev environments running 24/7?: ____
4. Billing alert setup: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Cloud provider(s) & approximate monthly spend | Required before finalizing | Ask once if missing |
| 2 | Top 3 line items on current bill (compute, DB, egress, logs) | Required before finalizing | Ask once if missing |
| 3 | Staging/dev environments running 24/7? | Required before finalizing | Ask once if missing |
| 4 | Billing alert setup | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Mandatory 4-Tag Policy** | Tag every resource with `env`, `service`, `owner`, `cost-center` so you know immediately what owns every dollar | Verify online / official primary source when live |
| **Top 5 Instant Bill Cuts** | 1) Delete unattached EBS volumes/old snapshots/idle load balancers, 2) Auto-stop dev/staging nights & weekends, 3) Right-size oversized RDS/EC2 (`<15%` avg CPU!), 4) Cap log retention (`14–30 days`), 5) Eliminate unnecessary cross-AZ/NAT egress | Verify online / official primary source when live |
| **Multi-Threshold Billing Alarms** | Set automated spend alerts at **50%, 80%, 100%** of monthly budget plus anomaly detection | Verify online / official primary source when live |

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

1. **Avoid:** Leaving a forgotten GPU/RDS test instance running for 4 months after a prototype.
2. **Avoid:** Keeping verbose debug logs forever in hot cloud log storage.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Mandatory 4-Tag Policy) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Leaving a forgotten GPU/RDS test instance running for 4 months after a prototype).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Cloud Cost Allocation, Tagging & Idle-Spend Elimination — Summary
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
- **Related suite router:** Return to `faber-cloud` when the user's request shifts to another task inside Faber Cloud.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-finops-tag` — *"Help me with cloud cost allocation, tagging & idle-spend elimination. Ask me the quick interactive questions first."*
- `/faber-finops-tag` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-finops-tag` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
