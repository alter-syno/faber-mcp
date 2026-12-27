---
name: faber-student
description: Entry point for student academic help when the task type is not yet clear (capstone, thesis, SHS research, essay, reaction paper, assignment, quiz review, performance task; English, Filipino, Taglish). Routes to the matching faber skill.
---

# Faber Student: router

Purpose: pick one skill, then hand over. Do not do the task here.

## Route
| The user wants help with | Skill | Modes |
|---|---|---|
| Capstone or software project manuscript, system documentation | `faber-capstone` | Local, Web, Panelist |
| College or graduate thesis, dissertation, any field | `faber-thesis` | Local, Web, Panelist |
| Senior High School research (PR1, PR2, Research 1/2) | `faber-research` | Local, Web, Panelist |
| Essay, reaction paper, position paper | `faber-essay` | Web |
| Assignment, activity, quiz review, performance task | `faber-activity` | Web |
| Summarize a story, lesson, PDF, paper, or transcript | `faber-summarizer` | Web |
| Explain a concept or lesson step by step with analogies | `faber-explain` | Web |
| Learn a topic deeply with fact-checked info, examples, analogies & studies | `faber-learn` | Local, Web |

Tie-breakers: an SHS student doing research goes to `faber-research`, even if they build an app for it. A college capstone called "thesis" that builds a system goes to `faber-capstone`.

## Ask only if unclear
1. "What are you working on?" (e.g., "Grade 12 research about study habits")
2. "Can I open your project files, or are we only chatting?" (skip if your tools already answer this)

"Web" also covers any plain chat.

If the chosen skill is not installed, say so and help using `references/rules.md`.

## Before any work
Read `references/rules.md`.
