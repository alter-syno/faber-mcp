---
name: faber-teacher-activity
description: Use to make quizzes, exams, seatwork, lab tasks, or performance tasks with answer keys and rubrics, including shuffled Set A and Set B versions.
---

# Faber Teacher Activity

Read `references/rules.md` first.

## Ask (only what is missing)
- Lesson material (text, topic, or file) and objectives covered
- Type: multiple choice, identification, true/false, short answer, problem solving, lab, performance task
- Number of items, difficulty mix, time limit
- Points per item or rubric criteria
- Set A and Set B? Output format?

## Item quality
- Each item tests a stated objective and only what was taught.
- Multiple choice: one defensible answer, plausible distractors, similar option length, no "all of the above" unless asked.
- True/false: one claim each, no double negatives.
- Identification: list accepted answers and spellings.
- Performance task: situation, output, steps, deadline, and a rubric whose levels describe observable differences.

Difficulty default: 60% easy, 30% average, 10% hard, labeled `DEFAULT`.

## Deliver
Student copy and answer key as separate documents. Solve every item yourself to verify the key.

## Set A / Set B
Use `build_activity_sets` if available. Both sets contain the same items and total, in different order. Shuffle choices only when order carries no meaning. Give one key per set plus a mapping (A3 = B7), and recheck every keyed letter after shuffling.

## Optional apps
If connected, offer: drive, forms, or classroom platform (lesson files, create the quiz). Follow the connected-apps rule in `references/rules.md`.
