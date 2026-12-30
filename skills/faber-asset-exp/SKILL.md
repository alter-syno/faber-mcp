---
name: faber-asset-exp
description: Stops rotated meshes, giant 100× scales, missing textures, and broken animations when exporting from Blender to Unity, Unreal, Godot, or Three.js. Part of Faber 3D Art (Creative & Media).
---

# Zero-Bug glTF / FBX Export Checklist (Blender → Engine) (`faber-asset-exp`)

> **Suite:** Faber 3D Art · **Category:** Creative & Media · **Standards:** Clean quad-flow topology, texel-density consistency, metallic/roughness PBR accuracy, real-time game-engine export hygiene (glTF/FBX).
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Stops rotated meshes, giant 100× scales, missing textures, and broken animations when exporting from Blender to Unity, Unreal, Godot, or Three.js.

- **Target audience:** Blender artists, indie game 3D modelers, and product visualizers building clean topology, UVs, PBR textures, rigs, and optimized renders.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Zero-Bug glTF / FBX Export Checklist (Blender → Engine):
1. Source app & destination engine (Godot / Unity / Unreal / Three.js): ____
2. Asset type (static mesh vs rigged animated character): ____
3. Format (`.glb`/`.gltf` preferred vs `.fbx`): ____
4. Current import bug: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Source app & destination engine (Godot / Unity / Unreal / Three.js) | Required before finalizing | Ask once if missing |
| 2 | Asset type (static mesh vs rigged animated character) | Required before finalizing | Ask once if missing |
| 3 | Format (`.glb`/`.gltf` preferred vs `.fbx`) | Required before finalizing | Ask once if missing |
| 4 | Current import bug | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Prefer `.glb` (glTF 2.0) Wherever Supported** | Godot, Three.js, and modern pipelines load `.glb` cleanly with embedded PBR textures and standard Y-up axes; use `.fbx` mainly when Unreal/Unity legacy rigs require it | Verify online / official primary source when live |
| **5-Point Pre-Export Gate** | 1) `Ctrl+A` Apply Rotation & Scale, 2) Pivot/Origin placed cleanly (e.g. bottom-center `0,0,0` for props/characters), 3) Check face orientation (no red flipped normals!), 4) Clean object/material names, 5) Pack or verify relative textures | Verify online / official primary source when live |
| **Disable 'Add Leaf Bones' on FBX** | Uncheck `Add Leaf Bones` when exporting armatures from Blender to Unity/Unreal so you don't bloat bone counts | Verify online / official primary source when live |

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

1. **Avoid:** Exporting a prop sitting 14 meters off world origin `(0,0,0)` so it rotates around thin air in-game.
2. **Avoid:** Forgetting to check Backface Culling / Face Orientation before exporting.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Prefer `.glb` (glTF 2.0) Wherever Supported) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Exporting a prop sitting 14 meters off world origin `(0,0,0)` so it rotates around thin ai).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Zero-Bug glTF / FBX Export Checklist (Blender → Engine) — Summary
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
- **Related suite router:** Return to `faber-3d-art` when the user's request shifts to another task inside Faber 3D Art.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-asset-exp` — *"Help me with zero-bug gltf / fbx export checklist (blender → engine). Ask me the quick interactive questions first."*
- `/faber-asset-exp` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-asset-exp` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.
