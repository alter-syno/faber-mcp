---
name: faber-mem-layout
description: Cuts GC pauses (Go) and heap churn (Rust) by pre-allocating slices/Vecs, aligning struct fields, and using `pprof`/`criterion`. Part of Faber Rust & Go (Programming & Engineering).
---

# Cache-Friendly Struct Layout, Allocations & Zero-Copy Tuning (`faber-mem-layout`)

> **Suite:** Faber Rust & Go · **Category:** Programming & Engineering · **Standards:** Idiomatic ownership & explicit error handling, bounded concurrency with context cancellation, zero data races (`go test -race` / Clippy).
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Cuts GC pauses (Go) and heap churn (Rust) by pre-allocating slices/Vecs, aligning struct fields, and using `pprof`/`criterion`.

- **Target audience:** systems and backend engineers writing fast, memory-safe, concurrent Rust and Go services, CLIs, gRPC APIs, and WebAssembly.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Cache-Friendly Struct Layout, Allocations & Zero-Copy Tuning:
1. Language (Rust / Go) & hot-path code/struct: ____
2. Current bottleneck (high RSS, GC CPU %, latency spikes): ____
3. Data volume per second: ____
4. Benchmark harness available?: ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Language (Rust / Go) & hot-path code/struct | Required before finalizing | Ask once if missing |
| 2 | Current bottleneck (high RSS, GC CPU %, latency spikes) | Required before finalizing | Ask once if missing |
| 3 | Data volume per second | Required before finalizing | Ask once if missing |
| 4 | Benchmark harness available? | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Benchmark First (`criterion` / `go test -bench -benchmem`)** | Measure `allocs/op` and `B/op` BEFORE optimizing — eliminating heap allocations in hot loops yields the biggest real wins | Verify online / official primary source when live |
| **Pre-Allocate & Reuse Buffers** | Use `Vec::with_capacity(n)` / `make([]T, 0, n)` and `sync.Pool` (Go) for hot temporary buffers; order Go struct fields largest-to-smallest to eliminate alignment padding | Verify online / official primary source when live |
| **Avoid Hidden String/Interface Boxing** | Watch for `fmt.Sprintf`, `[]byte(str)` copies, and interface escapes (`go build -gcflags=-m`) in tight loops | Verify online / official primary source when live |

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

1. **Avoid:** Micro-optimizing a startup function called once while ignoring 500 allocations/request in the HTTP middleware.
2. **Avoid:** Re-slicing a 10 MB byte slice down to 10 bytes in Go and pinning the entire 10 MB backing array in memory forever!

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Benchmark First (`criterion` / `go test -bench -benchmem`)) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Micro-optimizing a startup function called once while ignoring 500 allocations/request in ).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Cache-Friendly Struct Layout, Allocations & Zero-Copy Tuning — Summary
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
- `/faber-mem-layout` — *"Help me with cache-friendly struct layout, allocations & zero-copy tuning. Ask me the quick interactive questions first."*
- `/faber-mem-layout` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-mem-layout` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
