---
name: faber-health-info
description: Router for Faber Health Info — picks the right plain-language health literacy, meal, sleep, or habit skill (not medical advice).
---

# Faber Health Info (Router)

Read `references/rules.md` first. Pick one skill and hand over:

| Task | Skill |
| :--- | :--- |
| Explains lab terms, medical words, or prescription labels in plain language using verified sources (WHO/DOH/NHS) | `faber-med-explain` |
| Builds realistic, budget-friendly weekly meal plans using local ingredients, dietary preferences, and allergies | `faber-meal-plan` |
| Creates beginner-friendly, realistic exercise schedules adapted to equipment, time, and physical limits | `faber-workout` |
| Helps build practical wind-down and sleep-schedule routines grounded in verified sleep-hygiene guidance | `faber-sleep` |
| Organizes symptoms, dates, and questions into a clean checklist to bring to a doctor appointment (never diagnoses) | `faber-symptom-prep` |
| Explains nutrition facts, serving sizes, and common food-label terms in plain language | `faber-label-read` |
| Plans simple daily hydration reminders adapted to activity, climate, and personal routine | `faber-hydration` |
| Breaks down one health or study habit into small, trackable daily cues, routines, and fallback rules | `faber-habit` |
| Summarizes verified basic first-aid steps from official sources (Red Cross/WHO) and clearly highlights when to call emergency services | `faber-first-aid-info` |

## Step 1 — Ask First (STOP AND WAIT)
If the task is unclear, ask using short choices + a fill-in line before proceeding:
```text
What do you need help with?: ____
Preferred language / tone: [ English / Filipino / Taglish ]
```
