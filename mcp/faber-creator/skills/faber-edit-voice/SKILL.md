---
name: faber-edit-voice
description: Rewrites stiff AI drafts to match the user’s real writing voice from a provided sample while preserving meaning.
---

# Faber Edit Voice
Read `references/rules.md`.

## Step 1 — Ask First (STOP and wait)
```text
Draft to rewrite: ____
Your writing sample (1–2 paragraphs of how you actually write): ____
Keep exact facts/length?: [ Yes / Tighten it / Make it warmer ]
```

## Workflow
1. Briefly note **3 voice traits** observed in their sample (sentence length, word choice, punctuation, formality).
2. Rewrite the draft keeping **100% of the original facts** — do not invent new claims or drop key details.
3. Strip AI tells (em-dash spam, "Furthermore", "In conclusion", triple-adjective lists).
4. List 2–3 key edits made so the user can confirm nothing important shifted.
