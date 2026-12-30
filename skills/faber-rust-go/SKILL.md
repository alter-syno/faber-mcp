---
name: faber-rust-go
description: Entry point and router for Faber Rust & Go (10 specialist skills) — Systems programming in Rust & Go: borrow-checker patterns, Go concurrency, WebAssembly builds, crisp CLI design, gRPC/Protobuf, memory layout, async runtimes, error design, FFI, and tiny binaries.
---

# Faber Rust & Go Router (`faber-rust-go`)

> **Category:** Programming & Engineering · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Idiomatic ownership & explicit error handling, bounded concurrency with context cancellation, zero data races (`go test -race` / Clippy).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Systems programming in Rust & Go: borrow-checker patterns, Go concurrency, WebAssembly builds, crisp CLI design, gRPC/Protobuf, memory layout, async runtimes, error design, FFI, and tiny binaries.

- **Built for:** systems and backend engineers writing fast, memory-safe, concurrent Rust and Go services, CLIs, gRPC APIs, and WebAssembly.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-rust-borrow` | Idiomatic Rust Ownership, Lifetimes & Zero-Clone Refactoring | Solves borrow-checker fights cleanly using indices, borrowing splits, `Cow`, `Arc`, and clear ownership boundaries instead of blind `.clone()`. |
| `faber-go-concur` | Leak-Free Go Concurrency: Contexts, Channels & Worker Pools | Designs bounded goroutine pools, `errgroup`, graceful shutdown, and race-free state verified with `go test -race`. |
| `faber-wasm-build` | Lean Rust / Go WebAssembly (WASM) Browser & Edge Build Guide | Compiles fast, small `.wasm` modules with clean JS/TS bindings, minimal boundary copies, and `wasm-opt` size trimming. |
| `faber-cli-design` | Ergonomic, Scriptable Rust (`clap`) & Go (`cobra`) CLI Design | Builds fast CLIs with clean subcommands, `--json` machine output, exit codes, `NO_COLOR`, and helpful error messages. |
| `faber-grpc-proto` | Clean gRPC & Protocol Buffers Schema, Streaming & Deadlines | Designs backward-compatible `.proto` files, per-call deadlines, status codes, and safe server/client streaming. |
| `faber-mem-layout` | Cache-Friendly Struct Layout, Allocations & Zero-Copy Tuning | Cuts GC pauses (Go) and heap churn (Rust) by pre-allocating slices/Vecs, aligning struct fields, and using `pprof`/`criterion`. |
| `faber-async-rt` | Clean Async Runtime Design (Tokio / Axum) Without Blocking | Prevents Tokio executor starvation, lock-across-await deadlocks, and ungraceful shutdowns in async Rust services. |
| `faber-err-design` | Ergonomic Error Handling (`thiserror`/`anyhow` & Go `errors.Is`) | Structures actionable, debuggable errors that preserve root context for operators without leaking internal stack traces to end users. |
| `faber-ffi-bridge` | Safe Rust / Go / C FFI & Native Addon Boundary Guide | Designs minimal, panic-safe FFI boundaries (`extern "C"`, `cgo`, `napi-rs`, `PyO3`) without memory leaks or UB. |
| `faber-bin-shrink` | Fast Multi-Platform Release & Tiny Binary Optimization | Builds static, stripped, multi-arch Rust & Go release binaries (Linux/macOS/Windows) and tiny distroless/scratch Docker images. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-rust-go` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Rust & Go task do you need?
1. `faber-rust-borrow` — Idiomatic Rust Ownership, Lifetimes & Zero-Clone Refactoring
2. `faber-go-concur` — Leak-Free Go Concurrency: Contexts, Channels & Worker Pools
3. `faber-wasm-build` — Lean Rust / Go WebAssembly (WASM) Browser & Edge Build Guide
4. `faber-cli-design` — Ergonomic, Scriptable Rust (`clap`) & Go (`cobra`) CLI Design
5. `faber-grpc-proto` — Clean gRPC & Protocol Buffers Schema, Streaming & Deadlines
6. `faber-mem-layout` — Cache-Friendly Struct Layout, Allocations & Zero-Copy Tuning
7. `faber-async-rt` — Clean Async Runtime Design (Tokio / Axum) Without Blocking
8. `faber-err-design` — Ergonomic Error Handling (`thiserror`/`anyhow` & Go `errors.Is`)
9. `faber-ffi-bridge` — Safe Rust / Go / C FFI & Native Addon Boundary Guide
10. `faber-bin-shrink` — Fast Multi-Platform Release & Tiny Binary Optimization
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills, run them in clear sequential order: **Clarify → Fact-Check → Plan/Preview → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive, financial, or irreversible steps without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-legal-plain` or `faber-health-info` when requests cross into plain-language legal documents or general health literacy.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Fact-checked live specs, prices, fees, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets, passwords, OTPs, or unmasked PII leaked.
- [ ] Output is compact, human, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-rust-go` — *"Help me choose the right Faber Rust & Go skill. Ask me quick interactive questions first."*
- `/faber-rust-borrow` — *"Run idiomatic rust ownership, lifetimes & zero-clone refactoring with real verified baselines."*
- `/faber-bin-shrink` — *"Walk me through fast multi-platform release & tiny binary optimization step by step."*
