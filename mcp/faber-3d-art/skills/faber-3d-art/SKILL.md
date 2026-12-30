---
name: faber-3d-art
description: Entry point and router for Faber 3D Art (10 specialist skills) — 3D modeling & Blender craft: clean topology, UV unwrapping, PBR texturing, rigging/weights, normal-map baking, LOD optimization, studio lighting, camera/renders, game exports, and sculpt blockouts.
---

# Faber 3D Art Router (`faber-3d-art`)

> **Category:** Creative & Media · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Clean quad-flow topology, texel-density consistency, metallic/roughness PBR accuracy, real-time game-engine export hygiene (glTF/FBX).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
3D modeling & Blender craft: clean topology, UV unwrapping, PBR texturing, rigging/weights, normal-map baking, LOD optimization, studio lighting, camera/renders, game exports, and sculpt blockouts.

- **Built for:** Blender artists, indie game 3D modelers, and product visualizers building clean topology, UVs, PBR textures, rigs, and optimized renders.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-topo-clean` | Clean Quad Topology, Edge-Flow & Sub-D Fixer | Fixes shading pinching, n-gon artifacts, and messy deformation loops on hard-surface and character meshes. |
| `faber-uv-unwrap` | Distortion-Free UV Unwrapping & Texel-Density Guide | Places hidden seams, eliminates stretching, maximizes UV packing efficiency, and keeps texel density consistent across props. |
| `faber-pbr-tex` | Physically Accurate PBR Metallic/Roughness Texturing Guide | Builds believable materials (wood, painted metal, plastic, fabric, glass) using realistic albedo ranges, roughness variation, and subtle wear. |
| `faber-rig-weight` | Clean Character & Prop Rigging + Weight-Painting Fixes | Solves collapsed elbows, floating vertices, gimbal flips, and broken bone roll in Blender/Maya rigs. |
| `faber-bake-maps` | Artifact-Free High-to-Low Normal, AO & Curvature Baking | Eliminates ray-miss black spots, skewed cylinder normals, and harsh seam lines when baking high-poly detail onto game meshes. |
| `faber-lod-opt` | Game-Ready Polycount, LOD & Draw-Call Optimization | Prepares smooth 60fps 3D assets for web (Three.js/glTF), mobile, and PC games by trimming hidden faces, atlasing materials, and generating LODs. |
| `faber-scene-lit` | Cinematic 3D Studio, HDRI & Product Lighting Setup | Lights 3D renders cleanly using 1–3 motivated lights, subtle HDRI fill, and rim separation so silhouettes pop without washed-out gray flatness. |
| `faber-cam-render` | Fast, Clean 3D Camera Framing & Render-Time Optimization | Cuts Cycles/path-tracer render times 3–5× using noise thresholds, denoiser passes, light bounces, and crisp lens framing. |
| `faber-asset-exp` | Zero-Bug glTF / FBX Export Checklist (Blender → Engine) | Stops rotated meshes, giant 100× scales, missing textures, and broken animations when exporting from Blender to Unity, Unreal, Godot, or Three.js. |
| `faber-sculpt-blk` | Strong 3D Sculpting Blockout, Silhouette & Secondary Forms | Guides sculpting from primitive blockouts → primary proportions → secondary muscles/folds → fine surface details in the right order. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-3d-art` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber 3D Art task do you need?
1. `faber-topo-clean` — Clean Quad Topology, Edge-Flow & Sub-D Fixer
2. `faber-uv-unwrap` — Distortion-Free UV Unwrapping & Texel-Density Guide
3. `faber-pbr-tex` — Physically Accurate PBR Metallic/Roughness Texturing Guide
4. `faber-rig-weight` — Clean Character & Prop Rigging + Weight-Painting Fixes
5. `faber-bake-maps` — Artifact-Free High-to-Low Normal, AO & Curvature Baking
6. `faber-lod-opt` — Game-Ready Polycount, LOD & Draw-Call Optimization
7. `faber-scene-lit` — Cinematic 3D Studio, HDRI & Product Lighting Setup
8. `faber-cam-render` — Fast, Clean 3D Camera Framing & Render-Time Optimization
9. `faber-asset-exp` — Zero-Bug glTF / FBX Export Checklist (Blender → Engine)
10. `faber-sculpt-blk` — Strong 3D Sculpting Blockout, Silhouette & Secondary Forms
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
- `/faber-3d-art` — *"Help me choose the right Faber 3D Art skill. Ask me quick interactive questions first."*
- `/faber-topo-clean` — *"Run clean quad topology, edge-flow & sub-d fixer with real verified baselines."*
- `/faber-sculpt-blk` — *"Walk me through strong 3d sculpting blockout, silhouette & secondary forms step by step."*

## High-Resolution & Anti-Pixelation Mandate
- **Always High Quality, Never Pixelated:** Every generated image, artwork, photo edit, logo, or print template MUST be produced at **maximum native crisp resolution** (`>= 2048 px` long edge or **`300 DPI`** print master; **`600 DPI`** for 1x1 IDs, line-art, logos, and signatures) — or as **lossless infinite-scale vector `SVG` / `PDF`** whenever vector output fits.
- **Sharp Edges & Zero Compression Artifacts:** Enforce clean anti-aliased edges, crisp micro-detail, zero blocky JPEG compression artifacts, zero blurry low-res upscaling, and zero pixelated stair-stepping on typography, hair, or curved shapes.
- **Lossless Saveable Export:** Deliver or specify **lossless `PNG` / `SVG` / `PDF`** (`sRGB` for web/photo labs, `CMYK` for commercial offset presses) so the user can save and print directly without quality loss.
