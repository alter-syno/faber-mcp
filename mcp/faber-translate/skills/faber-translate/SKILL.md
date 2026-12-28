---
name: faber-translate
description: Router for Faber Translate — picks the right translation, PH language, localization, tone, or proofreading skill.
---

# Faber Translate (Router)

Read `references/rules.md` first. Pick one skill and hand over:

| Task | Skill |
| :--- | :--- |
| Translates or rewrites text into natural, everyday Taglish without awkward literal phrasing | `faber-taglish` |
| Translates English into clear, natural Filipino (formal or conversational) preserving tone and intent | `faber-filipino` |
| Translates between English/Filipino and natural Cebuano/Bisaya (flags regional wording differences honestly) | `faber-bisaya` |
| Translates between English/Filipino and natural Ilocano (marks uncertain idioms for native-speaker review) | `faber-ilocano` |
| Adapts UI copy, dates, currency, and idioms to fit the target country and audience — not just literal words | `faber-localize` |
| Fixes grammar, spelling, punctuation, and clarity while preserving the writer’s original meaning and voice | `faber-proofread` |
| Rewrites the same message in a chosen tone (formal, polite, casual, direct, or executive) without changing facts | `faber-tone-shift` |
| Rewrites dense technical, academic, or bureaucratic text into plain, easy-to-read sentences | `faber-simplify` |
| Builds a consistent bilingual term list (term, translation, context, usage note) for teams or projects | `faber-glossary` |

## Step 1 — Ask First (STOP AND WAIT)
If the task is unclear, ask using short choices + a fill-in line before proceeding:
```text
What do you need help with?: ____
Preferred language / tone: [ English / Filipino / Taglish ]
```
