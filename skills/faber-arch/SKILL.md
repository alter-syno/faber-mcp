---
name: faber-arch
description: Entry point and router for Faber Arch (10 specialist skills) — System design & distributed architecture: system blueprints, data modeling, caching strategies, queues, rate limiting, idempotency, event-driven flows, API versioning, multi-tenancy, and ADRs.
---

# Faber Arch Router (`faber-arch`)

> **Category:** Programming & Engineering · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Right-sized architecture (modular monolith before premature microservices), explicit SLOs/failure modes, RFC/ADR documentation, verify live cloud limits (`[VERIFY]`).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
System design & distributed architecture: system blueprints, data modeling, caching strategies, queues, rate limiting, idempotency, event-driven flows, API versioning, multi-tenancy, and ADRs.

- **Built for:** software engineers and tech leads designing resilient APIs, databases, caches, queues, and scalable distributed systems.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-sys-design` | Pragmatic System Architecture & Capacity Blueprint | Designs end-to-end architectures grounded in real QPS, storage math, failure modes, and team size instead of over-engineered buzzwords. |
| `faber-db-model` | Relational & Document Data Modeling & Access Patterns | Models normalized schemas, foreign keys, composite indexes, and denormalized read views matched to your actual queries. |
| `faber-cache-strat` | Caching Strategy, TTL & Invalidation Blueprint | Designs cache-aside, write-through, HTTP CDN caching, and stampede protection without stale-data nightmares. |
| `faber-queue-design` | Background Job Queues, Retries & Dead-Letter Design | Moves slow emails, webhooks, PDFs, and AI calls off HTTP request paths using safe retries, backoff, and DLQs. |
| `faber-rate-limit` | API Rate Limiting, Quotas & Abuse-Protection Design | Designs token-bucket / sliding-window rate limits per IP, API key, and tenant with clean `429` + `Retry-After` headers. |
| `faber-idempotency` | Idempotency Keys & Safe Retry Engineering | Prevents duplicate charges, double orders, and race-condition replays across flaky mobile networks and webhook retries. |
| `faber-event-driven` | Event-Driven Architecture & Outbox Pattern Guide | Designs clean domain events, transactional outbox publishing, and schema evolution without distributed-monolith spaghetti. |
| `faber-api-version` | Backward-Compatible API Versioning & Deprecation Plan | Chooses clean URL/header/date versioning, deprecation headers, and zero-downtime migration paths for public or mobile APIs. |
| `faber-multi-tenant` | Multi-Tenant SaaS Isolation & Tenant-Routing Design | Compares shared-DB with RLS, schema-per-tenant, and DB-per-tenant on security, cost, noisy-neighbor isolation, and migrations. |
| `faber-adr-write` | Architecture Decision Record (ADR) Writer | Writes crisp, 1-page Architecture Decision Records capturing context, real alternatives considered, trade-offs, and revisit triggers. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-arch` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber Arch task do you need?
1. `faber-sys-design` — Pragmatic System Architecture & Capacity Blueprint
2. `faber-db-model` — Relational & Document Data Modeling & Access Patterns
3. `faber-cache-strat` — Caching Strategy, TTL & Invalidation Blueprint
4. `faber-queue-design` — Background Job Queues, Retries & Dead-Letter Design
5. `faber-rate-limit` — API Rate Limiting, Quotas & Abuse-Protection Design
6. `faber-idempotency` — Idempotency Keys & Safe Retry Engineering
7. `faber-event-driven` — Event-Driven Architecture & Outbox Pattern Guide
8. `faber-api-version` — Backward-Compatible API Versioning & Deprecation Plan
9. `faber-multi-tenant` — Multi-Tenant SaaS Isolation & Tenant-Routing Design
10. `faber-adr-write` — Architecture Decision Record (ADR) Writer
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
- `/faber-arch` — *"Help me choose the right Faber Arch skill. Ask me quick interactive questions first."*
- `/faber-sys-design` — *"Run pragmatic system architecture & capacity blueprint with real verified baselines."*
- `/faber-adr-write` — *"Walk me through architecture decision record (adr) writer step by step."*
