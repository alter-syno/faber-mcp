---
name: agent-optimizer
description: Optimizes AI agent token, context, and rate-limit usage by chopping large tasks into sequential phases, executing one phase at a time, and asking the user before proceeding to the next phase. Use when the user types /agent-optimizer or wants to prevent hitting agent limits on large tasks.
---

<img src="./logo.svg" alt="agent-optimizer logo" width="36" height="36" />

# Agent Optimizer

Prevent context bloat, wasted tool calls, and sudden rate/token limits by breaking work into disciplined, user-approved phases.

## 1. Chop the Task into Phases First
Before writing code on any multi-step or large request:
1. Analyze the goal and split it into **3 to 6 small, independent phases** (e.g., Phase 1: Schema & Config, Phase 2: Backend API, Phase 3: Frontend UI, Phase 4: Tests & Verification).
2. Present the phase plan to the user in a short bullet list and confirm if they want to adjust, reorder, or skip any phase before starting Phase 1.

## 2. Execute Strictly One Phase at a Time
For each phase:
1. **Focus only on the current phase** â€” do not touch files or pre-explore unrelated future phases.
2. **Read economically** â€” search for exact symbols/lines first (`rg` / batch search), then read only the needed line ranges (`<=150` lines) instead of entire files.
3. **Batch tool calls** â€” run independent reads, searches, or edits in parallel within the same turn to minimize round-trips and context growth.
4. **Verify the phase** â€” run only the targeted check/test for that phase (defer full-suite runs to the final phase unless needed).

## 3. Checkpoint & Ask Before Next Phase
When the current phase is complete:
1. Summarize concisely:
   - What changed in this phase (files & behavior)
   - What was verified
   - Any remaining edge cases
2. **Stop and ask the user** clearly:
   - Proceed to **Phase N+1**?
   - Modify or refine the current phase?
   - Skip a phase or stop here?
3. **Wait for the user's decision** before starting the next phase. Never auto-chain into the next phase unprompted.

## 4. Context & Limit Hygiene
- Suggest `/compact` (or a fresh session with a brief handoff summary) if a conversation grows past ~15 turns or heavy file/log output.
- Never paste huge command logs or full file contents into chat; report only relevant lines and exit status.
- See `references/PhaseProtocol.md` for handoff templates and phase-sizing guidelines.
## Companion MCP Tools (`faber-optimizer`)
When the `faber-optimizer` MCP server is available, use its tools directly:
- `estimate_tokens` — estimate token footprint for text/prompts before sending large payloads
- `plan_phases` — split a list of tasks into sequential phases (default 3 tasks/phase)
- `audit_context_budget` — scan a directory and rank the largest files by estimated token usage
