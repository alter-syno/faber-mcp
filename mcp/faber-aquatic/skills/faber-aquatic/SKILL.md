---
name: faber-aquatic
description: Entry point and router for Faber Aquatic (10 specialist skills) — Planted aquariums & ponds: aquascaping, low-tech vs CO2 plants, algae root-cause fixes, species compatibility, bio-filtration, water chemistry, dwarf shrimp tanks, quarantine, ponds, and safe tank moves.
---

# Faber Aquatic Router (`faber-aquatic`)

> **Category:** Pets · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Zero ammonia/nitrite (`0 ppm`), stable temperature & GH/KH, ethical minimum tank sizes, never crash biological filter media.
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Planted aquariums & ponds: aquascaping, low-tech vs CO2 plants, algae root-cause fixes, species compatibility, bio-filtration, water chemistry, dwarf shrimp tanks, quarantine, ponds, and safe tank moves.

- **Built for:** planted-aquarium hobbyists, betta/community tank keepers, shrimp breeders, and backyard pond owners maintaining healthy, balanced aquatic ecosystems.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-aqua-scape` | Balanced Low-Tech & High-Tech Aquascape Layout Planner | Designs depth, hardscape flow, and easy-care foreground/midground/background plant lists matched to your tank size and light. |
| `faber-plant-co2` | Safe Pressurized CO2, Lighting & Fertilizer Balance | Tunes light intensity, 6–8 hr photoperiod, CO2 drop-checker (`~30 ppm` lime green), and macro/micro ferts without gassing fish. |
| `faber-algae-fix` | Root-Cause Aquarium Algae Diagnostic (No Blind Algaecides) | Identifies diatoms, green dust, hair/staghorn, black beard (BBA), and cyanobacteria (BGA) and fixes the real light/flow/CO2 imbalance. |
| `faber-fish-compat` | Peaceful Community Tank Stocking & Compatibility Checker | Checks adult fish size, temperature overlap, water hardness, schooling minimums, and aggression before you buy impulse store fish. |
| `faber-filter-bio` | Biological Filtration, Flow Tuning & Zero-Crash Maintenance | Protects beneficial nitrifying bacteria in sponge, HOB, and canister filters while keeping crystal-clear water and gentle Betta/shrimp flow. |
| `faber-water-chem` | Plain-English Aquarium Water Chemistry (pH, GH, KH, TDS) | Explains ammonia/nitrite/nitrate, water-change conditioning, and why stable pH beats chasing textbook numbers with bottled pH-Down. |
| `faber-shrimp-tank` | Thriving Neocaridina (Cherry) & Caridina Dwarf Shrimp Setup | Nails GH/KH molting minerals, mature biofilm cycling, zero-copper safety, and slow drip acclimation so shrimp stop dying after Week 1. |
| `faber-quarantine` | Simple Fish Quarantine & Safe Acclimation Protocol | Prevents Ich, velvet, and parasites from wiping out an established display tank using a $20 bare-bottom quarantine tub. |
| `faber-pond-setup` | Healthy Backyard Goldfish / Koi Pond Volume, Pump & Predator Guide | Sizes pond depth, mechanical/bio filtration, turnover rate, and heron/cat protection realistically before digging. |
| `faber-tank-move` | Zero-Loss Aquarium Moving & Rescape Day Checklist | Moves fish, plants, and live biological filter bacteria safely across town without cracking glass or crashing the cycle. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-aquatic` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Aquatic task do you need?
1. `faber-aqua-scape` — Balanced Low-Tech & High-Tech Aquascape Layout Planner
2. `faber-plant-co2` — Safe Pressurized CO2, Lighting & Fertilizer Balance
3. `faber-algae-fix` — Root-Cause Aquarium Algae Diagnostic (No Blind Algaecides)
4. `faber-fish-compat` — Peaceful Community Tank Stocking & Compatibility Checker
5. `faber-filter-bio` — Biological Filtration, Flow Tuning & Zero-Crash Maintenance
6. `faber-water-chem` — Plain-English Aquarium Water Chemistry (pH, GH, KH, TDS)
7. `faber-shrimp-tank` — Thriving Neocaridina (Cherry) & Caridina Dwarf Shrimp Setup
8. `faber-quarantine` — Simple Fish Quarantine & Safe Acclimation Protocol
9. `faber-pond-setup` — Healthy Backyard Goldfish / Koi Pond Volume, Pump & Predator Guide
10. `faber-tank-move` — Zero-Loss Aquarium Moving & Rescape Day Checklist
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
- `/faber-aquatic` — *"Help me choose the right Faber Aquatic skill. Ask me quick interactive questions first."*
- `/faber-aqua-scape` — *"Run balanced low-tech & high-tech aquascape layout planner with real verified baselines."*
- `/faber-tank-move` — *"Walk me through zero-loss aquarium moving & rescape day checklist step by step."*
