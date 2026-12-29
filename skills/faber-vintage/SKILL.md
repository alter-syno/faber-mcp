---
name: faber-vintage
description: Entry point and router for Faber Vintage (10 specialist skills) — Thrifting, restoration & collecting: thrift quality spotting, mechanical watch checks, vinyl grading, wood restoration, 35mm film cameras, book editions, card grading prep, rust removal, estate sorting, and collection logs.
---

# Faber Vintage Router (`faber-vintage`)

> **Category:** Everyday · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Goldmine vinyl grading, PSA/BGS card-centering geometry, solid-wood vs veneer identification, honest market-comp verification (`[VERIFY]`).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Thrifting, restoration & collecting: thrift quality spotting, mechanical watch checks, vinyl grading, wood restoration, 35mm film cameras, book editions, card grading prep, rust removal, estate sorting, and collection logs.

- **Built for:** thrifters, collectors, restorers, and vintage buyers inspecting quality, grading condition, and preserving classic gear without getting burned.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-thrift-flip` | Thrift / Ukay / Flea-Market Quality & Value Spotter | Teaches fast 30-second physical checks for natural fibers, solid construction, hidden flaws, and real resale margins. |
| `faber-watch-check` | Mechanical & Vintage Watch Sizing & Authenticity Check | Covers lug-to-lug wrist fit, movement basics, redial/frankenwatch traps, and service-cost math before buying. |
| `faber-vinyl-grade` | Goldmine Vinyl Grading, Turntable Setup & Record Care | Grades LP condition accurately (NM/VG+/VG/G), sets tracking force safely, and cleans records without ruining grooves. |
| `faber-wood-restore` | Solid Wood vs Veneer Furniture Restoration Guide | Identifies solid hardwood vs thin veneer first, then gives exact stripping, sanding-grit progression, and finish selection steps. |
| `faber-film-cam` | Vintage 35mm & Medium-Format Film Camera Buyer's Check | Runs a 10-point physical test (shutter speeds, light seals, lens fungus/haze, battery corrosion, meter) before buying a film camera. |
| `faber-book-edition` | First Edition, Printing & Rare-Book Condition Checker | Decodes copyright number lines, book-club clues, condition grading, and safe archival care without over-hyping common reprints. |
| `faber-card-grade` | Trading-Card Pre-Grading Inspection & ROI Checker | Checks centering, corners, edges, and surface under angled light AND runs grading-fee vs graded-value ROI math before submitting. |
| `faber-rust-remove` | Safe Rust Removal & Vintage Tool Restoration | Picks the gentlest effective rust-removal method (evapo-rust/chelating, white vinegar, mechanical wire brush, oil passivation) per metal type. |
| `faber-estate-sort` | Calm Inherited-Collection & Estate Sorting Playbook | Helps families sort inherited collections, antiques, and household estates cleanly into Keep, Appraise, Sell, and Donate without overwhelm. |
| `faber-collection-log` | Provenance, Condition & Insurance Collection Catalog | Sets up a clean spreadsheet/Markdown catalog tracking purchase price, condition grade, serials, photos, and insurance replacement value. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-vintage` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Vintage task do you need?
1. `faber-thrift-flip` — Thrift / Ukay / Flea-Market Quality & Value Spotter
2. `faber-watch-check` — Mechanical & Vintage Watch Sizing & Authenticity Check
3. `faber-vinyl-grade` — Goldmine Vinyl Grading, Turntable Setup & Record Care
4. `faber-wood-restore` — Solid Wood vs Veneer Furniture Restoration Guide
5. `faber-film-cam` — Vintage 35mm & Medium-Format Film Camera Buyer's Check
6. `faber-book-edition` — First Edition, Printing & Rare-Book Condition Checker
7. `faber-card-grade` — Trading-Card Pre-Grading Inspection & ROI Checker
8. `faber-rust-remove` — Safe Rust Removal & Vintage Tool Restoration
9. `faber-estate-sort` — Calm Inherited-Collection & Estate Sorting Playbook
10. `faber-collection-log` — Provenance, Condition & Insurance Collection Catalog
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
- `/faber-vintage` — *"Help me choose the right Faber Vintage skill. Ask me quick interactive questions first."*
- `/faber-thrift-flip` — *"Run thrift / ukay / flea-market quality & value spotter with real verified baselines."*
- `/faber-collection-log` — *"Walk me through provenance, condition & insurance collection catalog step by step."*
