---
name: faber-rust-borrow
description: Solves borrow-checker fights cleanly using indices, borrowing splits, `Cow`, `Arc`, and clear ownership boundaries instead of blind `.clone()`. Part of Faber Rust & Go (Programming & Engineering).
---

# Idiomatic Rust Ownership, Lifetimes & Zero-Clone Refactoring (`faber-rust-borrow`)

> **Suite:** Faber Rust & Go · **Category:** Programming & Engineering · **Standards:** Idiomatic ownership & explicit error handling, bounded concurrency with context cancellation, zero data races (`go test -race` / Clippy).
> Read `references/rules.md` first. Apply verified real-world facts and primary standards only — **check online before stating live prices, policies, specs, or limits; never guess.**

## 1. Mission & Non-Slop Standard
Solves borrow-checker fights cleanly using indices, borrowing splits, `Cow`, `Arc`, and clear ownership boundaries instead of blind `.clone()`.

- **Target audience:** systems and backend engineers writing fast, memory-safe, concurrent Rust and Go services, CLIs, gRPC APIs, and WebAssembly.
- **Style:** Direct, practical, human, non-generic, zero corporate fluff, zero AI clichés.
- **Strict online fact-check mandate:** Whenever web search or official documentation is available, verify time-sensitive facts, fees, product specs, local rules, or technical syntax online FIRST. Tag any unverified detail `[VERIFY]` honestly — never bluff.
- **Token optimization:** Lead with the actionable table, checklist, or script; keep explanations tight and scannable.

## 2. Interactive Ask-First Q&A Gate (ALL AI Agents)
If key inputs below are missing, **STOP and ask FIRST** before generating a full plan, script, or recommendation.

- **Gemini / Claude / ChatGPT / IDEs with interactive choice UI:** Trigger native clickable choice buttons / Q&A widgets **plus an optional free-text input field** so the user can add extra context.
- **Plain chat fallback:** Present concise numbered choices plus a blank fill-in line (`____`) and an optional custom-note line (`____`).

```text
Quick setup for Idiomatic Rust Ownership, Lifetimes & Zero-Clone Refactoring:
1. Pasted compiler error (`E0382`, `E0502`, `E0597`, lifetime error) or snippet: ____
2. Context (sync / async Tokio / GUI / parser): ____
3. Performance sensitivity: ____
4. Rust edition (`2021` / `2024`): ____
Output format: [ Quick checklist (recommended) / Full worked plan / Ready-to-use template or script ]
Optional extra note or constraint (leave blank if none): ____
```

Skip asking ONLY if the user already gave every required input or explicitly wrote **"skip"** / **"use defaults"**.

## 3. Required Inputs Matrix

| # | Input | Why It Matters | Default / Fallback |
| :---: | :--- | :--- | :--- |
| 1 | Pasted compiler error (`E0382`, `E0502`, `E0597`, lifetime error) or snippet | Required before finalizing | Ask once if missing |
| 2 | Context (sync / async Tokio / GUI / parser) | Required before finalizing | Ask once if missing |
| 3 | Performance sensitivity | Required before finalizing | Ask once if missing |
| 4 | Rust edition (`2021` / `2024`) | Required before finalizing | Ask once if missing |
| 5 | Optional extra note or constraint | Captures edge cases without extra turns | Optional (`____`) |

## 4. Verified Domain Baselines & Practical Rules

| Metric / Rule | Real-World Baseline / Standard | Verification Note |
| :--- | :--- | :--- |
| **Design Data Ownership Top-Down** | Avoid self-referential structs and tangled `&'a mut` graphs — own data cleanly in a parent struct/arena and pass slices (`&[T]`, `&str`) or IDs downward | Verify online / official primary source when live |
| **Smart Zero-Copy Tools** | Use `Cow<'_, str>` for mostly-borrowed strings, split struct borrows by accessing distinct fields directly, and use `Arc<T>` / channels across async tasks | Verify online / official primary source when live |
| **Pragmatic `.clone()` Is Fine on Cold Paths** | Don't distort an entire API with 4 lifetime parameters just to avoid cloning one 20-byte config string at startup | Verify online / official primary source when live |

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

1. **Avoid:** Wrapping everything in `Arc<Mutex<RefCell<...>>>` to fight the borrow checker.
2. **Avoid:** Putting `.unwrap()` in production library/server code instead of propagating `Result`.

## 7. Pre-Answer Action Checklist

- [ ] Verify all required user inputs were gathered via the Ask-First Q&A Gate (or explicit defaults listed).
- [ ] Check version-sensitive facts, fees, specs, or policies online first and mark anything unverified `[VERIFY]`.
- [ ] Apply the primary baseline (Design Data Ownership Top-Down) accurately with exact units/numbers.
- [ ] Confirm zero trap regressions (especially: Wrapping everything in `Arc<Mutex<RefCell<...>>>` to fight the borrow checker).
- [ ] Keep output compact, scannable, and free of generic AI filler or unverified claims.

## 8. Compact Output Template

```markdown
### Idiomatic Rust Ownership, Lifetimes & Zero-Clone Refactoring — Summary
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
- `/faber-rust-borrow` — *"Help me with idiomatic rust ownership, lifetimes & zero-clone refactoring. Ask me the quick interactive questions first."*
- `/faber-rust-borrow` — *"Audit what I shared below using real standards, catch traps, and return a clean action table."*
- `/faber-rust-borrow` — *"Fact-check these details online first and mark anything uncertain with [VERIFY]."*
