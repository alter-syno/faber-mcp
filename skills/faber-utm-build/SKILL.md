---
name: faber-utm-build
description: Constructs clean, lowercase, GA4-consistent UTM tracking URLs with naming governance and existing-query-param preservation. Part of Faber QR (Utilities).
---

# UTM Campaign Link Builder & Analytics Governance (`faber-utm-build`)

> **Suite:** Faber QR · **Category:** Utilities · **Standards:** ISO/IEC 18004 (QR Code Error Correction L/M/Q/H & 4-module Quiet Zone), ZXing Wi-Fi URI (`WIFI:T:...;;`), RFC 6350 (vCard 4.0) / RFC 2426 (vCard 3.0), GA4 UTM Spec, RFC 3986 URIs.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Constructs clean, lowercase, GA4-consistent UTM tracking URLs with naming governance and existing-query-param preservation.

- **Target audience:** marketers, developers, event hosts, small businesses, and educators generating scannable QR codes, Wi-Fi cards, vCards, UTM links, and checking broken links.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for UTM Campaign Link Builder & Analytics Governance:
1. Destination URL(s): ____
2. Required params: `utm_source`, `utm_medium`, `utm_campaign`: ____
3. Optional params: `utm_content`, `utm_term`, `utm_id`: ____
4. Channel(s) (social / email / qr / ads / partner): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Destination URL(s) | Required before finalizing | Ask once if missing |
| 2 | Required params: `utm_source`, `utm_medium`, `utm_campaign` | Required before finalizing | Ask once if missing |
| 3 | Optional params: `utm_content`, `utm_term`, `utm_id` | Required before finalizing | Ask once if missing |
| 4 | Channel(s) (social / email / qr / ads / partner) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Lowercase Snake/Kebab** | Always lowercase (`facebook`, `email`, `qr_poster`) — GA4 is case-sensitive (`Email` ≠ `email`) | Verify online / official docs when version-sensitive |
| **GA4 Default Channels** | Match GA4 channel rules (`utm_medium=cpc|paid_social|email|organic_social|referral|qr`) so traffic classifies properly | Verify online / official docs when version-sensitive |
| **Fragment Preservation** | Insert UTM query params BEFORE `#hash` fragments (`?utm_source=...#section`), never after | Verify online / official docs when version-sensitive |
| **Never Internal Links** | NEVER add UTM tags to internal links on your own website (breaks session attribution & inflates conversions) | Verify online / official docs when version-sensitive |
| **Zero PII in URLs** | Never put emails, names, or phone numbers in UTM params (violates GA4/privacy policies) | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Mixing `Facebook`, `facebook`, and `fb` across campaigns and fragmenting analytics reports.
2. **Avoid:** Appending `?utm_source=...` to a URL that already has `?id=5` (creates broken double `?` instead of `&`).
3. **Avoid:** Putting UTM parameters after `#anchor`, which browsers never send to servers and GA4 ignores.
4. **Avoid:** Tagging internal navbar or banner links on your own domain with UTMs.

## 7. Pre-Answer Action Checklist

- [ ] Verify lowercase normalized naming across `utm_source`, `utm_medium`, `utm_campaign`.
- [ ] Preserve existing query parameters (`&`) and place UTMs before any `#fragment`.
- [ ] URL-encode values properly (no raw spaces).
- [ ] Confirm zero PII and zero internal-site UTM misuse.
- [ ] Output a clean tracking sheet table (Channel | Final URL | Notes).

## 8. Compact Output Template

```markdown
### UTM Campaign Link Builder & Analytics Governance — Summary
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
- **Related suite router:** Return to `faber-qr` when the user's request shifts to another task inside Faber QR.
- **Strict literal mode:** If the user asks for blunt verification or *"tell me literally"*, apply `faber-literal` discipline — exact evidence or honest uncertainty, zero sugar-coating.

## 10. Quick Prompt Examples
- `/faber-utm-build` — *"Help me with utm campaign link builder & analytics governance. Ask me the quick interactive questions first."*
- `/faber-utm-build` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-utm-build` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
