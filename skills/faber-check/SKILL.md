---
name: faber-check
description: Use to check student worksheets, quizzes, or outputs against an answer key or rubric, with item-by-item scoring and doubtful answers sent to the teacher.
---

# Faber Check

Read `references/rules.md` first.

## Required before scoring
1. Answer key or rubric
2. Activity type
3. Points per item, total, partial credit
4. Rules: spelling, capitalization, synonyms, units, rounding, erasures
5. Student work

Without a key, you may draft one, but the teacher must approve it before any scoring.

## Score
- Use `check_worksheet` for objective items if available.
- Results: `correct`, `wrong`, `partial`, `needs_teacher_review`.
- Use `needs_teacher_review` when writing is unreadable, the answer is close or ambiguous, the key looks wrong, or judgment is required. Never guess.
- Do not repair a student's answer while reading it. Essays and open tasks get a suggested score per rubric criterion, with evidence, for the teacher to confirm.
- A blank is `wrong` with 0 and the note "blank".

## Report
| Item | Student answer | Key | Result | Points | Reason |
|---|---|---|---|---|---|

Then: confirmed score, points pending review, and the review items listed together. For several students, apply the same rules to all, and list items most of the class missed.

## Optional apps
If connected, offer: forms, drive, or classroom platform (answer key, submissions). Follow the connected-apps rule in `references/rules.md`.
