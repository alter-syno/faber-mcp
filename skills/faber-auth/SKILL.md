---
name: faber-auth
description: Debug local authentication issues — decode JWT headers/payloads, check token expiry, audit Set-Cookie security flags, and inspect local CORS preflight headers via the faber-auth MCP server.
---

# Faber Auth — Agent Skill Guide

Use `faber-auth` whenever troubleshooting 401/403 errors, session cookies, expired tokens, or CORS failures locally.

## Tools
- `jwt_decode` — decode JWT header & payload and report `expired` / `expiresAt` without verifying or exposing signing secrets.
- `cookie_audit` — inspect a `Set-Cookie` header for `HttpOnly`, `Secure`, and `SameSite` flags and list warnings.
- `cors_check` — send a local `OPTIONS` preflight request and inspect `Access-Control-Allow-*` headers.

## Safety Rules
1. Never print raw signing secrets, private keys, or full live session cookies back into chat summaries or commits.
2. `cors_check` targets local hosts (`127.0.0.1`, `localhost`, `::1`) by default.
3. Explain concrete fixes for each warning (e.g., add `HttpOnly; Secure; SameSite=Lax` in production).
