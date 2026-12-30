---
name: faber-design-sys
description: Entry point and router for Faber Design Sys (10 specialist skills) — UI design systems & tokens: token architecture, type scales, grid specs, component APIs, interaction state matrices, dark mode, icon grids, dev handoffs, system audits, and motion specs.
---

# Faber Design Sys Router (`faber-design-sys`)

> **Category:** Programming & Engineering · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** W3C Design Tokens format, WCAG 2.1 AA contrast (4.5:1 text / 3:1 UI), 4px/8px spatial grid, semantic over primitive token layers.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
UI design systems & tokens: token architecture, type scales, grid specs, component APIs, interaction state matrices, dark mode, icon grids, dev handoffs, system audits, and motion specs.

- **Built for:** product designers and frontend engineers building scalable design tokens, accessible component APIs, dark mode, and crisp Figma-to-code handoffs.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-token-arch` | 3-Tier Design Token Architecture (Primitive → Semantic → Component) | Structures clean CSS variables / JSON design tokens so theming, dark mode, and brand updates take 1 edit instead of 400 hex find-replaces. |
| `faber-type-scale` | Readable Modular Typography Scale & Line-Height Spec | Designs responsive heading/body/mono scales with readable line lengths (`45–75ch`), optical weights, and crisp mobile clamping. |
| `faber-grid-spec` | 4px/8px Spacing Scale & Responsive Breakpoint Grid | Establishes consistent padding, gaps, container max-widths, and column grids from 375px mobile to 1440px+ desktop. |
| `faber-comp-api` | Clean, Composable UI Component Prop API Design | Designs intuitive React/Vue/Web-Component APIs (Button, Modal, Select, Tabs) with strict TypeScript types and zero boolean-prop explosion. |
| `faber-state-matrix` | Complete Interactive Component State Matrix Spec | Ensures every interactive control defines all 8 real-world states (Default, Hover, Focus-Visible, Active, Disabled, Loading, Empty, Error). |
| `faber-dark-mode` | True High-Contrast Dark Mode Design (Zero Pure-Black Halation) | Builds eye-friendly dark themes using elevated charcoal surfaces, subtle borders, desaturated accents, and verified WCAG contrast. |
| `faber-icon-grid` | Consistent SVG Icon System, Stroke Grid & Sizing Rules | Standardizes custom/library SVG icons (`24×24` viewBox, uniform stroke width, optical alignment, accessible labels) across an app. |
| `faber-handoff-spec` | Zero-Ambiguity Figma-to-Code Engineering Handoff Spec | Packages design specs with exact token names, responsive behavior, overflow rules, copy edge cases, and interaction triggers. |
| `faber-ds-audit` | Design System Consistency & UI Debt Audit | Audits an existing app's buttons, modals, spacing, colors, and forms to consolidate duplicates into a tight component inventory. |
| `faber-motion-spec` | Purposeful UI Micro-Interaction & Motion Guidelines | Defines crisp easing curves, durations (`120–280ms`), GPU-only properties, and `prefers-reduced-motion` fallbacks for product UIs. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-design-sys` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Design Sys task do you need?
1. `faber-token-arch` — 3-Tier Design Token Architecture (Primitive → Semantic → Component)
2. `faber-type-scale` — Readable Modular Typography Scale & Line-Height Spec
3. `faber-grid-spec` — 4px/8px Spacing Scale & Responsive Breakpoint Grid
4. `faber-comp-api` — Clean, Composable UI Component Prop API Design
5. `faber-state-matrix` — Complete Interactive Component State Matrix Spec
6. `faber-dark-mode` — True High-Contrast Dark Mode Design (Zero Pure-Black Halation)
7. `faber-icon-grid` — Consistent SVG Icon System, Stroke Grid & Sizing Rules
8. `faber-handoff-spec` — Zero-Ambiguity Figma-to-Code Engineering Handoff Spec
9. `faber-ds-audit` — Design System Consistency & UI Debt Audit
10. `faber-motion-spec` — Purposeful UI Micro-Interaction & Motion Guidelines
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills, run them in clear sequential order: **Clarify → Fact-Check → Plan/Preview → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive, financial, or irreversible steps without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-legal-plain` or `faber-health-info` when requests cross into plain-language legal documents or general health literacy.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Fact-checked live specs, prices, fees, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets, passwords, OTPs, or unmasked PII leaked.
- [ ] Output is compact, human, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-design-sys` — *"Help me choose the right Faber Design Sys skill. Ask me quick interactive questions first."*
- `/faber-token-arch` — *"Run 3-tier design token architecture (primitive → semantic → component) with real verified baselines."*
- `/faber-motion-spec` — *"Walk me through purposeful ui micro-interaction & motion guidelines step by step."*

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.
