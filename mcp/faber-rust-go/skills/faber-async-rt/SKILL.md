---
name: faber-async-rt
description: Prevents Tokio executor starvation, lock-across-await deadlocks, and ungraceful shutdowns in async Rust services. Part of Faber Rust & Go (Programming & Engineering).
---

# Clean Async Runtime Design (Tokio / Axum) Without Blocking (`faber-async-rt`)

> **Suite:** Faber Rust & Go · **Category:** Programming & Engineering · **Standards:** Idiomatic ownership & explicit error handling, bounded concurrency with context cancellation, zero data races (`go test -race` / Clippy).
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Prevents Tokio executor starvation, lock-across-await deadlocks, and ungraceful shutdowns in async Rust services.

- **Target audience:** systems and backend engineers writing fast, memory-safe, concurrent Rust and Go services, CLIs, gRPC APIs, and WebAssembly.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Clean Async Runtime Design (Tokio / Axum) Without Blocking:
1. Framework (Axum / Tonic / Actix / Tokio): ____
2. Workload (HTTP/WS, DB `sqlx`, CPU work, file I/O): ____
3. Current symptom (stalled requests, `Send` errors, shutdown hangs): ____
4. Concurrency target: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Framework (Axum / Tonic / Actix / Tokio) | Required before finalizing | Ask once if missing |
| 2 | Workload (HTTP/WS, DB `sqlx`, CPU work, file I/O) | Required before finalizing | Ask once if missing |
| 3 | Current symptom (stalled requests, `Send` errors, shutdown hangs) | Required before finalizing | Ask once if missing |
| 4 | Concurrency target | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Never Block Async Worker Threads!** | Offload CPU-heavy work (Argon2, image resize, big JSON/sync FS) to `tokio::task::spawn_blocking` so async I/O workers never stall | Verify online / official primary source when live |
| **Don't Hold `std::sync::Mutex` Across `.await`** | Keep lock guards scoped tightly before `.await` (use `std::sync::Mutex` for fast sync-only critical sections; `tokio::sync` only when genuinely needed across `.await`) | Verify online / official primary source when live |
| **Graceful Shutdown + Bounded Channels** | Always use bounded `mpsc::channel(cap)` for backpressure and wire `SIGTERM`/`Ctrl+C` drain signals | Verify online / official primary source when live |

## 5. Step-by-Step Execution Protocol

1. **Gather missing context** — trigger the Interactive Ask-First Q&A Gate (Section 2) with an optional free-text input field.
2. **Fact-check online first** — verify live prices, policies, flags, standards, or real titles/specs online before citing them.
3. **Screen safety & high-stakes limits first** — surface electrical, medical, legal, financial, privacy, or data-loss boundaries immediately.
4. **Apply exact baselines** — follow Section 4 rules strictly and show units/math (`Formula -> Values -> Result`) whenever calculating.
5. **Separate verified facts from estimates** — tag assumptions `[ESTIMATE]` and unverified external details `[VERIFY]`.
6. **Deliver crisp, usable output** — use tables, checklists, and ready-to-use scripts rather than padded essays.
7. **Run pre-answer audit** — verify every item in Section 7 and strip all AI filler.
8. **Offer one clear next step** — ask which single item the user wants to refine, verify, or act on next.

## 6. Common Failure Modes & Traps

1. **Avoid:** Running synchronous `std::thread::sleep` or heavy compression directly inside an async Axum handler.
2. **Avoid:** Using unbounded channels that OOM the server under slow consumers.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Never Block Async Worker Threads!) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Running synchronous `std::thread::sleep` or heavy compression directly inside an async Axu).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Clean Async Runtime Design (Tokio / Axum) Without Blocking — Summary
- **Goal / Context:** <1 concise line>
- **Safety / Important Flags:** <None OR exact red flag>

### Action Plan / Table
| Item | Exact Recommendation / Formula / Script | Note |
| :--- | :--- | :--- |
| ... | ... | ... |

### Next Concrete Step
1. <Immediate highest-impact action>
2. <Verification step>
3. <Follow-up check>
```

## 9. When to Hand Off / Escalate
- **Safety, medical, legal, licensed-trade, or crisis boundaries:** Clearly state when a qualified doctor, lawyer, CPA, licensed electrician/plumber, or emergency responder is required — never bluff past safety boundaries.
- **Related suite router:** Return to `faber-rust-go` when the user's request shifts to another task inside Faber Rust & Go.
- **Blunt literal mode:** If the user asks *"tell me literally"* or requests strict verification, apply `faber-literal` discipline — direct verified facts or honest uncertainty, zero sugar-coating.

## 10. Online Fact-Check & Source Priority
- **Check first:** Official manufacturer manuals, `.gov` agency portals, recognized standards bodies, or live product/pricing pages.
- **Mark clearly:** Tag any live price, fee, regulation, or version-dependent limit you could not verify right now with `[VERIFY]`.
- **Never fabricate:** Zero guessed citations, invented percentages, or fake URLs.

## 11. Quick Prompt Examples
- `/faber-async-rt` — *"Help me with clean async runtime design (tokio / axum) without blocking. Ask me the quick interactive questions first."*
- `/faber-async-rt` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-async-rt` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
