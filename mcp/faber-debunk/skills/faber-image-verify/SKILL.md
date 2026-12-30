---
name: faber-image-verify
description: Guides systematic checks for recycled old footage, cropped context, AI generation clues, and reverse-image verification. Part of Faber Debunk (Critical Thinking).
---

# Suspicious Photo & Video Context Checker (`faber-image-verify`)

> **Suite:** Faber Debunk · **Category:** Critical Thinking · **Standards:** Primary-source triangulation (SIFT method: Stop, Investigate, Find better coverage, Trace to original), statistical literacy, zero fabricated citations.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Guides systematic checks for recycled old footage, cropped context, AI generation clues, and reverse-image verification.

- **Target audience:** everyday readers, students, journalists, and families checking viral claims, headlines, stats, quotes, and marketing ads against real evidence.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Suspicious Photo & Video Context Checker:
1. Description of the image/video and what caption claims it shows: ____
2. Visible clues (signs, weather, uniforms, logos, hands/text, lighting): ____
3. Platform & posting account: ____
4. Whether you have the original URL/file: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Description of the image/video and what caption claims it shows | Required before finalizing | Ask once if missing |
| 2 | Visible clues (signs, weather, uniforms, logos, hands/text, lighting) | Required before finalizing | Ask once if missing |
| 3 | Platform & posting account | Required before finalizing | Ask once if missing |
| 4 | Whether you have the original URL/file | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Context Before AI** | Most viral visual hoaxes are REAL old photos/videos from a different year or country — run reverse-image search first | Verify online / official primary source when live |
| **AI Artifact Audit** | Check inconsistent shadows, garbled background text, unnatural reflections, and repeating textures (note AI improves fast — never rely on visual hunch alone) | Verify online / official primary source when live |
| **Metadata & Source** | Trace earliest upload date via TinEye/Google Lens/InVID (`[VERIFY]`) | Verify online / official primary source when live |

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

1. **Avoid:** Declaring a real photo '100% AI' or vice versa from a compressed low-res screenshot alone.
2. **Avoid:** Forgetting that real footage from 2016 is often reposted as 'happening today'.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Context Before AI) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Declaring a real photo '100% AI' or vice versa from a compressed low-res screenshot alone).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Suspicious Photo & Video Context Checker — Summary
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
- **Related suite router:** Return to `faber-debunk` when the user's request shifts to another task inside Faber Debunk.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-image-verify` — *"Help me with suspicious photo & video context checker. Ask me the quick interactive questions first."*
- `/faber-image-verify` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-image-verify` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*

## Strict No-AI-Face & Real-Body Preservation Mandate (Real User Photos)
- **NEVER Regenerate Real People (Face OR Whole Body):** Whenever a user supplies a real photo, selfie, or full-body photo of a person, **STRICTLY DO NOT regenerate, redraw, reshape, slim/alter body proportions, re-light, smooth, beautify, or replace their face, head, hair, neck, hands, posture, body shape, skin tone, or natural appearance**.
- **Inpaint Only Outside the Real Person:** Edit ONLY the explicitly requested garment/attire region or background behind the person, and match the new garment/background's brightness, color temperature, shadows, and subtle camera grain **TO the untouched real person** (never re-light or "studio-beautify" the person, which triggers AI-slop regeneration).
- **100% Zero-AI-Person Composite Backup:** If any AI image editor still shifts facial or body pixels, keep the generated attire/backdrop on the bottom layer and mask the **original untouched photo's face, head, hands, and body on top** so zero AI pixels alter the real person.
