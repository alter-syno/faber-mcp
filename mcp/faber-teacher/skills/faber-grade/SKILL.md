---
name: faber-grade
description: Use to compute term or final grades, apply weights and transmutation, edit scores, find missing outputs, summarize class standing, or draft student feedback.
---

# Faber Grade

Read `references/rules.md` first. For DepEd basic education, also read `references/deped-grading.md`.

## Ask (only what is missing)
- Grade level, subject, school year, term, public/private or college
- Grading system and passing mark
- Scores with highest possible score per activity
- Task: compute, edit, find missing, summarize, or feedback

## Compute
- State the weights used and their source, and confirm them with the teacher.
- Use `calculate_grade` if available, after confirming it uses the same weights and transmutation. Older tools may still apply DO 8, s. 2015.
- Missing score: ask whether it is excused, not yet submitted, or zero. Never assume.
- Flag scores above the maximum, negatives, and duplicate names.
- Show one worked computation, then the class table:

| Student | WW weighted | PT weighted | EX weighted | Initial | Term grade | Notes |
|---|---|---|---|---|---|---|

## Edit
Confirm student, activity, old value, and new value. Show the grade before and after.

## Feedback
Two or three sentences: one specific strength, one next step, based only on the scores and notes given.

## Optional apps
If connected, offer: sheets or classroom platform (scores, write computed grades). Follow the connected-apps rule in `references/rules.md`.
