# Faber 3D Art (`faber-3d-art`)

> **Creative & Media Suite · 11 Skills** (1 router + 10 specialists)
> 3D modeling & Blender craft: clean topology, UV unwrapping, PBR texturing, rigging/weights, normal-map baking, LOD optimization, studio lighting, camera/renders, game exports, and sculpt blockouts.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-3d-art`](./skills/faber-3d-art/SKILL.md) | Faber 3D Art Router | Entry point that routes to the matching specialist skill |
| [`faber-topo-clean`](./skills/faber-topo-clean/SKILL.md) | Clean Quad Topology, Edge-Flow & Sub-D Fixer | Fixes shading pinching, n-gon artifacts, and messy deformation loops on hard-surface and character meshes. |
| [`faber-uv-unwrap`](./skills/faber-uv-unwrap/SKILL.md) | Distortion-Free UV Unwrapping & Texel-Density Guide | Places hidden seams, eliminates stretching, maximizes UV packing efficiency, and keeps texel density consistent across props. |
| [`faber-pbr-tex`](./skills/faber-pbr-tex/SKILL.md) | Physically Accurate PBR Metallic/Roughness Texturing Guide | Builds believable materials (wood, painted metal, plastic, fabric, glass) using realistic albedo ranges, roughness variation, and subtle wear. |
| [`faber-rig-weight`](./skills/faber-rig-weight/SKILL.md) | Clean Character & Prop Rigging + Weight-Painting Fixes | Solves collapsed elbows, floating vertices, gimbal flips, and broken bone roll in Blender/Maya rigs. |
| [`faber-bake-maps`](./skills/faber-bake-maps/SKILL.md) | Artifact-Free High-to-Low Normal, AO & Curvature Baking | Eliminates ray-miss black spots, skewed cylinder normals, and harsh seam lines when baking high-poly detail onto game meshes. |
| [`faber-lod-opt`](./skills/faber-lod-opt/SKILL.md) | Game-Ready Polycount, LOD & Draw-Call Optimization | Prepares smooth 60fps 3D assets for web (Three.js/glTF), mobile, and PC games by trimming hidden faces, atlasing materials, and generating LODs. |
| [`faber-scene-lit`](./skills/faber-scene-lit/SKILL.md) | Cinematic 3D Studio, HDRI & Product Lighting Setup | Lights 3D renders cleanly using 1–3 motivated lights, subtle HDRI fill, and rim separation so silhouettes pop without washed-out gray flatness. |
| [`faber-cam-render`](./skills/faber-cam-render/SKILL.md) | Fast, Clean 3D Camera Framing & Render-Time Optimization | Cuts Cycles/path-tracer render times 3–5× using noise thresholds, denoiser passes, light bounces, and crisp lens framing. |
| [`faber-asset-exp`](./skills/faber-asset-exp/SKILL.md) | Zero-Bug glTF / FBX Export Checklist (Blender → Engine) | Stops rotated meshes, giant 100× scales, missing textures, and broken animations when exporting from Blender to Unity, Unreal, Godot, or Three.js. |
| [`faber-sculpt-blk`](./skills/faber-sculpt-blk/SKILL.md) | Strong 3D Sculpting Blockout, Silhouette & Secondary Forms | Guides sculpting from primitive blockouts → primary proportions → secondary muscles/folds → fine surface details in the right order. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-3d-art`)
- **Local Installer:** Select `faber-3d-art` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
