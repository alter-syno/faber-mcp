# Faber Rust & Go (`faber-rust-go`)

> **Programming & Engineering Suite · 11 Skills** (1 router + 10 specialists)
> Systems programming in Rust & Go: borrow-checker patterns, Go concurrency, WebAssembly builds, crisp CLI design, gRPC/Protobuf, memory layout, async runtimes, error design, FFI, and tiny binaries.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-rust-go`](./skills/faber-rust-go/SKILL.md) | Faber Rust & Go Router | Entry point that routes to the matching specialist skill |
| [`faber-rust-borrow`](./skills/faber-rust-borrow/SKILL.md) | Idiomatic Rust Ownership, Lifetimes & Zero-Clone Refactoring | Solves borrow-checker fights cleanly using indices, borrowing splits, `Cow`, `Arc`, and clear ownership boundaries instead of blind `.clone()`. |
| [`faber-go-concur`](./skills/faber-go-concur/SKILL.md) | Leak-Free Go Concurrency: Contexts, Channels & Worker Pools | Designs bounded goroutine pools, `errgroup`, graceful shutdown, and race-free state verified with `go test -race`. |
| [`faber-wasm-build`](./skills/faber-wasm-build/SKILL.md) | Lean Rust / Go WebAssembly (WASM) Browser & Edge Build Guide | Compiles fast, small `.wasm` modules with clean JS/TS bindings, minimal boundary copies, and `wasm-opt` size trimming. |
| [`faber-cli-design`](./skills/faber-cli-design/SKILL.md) | Ergonomic, Scriptable Rust (`clap`) & Go (`cobra`) CLI Design | Builds fast CLIs with clean subcommands, `--json` machine output, exit codes, `NO_COLOR`, and helpful error messages. |
| [`faber-grpc-proto`](./skills/faber-grpc-proto/SKILL.md) | Clean gRPC & Protocol Buffers Schema, Streaming & Deadlines | Designs backward-compatible `.proto` files, per-call deadlines, status codes, and safe server/client streaming. |
| [`faber-mem-layout`](./skills/faber-mem-layout/SKILL.md) | Cache-Friendly Struct Layout, Allocations & Zero-Copy Tuning | Cuts GC pauses (Go) and heap churn (Rust) by pre-allocating slices/Vecs, aligning struct fields, and using `pprof`/`criterion`. |
| [`faber-async-rt`](./skills/faber-async-rt/SKILL.md) | Clean Async Runtime Design (Tokio / Axum) Without Blocking | Prevents Tokio executor starvation, lock-across-await deadlocks, and ungraceful shutdowns in async Rust services. |
| [`faber-err-design`](./skills/faber-err-design/SKILL.md) | Ergonomic Error Handling (`thiserror`/`anyhow` & Go `errors.Is`) | Structures actionable, debuggable errors that preserve root context for operators without leaking internal stack traces to end users. |
| [`faber-ffi-bridge`](./skills/faber-ffi-bridge/SKILL.md) | Safe Rust / Go / C FFI & Native Addon Boundary Guide | Designs minimal, panic-safe FFI boundaries (`extern "C"`, `cgo`, `napi-rs`, `PyO3`) without memory leaks or UB. |
| [`faber-bin-shrink`](./skills/faber-bin-shrink/SKILL.md) | Fast Multi-Platform Release & Tiny Binary Optimization | Builds static, stripped, multi-arch Rust & Go release binaries (Linux/macOS/Windows) and tiny distroless/scratch Docker images. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-rust-go`)
- **Local Installer:** Select `faber-rust-go` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
