# Backend: Rust
- Stable Rust, Axum on Tokio. Layering: `Routes -> Handlers (Controllers) -> Services -> Repositories -> Models`, using structs and traits for OOP-style design.
- Official `mongodb` crate with one shared client. `serde` with `deny_unknown_fields`, `validator` crate for rules.
- Tower layers for signature, JWT, timeout, body limit and tracing. Typed errors with `thiserror`. No `unwrap` or `expect` on request paths; `#![forbid(unsafe_code)]`.
- `cargo test`, `cargo fmt`, `cargo clippy -- -D warnings`, `cargo audit`.
- Note: this is Rust with Axum. It is unrelated to the Astro frontend framework; the frontend stays Next.js.
- Names: PascalCase files and folders with `#![allow(non_snake_case)]` at the crate root. Keep `Cargo.toml`, `src/main.rs`, `src/lib.rs`, `mod.rs`, `tests/`. Functions and variables stay snake_case.
