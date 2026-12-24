---
name: faber-phase
description: Token-aware phased implementation workflow that chops large tasks into phases sized to fit the available token/usage budget, executes ONE phase at a time, checks remaining usage, splits oversized phases automatically, and STOPS after every phase to ask the user before continuing. Use when the user types /faber-phase.
---

# Faber Phase

## What this does
Splits a big job into small parts and stops after each one so you stay in control.

## How to ask
```
/faber-phase build login and dashboard
/faber-phase continue
```

## Words used here
| Word | Meaning |
|---|---|
| Phase | A small part that can be tested alone |
| Token | The unit AI usage is measured in |
| Buffer | Spare budget kept for surprises |

## Hard rules
1. Execute ONE phase per turn.
2. Never call `phase_advance` with `userConfirmed: true` until the user says to continue.
3. A phase with a failing check is not done.
4. Never skip security or tests to save tokens.
5. Token numbers are estimates; do not claim to know remaining usage unless a tool reports it.

## Tools
These MCP tools belong to the `faber-phase` server. Use them when they are available. If they are not, do the same work with normal file search, reads and commands, follow the same rules, and say the tools were unavailable. NEVER invent a tool result.

| Tool | Does |
|---|---|
| `phase_plan` | Sizes phases to `budgetTokens` with `reservedPercent` buffer; saves `.faber-phase.json` |
| `phase_check_budget` | Returns `proceed`, `split_phase` or `stop_and_compact` |
| `phase_get_state` | Reads progress |
| `phase_advance` | Marks done; needs `userConfirmed: true` |

## Steps
1. Read existing state, if any, before planning again.
2. Plan small testable phases, keeping 25% headroom. Show them and wait.
3. Check budget. `split_phase`: divide it. `stop_and_compact`: save progress and give a handoff for a new session.
4. Do only the current phase and verify it.
5. Report done, verified and remaining, then ask: "Ready for Phase N+1?"

## Without the tools
Keep the phase list and status in `.faber-phase.json` yourself. Add it to `.gitignore`.

## Related
Do not run this together with `agent-optimizer`; they do the same job.

## Guide and examples
### Example plan
| # | Phase | Done when |
|---|---|---|
| 1 | Database and env | Migration runs locally |
| 2 | Sign in API | Tests pass |
| 3 | Sign in screen | Works on phone and desktop |
| 4 | Protection and QA | Private pages need login |

### Good phase
One result, a few files, one way to check it.
### Stop message
```
Phase 2 of 4 done: sign in API
Changed: AuthController, AuthService
Checked: 8 tests passed
Not checked: real Google sign in
Ready to continue to Phase 3?
```

## Done when
- [ ] Phase result works
- [ ] Check was actually run
- [ ] Progress saved
- [ ] User asked before continuing

## Example report (format only, never copy the results)
```
Plan: 4 phases
Current: 2 (done)
Next: sign in screen
```

## If something goes wrong
| Problem | What to do |
|---|---|
| Phase too big | Split it before starting |
| New chat lost context | Read `.faber-phase.json` first |

## Talking to the user
Use short sentences and plain words. Explain any technical term. Say what you did, what you did not do, and what the user must do next.
