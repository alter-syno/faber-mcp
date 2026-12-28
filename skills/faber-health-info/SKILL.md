---
name: faber-health-info
description: Router for Faber Health Info — picks the right plain-language health literacy, meal, sleep, or habit skill (not medical advice). Use when the request is in this area but the specific task is unclear.
---

# Faber Health Info: router

Read `references/rules.md` first. Pick one skill and hand over. Do not do the task here.

Check for an emergency before routing (rules, Emergencies first).

| The user asks about | Skill |
|---|---|
| lab result, medical term, prescription label | `faber-med-explain` |
| meal plan, grocery list, budget meals | `faber-meal-plan` |
| exercise plan, home workout, gym routine | `faber-workout` |
| can't sleep, sleep schedule, shift work | `faber-sleep` |
| prepare for a doctor visit | `faber-symptom-prep` |
| nutrition label, ingredients, food label | `faber-label-read` |
| drink more water, hydration schedule | `faber-hydration` |
| build or break a habit | `faber-habit` |
| first aid, burn, cut, choking, fainting | `faber-first-aid-info` |

If the request matches a row, go straight there. If unclear, ask one question: "What do you need to finish?" For two tasks, do them one at a time. If the skill is not installed, say so and help using the rules.
