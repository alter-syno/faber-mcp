---
name: faber-media
description: Local Media Pipeline MCP server: scans local image/video/audio folders for oversized assets and guides exact FFmpeg/Sharp WebP/AVIF/MP4 optimization commands.
---

# Faber Media — Local-PC MCP Server & Workflow

> **Scope:** Local-PC Only (runs locally over stdio via `mcp/faber-media/dist/index.js` — excluded from the remote web gateway).
> **Target Audience:** web developers and creators batch-optimizing local images (WebP/AVIF), responsive srcsets, MP4/WebM clips, and EXIF stripping.
> **Live Local MCP Tools:** `media_scan_assets`, plus `list_skills`, `search_skills`, `get_skill`.

## 1. Mandatory Interactive Ask-First Gate
Before running mutations, proposing major refactors, or guessing missing environment details, **STOP and ask the user FIRST** (unless they explicitly say `"skip"` or `"use defaults"`).
- On platforms with interactive UI (Gemini, ChatGPT, Claude, Antigravity, Cursor), render **clickable choices** plus an **optional free-text input field (`____`)**.
- In plain chat, present crisp numbered choices plus a blank fill-in line (`____`).

### Key Discovery Questions
1. **Local assets folder (`cwd`)** — pick an option or fill in: `____`
2. **Target output (WebP/AVIF web images / responsive sizes / compressed MP4 / GIF / EXIF strip)** — pick an option or fill in: `____`
3. **Quality vs size target (e.g. <150 KB hero image)** — pick an option or fill in: `____`
4. **Tools installed locally (ffmpeg / sharp / magick)** — pick an option or fill in: `____`

## 2. Discover & Inspect Locally First (Zero Guessing)
1. **Run read-only local MCP tools first** (`media_scan_assets`) to inspect the real local workspace before suggesting commands or edits.
2. **Never invent tool outputs, file paths, versions, or CVE/docs facts.** When referencing external docs, package advisories, or OS flags, verify live online first and tag unverified items `[VERIFY]`.
3. **Mask all secrets by default** — never print raw tokens, `.env` values, private SSH keys, or passwords in chat or logs.

## 3. Core Engineering Standards & Verified Baselines
- **Standards:** Scan asset weights first (`media_scan_assets`), preserve originals before batch lossy re-encodes, strip GPS EXIF metadata on user-facing web images
- **Audit Sizes First:** Run `media_scan_assets` to find the top 10 heaviest images/videos eating bandwidth before batch-converting everything
- **Non-Destructive Outputs:** Write converted WebP/AVIF/MP4 outputs to a new folder or suffix — never overwrite irreplaceable source masters without confirmation
- **Strip Sensitive Metadata:** Strip GPS/camera EXIF metadata on public web images while preserving ICC color profiles

## 4. Execution Workflow
1. **Clarify scope & constraints** via the Ask-First Gate (with optional custom input `____`).
2. **Run local read-only discovery** using `media_scan_assets` and report exact observed findings.
3. **Confirm before risky/mutating actions** — show exact target path/host/command and wait for explicit user approval.
4. **Deliver a crisp, copy-paste-ready action plan or verified fix** grounded strictly in real local output (zero generic AI filler).
5. **Verify the result** and close with ONE clear next step.

## 5. Anti-Slop & Common Pitfalls to Catch
- Avoid: Shipping 4 MB uncompressed PNG photos on a landing page instead of 90 KB WebP/AVIF.
- Avoid: Re-encoding already-compressed JPEG/MP4 files repeatedly and crushing visual quality.
- Never give vague boilerplate advice when you can inspect the actual local repo/config directly with `media_scan_assets`.
- Keep responses tight, factual, and scannable — no filler intros or hallucinated metrics.

## 6. Reference Rules
Read `references/rules.md` for strict safety guards, confirm-first rules, online fact-checking protocol, and output verification checklists.
