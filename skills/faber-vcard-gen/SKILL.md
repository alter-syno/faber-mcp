---
name: faber-vcard-gen
description: Creates clean vCard 3.0/4.0 contact files and compact QR payloads that import cleanly on iOS, Android, Outlook, and Google Contacts. Part of Faber QR (Utilities).
---

# Cross-Platform vCard (`.vcf`) & Contact QR Generator (`faber-vcard-gen`)

> **Suite:** Faber QR · **Category:** Utilities · **Standards:** ISO/IEC 18004 (QR Code Error Correction L/M/Q/H & 4-module Quiet Zone), ZXing Wi-Fi URI (`WIFI:T:...;;`), RFC 6350 (vCard 4.0) / RFC 2426 (vCard 3.0), GA4 UTM Spec, RFC 3986 URIs.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Creates clean vCard 3.0/4.0 contact files and compact QR payloads that import cleanly on iOS, Android, Outlook, and Google Contacts.

- **Target audience:** marketers, developers, event hosts, small businesses, and educators generating scannable QR codes, Wi-Fi cards, vCards, UTM links, and checking broken links.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Cross-Platform vCard (`.vcf`) & Contact QR Generator:
1. Full name (First / Last) & optional organization/title: ____
2. Phone(s) in E.164 format (e.g. +639171234567) & email: ____
3. Website / LinkedIn / address (optional): ____
4. Target (QR code — keep compact / `.vcf` file attachment): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Full name (First / Last) & optional organization/title | Required before finalizing | Ask once if missing |
| 2 | Phone(s) in E.164 format (e.g. +639171234567) & email | Required before finalizing | Ask once if missing |
| 3 | Website / LinkedIn / address (optional) | Required before finalizing | Ask once if missing |
| 4 | Target (QR code — keep compact / `.vcf` file attachment) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **vCard 3.0 Compatibility** | Use `VERSION:3.0` for maximum iOS + Android + Outlook compatibility (4.0 still has quirks in legacy Outlook) | Verify online / official docs when version-sensitive |
| **Mandatory Fields** | Always include both `N:Last;First;;;` AND `FN:First Last` (RFC 2426/6350) | Verify online / official docs when version-sensitive |
| **CRLF Line Endings** | vCard spec requires `\r\n` line endings and `BEGIN:VCARD` ... `END:VCARD` | Verify online / official docs when version-sensitive |
| **E.164 Phones** | Format numbers with country code (`+63...`, `+1...`) so international dialing works everywhere | Verify online / official docs when version-sensitive |
| **QR Density Cap** | Keep QR vCards under ~280–350 bytes (omit base64 photos from QR; link photo URL or save `.vcf` instead) | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Embedding a base64 `PHOTO` inside a QR vCard (exceeds QR capacity and becomes unscannable).
2. **Avoid:** Omitting `N:` when only `FN:` is set, causing blank last/first names in iOS Contacts.
3. **Avoid:** Forgetting to escape commas `,` and semicolons `;` in `ORG` or `ADR` fields.
4. **Avoid:** Using local phone numbers without `+country` code.

## 7. Pre-Answer Action Checklist

- [ ] Include `BEGIN:VCARD`, `VERSION:3.0`, `N:`, `FN:`, and `END:VCARD`.
- [ ] Format all phone numbers in E.164 (`+country...`).
- [ ] Escape commas/semicolons in structured fields (`ORG`, `ADR`).
- [ ] Keep QR payload under ~350 bytes for reliable small-card scanning.
- [ ] Verify CRLF formatting when writing `.vcf` files.

## 8. Compact Output Template

```markdown
### Cross-Platform vCard (`.vcf`) & Contact QR Generator — Summary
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
- `/faber-vcard-gen` — *"Help me with cross-platform vcard (`.vcf`) & contact qr generator. Ask me the quick interactive questions first."*
- `/faber-vcard-gen` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-vcard-gen` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
