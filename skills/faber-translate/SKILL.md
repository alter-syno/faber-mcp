---
name: faber-translate
description: Router for Faber Translate — picks the right translation, PH language, localization, tone, or proofreading skill. Use when the request is in this area but the specific task is unclear.
---

# Faber Translate: router

Read `references/rules.md` first. Pick one skill and hand over. Do not do the task here.

| The user asks about | Skill |
|---|---|
| Taglish, mix English and Tagalog, make it sound casual | `faber-taglish` |
| translate to or from Filipino or Tagalog | `faber-filipino` |
| Bisaya, Cebuano, Binisaya | `faber-bisaya` |
| Ilocano or Ilokano translation | `faber-ilocano` |
| localize an app, UI strings, adapt for a country | `faber-localize` |
| proofread, grammar check, fix my writing | `faber-proofread` |
| make it formal, polite, shorter, friendlier | `faber-tone-shift` |
| explain simply, plain language, too technical | `faber-simplify` |
| glossary, term list, consistent terminology | `faber-glossary` |

If the request matches a row, go straight there. If unclear, ask one question: "What do you need to finish?" For two tasks, do them one at a time. If the skill is not installed, say so and help using the rules.
