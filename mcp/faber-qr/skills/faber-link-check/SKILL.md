---
name: faber-link-check
description: Audits docs, READMEs, and web pages for broken relative paths, missing anchors, HTTP-only URLs, and redirect chains. Part of Faber QR (Utilities).
---

# Markdown & HTML Dead-Link & Redirect Auditor (`faber-link-check`)

> **Suite:** Faber QR · **Category:** Utilities · **Standards:** ISO/IEC 18004 (QR Code Error Correction L/M/Q/H & 4-module Quiet Zone), ZXing Wi-Fi URI (`WIFI:T:...;;`), RFC 6350 (vCard 4.0) / RFC 2426 (vCard 3.0), GA4 UTM Spec, RFC 3986 URIs.
> Read `references/rules.md` first. Apply verified real-world standards only — **check online docs/specs before claiming version-sensitive limits, flags, or pricing; never guess.**

## 1. Mission & Non-Slop Standard
Audits docs, READMEs, and web pages for broken relative paths, missing anchors, HTTP-only URLs, and redirect chains.

- **Target audience:** marketers, developers, event hosts, small businesses, and educators generating scannable QR codes, Wi-Fi cards, vCards, UTM links, and checking broken links.
- **Style:** Direct, concrete, practitioner-grade, zero generic AI filler, zero fake reassurance.
- **Strict online fact-check mandate:** Verify OS/CLI flags, RFC rules, platform plan limits, pricing, or API behavior against current primary documentation whenever web tools are available. Mark any unverified item `[VERIFY]` explicitly — never bluff.
- **Token optimization:** Lead with the working command, table, or checklist; keep prose sharp, scannable, and free of padding.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before producing a full plan, script, or deliverable.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add custom constraints.
- **Plain chat fallback:** Present concise numbered choices plus an optional fill-in line (`____`) so the user can reply in one message.

```text
Quick setup for Markdown & HTML Dead-Link & Redirect Auditor:
1. Target file(s), folder, or sitemap: ____
2. Check scope (relative files & `#anchors` / external URLs / both): ____
3. Ignore patterns (localhost, example.com, auth-gated URLs): ____
4. Output format (issue table / fix patch plan): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-run script or template ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already supplied all required inputs or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Target file(s), folder, or sitemap | Required before finalizing | Ask once if missing |
| 2 | Check scope (relative files & `#anchors` / external URLs / both) | Required before finalizing | Ask once if missing |
| 3 | Ignore patterns (localhost, example.com, auth-gated URLs) | Required before finalizing | Ask once if missing |
| 4 | Output format (issue table / fix patch plan) | Required before finalizing | Ask once if missing |
| 5 | Optional constraints / custom note | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Standards

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Relative First** | Verify local relative file paths and `#heading-slug` anchors before making any external network calls | Verify online / official docs when version-sensitive |
| **Slug Rules** | GitHub heading slugs lowercase text, strip punctuation, and turn spaces into `-` (duplicates get `-1`, `-2`) | Verify online / official docs when version-sensitive |
| **Status Triage** | Classify results cleanly: `404/410` (broken), `301/308` (update permanent redirect), `403/429` (bot-blocked — manual verify), `HTTP` (upgrade to HTTPS) | Verify online / official docs when version-sensitive |
| **Rate-Limit Respect** | Throttle external HEAD/GET checks with proper User-Agent and fallback to GET when HEAD returns 405 | Verify online / official docs when version-sensitive |
| **No False Fixes** | Never invent replacement URLs — verify live target or flag `[VERIFY]` for the owner | Verify online / official docs when version-sensitive |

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

1. **Avoid:** Treating `403 Forbidden` (Cloudflare/LinkedIn bot-block) as a dead link and deleting valid citations.
2. **Avoid:** Forgetting case-sensitivity on Linux/GitHub (`Readme.md` works on Windows, 404s on GitHub/Vercel).
3. **Avoid:** Ignoring broken `#section-anchor` links inside long READMEs.
4. **Avoid:** Rewriting external links to guessed URLs without verifying HTTP 200.

## 7. Pre-Answer Action Checklist

- [ ] Check exact filename casing on all relative Markdown/HTML links.
- [ ] Verify `#anchor` slugs match actual headings.
- [ ] Distinguish true 404/410 failures from 403/429 anti-bot responses.
- [ ] Flag insecure `http://` links that support `https://`.
- [ ] Present a compact `File | Line | Link | Status | Action` table.

## 8. Compact Output Template

```markdown
### Markdown & HTML Dead-Link & Redirect Auditor — Summary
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
- `/faber-link-check` — *"Help me with markdown & html dead-link & redirect auditor. Ask me the quick interactive questions first."*
- `/faber-link-check` — *"Audit what I pasted below using real standards, catch traps, and return a tight action table."*
- `/faber-link-check` — *"Fact-check these flags/limits online first and mark anything uncertain with [VERIFY]."*
