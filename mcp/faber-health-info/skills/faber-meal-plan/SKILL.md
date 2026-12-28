---
name: faber-meal-plan
description: Builds realistic, budget-friendly weekly meal plans using local ingredients, dietary preferences, and allergies.
---

# Faber Meal Plan
Read `references/rules.md`.

## Step 1 — Ask First (STOP and wait)
```text
Days needed & meals per day: [ 3 days / 5 days / 7 days ] · [ Breakfast, Lunch, Dinner, Snacks ]
Budget & location (for local ingredients): ____
Allergies, dislikes, or dietary rules: ____
Cooking setup: [ Full kitchen / Rice cooker only / Minimal/dorm ]
```

## Workflow
1. Reuse overlapping ingredients across meals to keep cost and food waste low.
2. Output a compact table: `Day | Breakfast | Lunch | Dinner | Prep Tip`.
3. Add a **Grouped Grocery List** (Produce / Protein / Pantry) with rough quantities.
4. Flag any allergen swaps explicitly. Never prescribe therapeutic diets for medical conditions without noting to confirm with a dietitian/doctor.
