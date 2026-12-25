---
name: faber-check
description: Web-only worksheet checker: asks for the answer key, activity type, total score, and custom grading rules, checks student answers right/wrong, and always asks the teacher when uncertain.
---

# Faber Check (Web / Chat Only)

Read `references/rules.md` before starting.

## First Step (Always Ask Teacher)
1. **Answer key** (paste or attach).
2. **Activity type** (multiple choice, identification, short answer, essay, math/code problem).
3. **Total score / points per item** (and whether partial credit is allowed).
4. **Extra checking rules / notes** (e.g., spelling counts? synonyms accepted? unit required?).
5. **Student worksheet(s)** (pasted text or uploaded file).

## Rules
- Use `check_worksheet` for objective items.
- For subjective, blurry, ambiguous, or close-enough answers: **mark `needs_teacher_review` and ask the teacher** — never silently guess right or wrong!
- Show a clear item-by-item breakdown (student answer, key, result, reason, points) and final score summary.
