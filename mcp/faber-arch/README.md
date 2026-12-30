# Faber Arch (`faber-arch`)

> **Programming & Engineering Suite · 11 Skills** (1 router + 10 specialists)
> System design & distributed architecture: system blueprints, data modeling, caching strategies, queues, rate limiting, idempotency, event-driven flows, API versioning, multi-tenancy, and ADRs.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-arch`](./skills/faber-arch/SKILL.md) | Faber Arch Router | Entry point that routes to the matching specialist skill |
| [`faber-sys-design`](./skills/faber-sys-design/SKILL.md) | Pragmatic System Architecture & Capacity Blueprint | Designs end-to-end architectures grounded in real QPS, storage math, failure modes, and team size instead of over-engineered buzzwords. |
| [`faber-db-model`](./skills/faber-db-model/SKILL.md) | Relational & Document Data Modeling & Access Patterns | Models normalized schemas, foreign keys, composite indexes, and denormalized read views matched to your actual queries. |
| [`faber-cache-strat`](./skills/faber-cache-strat/SKILL.md) | Caching Strategy, TTL & Invalidation Blueprint | Designs cache-aside, write-through, HTTP CDN caching, and stampede protection without stale-data nightmares. |
| [`faber-queue-design`](./skills/faber-queue-design/SKILL.md) | Background Job Queues, Retries & Dead-Letter Design | Moves slow emails, webhooks, PDFs, and AI calls off HTTP request paths using safe retries, backoff, and DLQs. |
| [`faber-rate-limit`](./skills/faber-rate-limit/SKILL.md) | API Rate Limiting, Quotas & Abuse-Protection Design | Designs token-bucket / sliding-window rate limits per IP, API key, and tenant with clean `429` + `Retry-After` headers. |
| [`faber-idempotency`](./skills/faber-idempotency/SKILL.md) | Idempotency Keys & Safe Retry Engineering | Prevents duplicate charges, double orders, and race-condition replays across flaky mobile networks and webhook retries. |
| [`faber-event-driven`](./skills/faber-event-driven/SKILL.md) | Event-Driven Architecture & Outbox Pattern Guide | Designs clean domain events, transactional outbox publishing, and schema evolution without distributed-monolith spaghetti. |
| [`faber-api-version`](./skills/faber-api-version/SKILL.md) | Backward-Compatible API Versioning & Deprecation Plan | Chooses clean URL/header/date versioning, deprecation headers, and zero-downtime migration paths for public or mobile APIs. |
| [`faber-multi-tenant`](./skills/faber-multi-tenant/SKILL.md) | Multi-Tenant SaaS Isolation & Tenant-Routing Design | Compares shared-DB with RLS, schema-per-tenant, and DB-per-tenant on security, cost, noisy-neighbor isolation, and migrations. |
| [`faber-adr-write`](./skills/faber-adr-write/SKILL.md) | Architecture Decision Record (ADR) Writer | Writes crisp, 1-page Architecture Decision Records capturing context, real alternatives considered, trade-offs, and revisit triggers. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-arch`)
- **Local Installer:** Select `faber-arch` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
