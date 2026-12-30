---
name: faber-motion-spec
description: Defines crisp easing curves, durations (`120–280ms`), GPU-only properties, and `prefers-reduced-motion` fallbacks for product UIs. Part of Faber Design Sys (Programming & Engineering).
---

# Purposeful UI Micro-Interaction & Motion Guidelines (`faber-motion-spec`)

> **Suite:** Faber Design Sys · **Category:** Programming & Engineering · **Standards:** W3C Design Tokens format, WCAG 2.1 AA contrast (4.5:1 text / 3:1 UI), 4px/8px spatial grid, semantic over primitive token layers.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Defines crisp easing curves, durations (`120–280ms`), GPU-only properties, and `prefers-reduced-motion` fallbacks for product UIs.

- **Target audience:** product designers and frontend engineers building scalable design tokens, accessible component APIs, dark mode, and crisp Figma-to-code handoffs.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Purposeful UI Micro-Interaction & Motion Guidelines:
1. Interactions to spec (modal open, drawer, dropdown, toast, tab indicator, hover): ____
2. Brand feel (snappy utilitarian / calm editorial / playful): ____
3. Stack (CSS transitions / Framer Motion / GSAP): ____
4. Accessibility requirements: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Interactions to spec (modal open, drawer, dropdown, toast, tab indicator, hover) | Required before finalizing | Ask once if missing |
| 2 | Brand feel (snappy utilitarian / calm editorial / playful) | Required before finalizing | Ask once if missing |
| 3 | Stack (CSS transitions / Framer Motion / GSAP) | Required before finalizing | Ask once if missing |
| 4 | Accessibility requirements | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Fast & Functional Durations** | **Micro-feedback (hover/press):** `100–150ms` · **Dropdowns/Tooltips:** `150–200ms` · **Modals/Drawers:** `200–280ms` (exits ~20% faster than entrances!) | Verify online / official primary source when live |
| **GPU-Only Properties** | Animate **`transform` and `opacity` ONLY** — never animate `width`, `height`, `top`, `left`, or `box-shadow` on scroll/hover (triggers layout thrash!) | Verify online / official primary source when live |
| **Mandatory Reduced Motion** | Always respect `@media (prefers-reduced-motion: reduce)` by swapping slides/zooms for instant or gentle opacity fades | Verify online / official primary source when live |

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

1. **Avoid:** Adding 800ms bouncy spring animations to an enterprise dropdown users click 50 times a day.
2. **Avoid:** Animating `margin-top` and `height` on every frame (janky 25fps!).

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Fast & Functional Durations) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Adding 800ms bouncy spring animations to an enterprise dropdown users click 50 times a day).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Purposeful UI Micro-Interaction & Motion Guidelines — Summary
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
- **Related suite router:** Return to `faber-design-sys` when the user's request shifts to another task inside Faber Design Sys.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-motion-spec` — *"Help me with purposeful ui micro-interaction & motion guidelines. Ask me the quick interactive questions first."*
- `/faber-motion-spec` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-motion-spec` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.
