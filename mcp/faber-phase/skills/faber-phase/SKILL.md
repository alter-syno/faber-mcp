---
name: faber-phase
description: Token-aware phased implementation workflow that chops large tasks into phases sized to fit the available token/usage budget, executes ONE phase at a time, checks remaining usage, splits oversized phases automatically, and STOPS after every phase to ask the user before continuing. Use when the user types /faber-phase.
---

# Faber Phase — Token-Aware Phased Execution

Use `/faber-phase` whenever a feature or refactor is large enough to risk hitting token, context, or rate limits.

## Companion MCP Tools (`faber-phase`)
- `phase_plan` — split tasks into sequential phases sized to fit `budgetTokens` (reserving `reservedPercent` safety buffer) and persist to `.faber-phase.json`.
- `phase_check_budget` — evaluate whether the next phase fits (`proceed` | `split_phase` | `stop_and_compact`).
- `phase_get_state` — read active phase progress from `.faber-phase.json`.
- `phase_advance` (**requires `userConfirmed: true`**) — mark current phase done and unlock the next phase only after the user explicitly says to continue.

## Mandatory Execution Protocol
1. **Plan first**: Call `phase_plan` with clear task titles and realistic token estimates. Keep 25% safety headroom.
2. **Check budget before starting a phase**: Call `phase_check_budget`.
   - If `split_phase` → **subdivide** the phase into smaller pieces that fit safely before executing.
   - If `stop_and_compact` → **STOP immediately**, save progress, and tell the user to `/compact` or open a new session.
3. **Execute ONLY ONE phase per turn**. Keep reads and edits strictly scoped to that phase.
4. **STOP gate after every phase**:
   - Summarize what was completed, verified, and what remains.
   - Ask explicitly: *"Phase N is done. Ready to continue to Phase N+1?"*
   - Never call `phase_advance` with `userConfirmed: true` until the user confirms.
