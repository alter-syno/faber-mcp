---
name: faber-clip-cut
description: Finds the 3–5 highest-retention 30–60s standalone moments from an episode transcript with clean start/end cuts and hook captions. Part of Faber Podcast (Creative & Media).
---

# Viral-Ready Podcast Video & Audio Clip Selector (`faber-clip-cut`)

> **Suite:** Faber Podcast · **Category:** Creative & Media · **Standards:** Podcast loudness standards (-16 LUFS stereo / -19 LUFS mono, -1 dBTP), RSS/Apple/Spotify spec compliance (`[VERIFY]`), genuine interview craft.
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Finds the 3–5 highest-retention 30–60s standalone moments from an episode transcript with clean start/end cuts and hook captions.

- **Target audience:** podcasters, interview hosts, and audio creators launching shows, prepping guests, dialing mic chains, and repurposing episodes.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Viral-Ready Podcast Video & Audio Clip Selector:
1. Pasted transcript excerpts or key moments: ____
2. Target platforms (Reels / TikTok / YouTube Shorts / LinkedIn): ____
3. Video + audio or audiogram?: ____
4. Audience: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Pasted transcript excerpts or key moments | Required before finalizing | Ask once if missing |
| 2 | Target platforms (Reels / TikTok / YouTube Shorts / LinkedIn) | Required before finalizing | Ask once if missing |
| 3 | Video + audio or audiogram? | Required before finalizing | Ask once if missing |
| 4 | Audience | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Standalone Context Rule** | A great clip makes 100% sense to a stranger in 3 seconds with ZERO prior episode context — start right on the bold claim/story, never on `'Yeah, so like I was saying earlier...'` | Verify online / official primary source when live |
| **30–60s Tight Arc** | Cut filler `'um'`, long pauses, and host nodding so every second moves the point forward | Verify online / official primary source when live |
| **Burned-In Readable Captions** | Clean high-contrast captions (3–5 words per beat) placed inside vertical safe zones | Verify online / official primary source when live |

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

1. **Avoid:** Cutting a clip that starts mid-sentence referring to 'that guy we talked about earlier'.
2. **Avoid:** Uploading a static audio waveform square to TikTok instead of real video.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Standalone Context Rule) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Cutting a clip that starts mid-sentence referring to 'that guy we talked about earlier').
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Viral-Ready Podcast Video & Audio Clip Selector — Summary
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
- **Related suite router:** Return to `faber-podcast` when the user's request shifts to another task inside Faber Podcast.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-clip-cut` — *"Help me with viral-ready podcast video & audio clip selector. Ask me the quick interactive questions first."*
- `/faber-clip-cut` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-clip-cut` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
