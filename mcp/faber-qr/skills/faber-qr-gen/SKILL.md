---
name: faber-qr-gen
description: Builds clean QR payloads with proper ISO/IEC 18004 error correction, quiet zones, contrast ratios, and scan-distance sizing. Part of Faber QR (Utilities).
---

# Print & Screen QR Code Spec, Payload & Sizing Guide (`faber-qr-gen`)

> **Suite:** Faber QR · **Category:** Utilities · **Standards:** ISO/IEC 18004 (QR Code Error Correction L/M/Q/H & 4-module Quiet Zone), ZXing Wi-Fi URI (`WIFI:T:...;;`), RFC 6350 (vCard 4.0) / RFC 2426 (vCard 3.0), GA4 UTM Spec, RFC 3986 URIs.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Builds clean QR payloads with proper ISO/IEC 18004 error correction, quiet zones, contrast ratios, and scan-distance sizing.

- **Target audience:** marketers, developers, event hosts, small businesses, and educators generating scannable QR codes, Wi-Fi cards, vCards, UTM links, and checking broken links.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Print & Screen QR Code Spec, Payload & Sizing Guide:
1. Payload type (URL / plain text / email / SMS / geo / payment): ____
2. Exact target data: ____
3. Usage medium (screen / business card / poster / billboard) & scan distance: ____
4. Center logo overlay needed? (Yes -> Level H / No -> Level M): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Payload type (URL / plain text / email / SMS / geo / payment) | Required before finalizing | Ask once if missing |
| 2 | Exact target data | Required before finalizing | Ask once if missing |
| 3 | Usage medium (screen / business card / poster / billboard) & scan distance | Required before finalizing | Ask once if missing |
| 4 | Center logo overlay needed? (Yes -> Level H / No -> Level M) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Quiet Zone** | Mandatory white/light border ≥ **4 modules** wide on all 4 sides (ISO/IEC 18004) | Verify online / official docs when version-sensitive |
| **Scan Distance Ratio** | Minimum QR width ≈ `Scan Distance ÷ 10` (e.g. 2 m poster → ≥ 20 cm wide; business card → ≥ 2 cm / 0.8 in) | Verify online / official docs when version-sensitive |
| **Error Correction** | Use **M (15%)** default, **Q (25%)** for outdoor/packaging, **H (30%)** ONLY if embedding a center logo | Verify online / official docs when version-sensitive |
| **Contrast Rule** | Always dark foreground on light background (contrast ≥ 4:1); inverted white-on-black fails on many legacy scanners | Verify online / official docs when version-sensitive |
| **Vector Format** | Export **SVG** (never blurry JPEG) for print and responsive web | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Putting a center logo over a Level L (7%) QR code and making it completely unscannable.
2. **Avoid:** Cropping out the 4-module quiet zone to 'make it fit' a tight card design.
3. **Avoid:** Encoding a 350-character URL with tracking params on a 2 cm business card (too dense for phone cameras).
4. **Avoid:** Using a sketchy third-party dynamic QR shortener that paywalls or expires after 14 days.

## 7. Pre-Answer Action Checklist

- [ ] Verify exact payload string and character length (shorten/clean URL if >120 chars for small print).
- [ ] Select ISO error correction level (M/Q/H) matching logo/environment.
- [ ] Enforce ≥4-module quiet zone and dark-on-light contrast.
- [ ] Compute minimum physical print size from scan distance (`distance / 10`).
- [ ] Recommend testing with both iOS Camera and Android scanner before printing.

## 8. Compact Output Template

```markdown
### Print & Screen QR Code Spec, Payload & Sizing Guide — Summary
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
- `/faber-qr-gen` — *"Help me with print & screen qr code spec, payload & sizing guide. Ask me the quick interactive questions first."*
- `/faber-qr-gen` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-qr-gen` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
