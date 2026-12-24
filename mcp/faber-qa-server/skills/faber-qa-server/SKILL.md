---
name: faber-qa-server
description: Strict backend server QA audit checking fast fetch, blocking I/O, traffic bottlenecks, rate limiting, caching, pagination, error handling, CORS, structure, and optional OOP architecture. Use when the user types /faber-qa-server.
---

# Faber QA Server

## What this does
Checks your server for slowness, crashes and security holes.

## How to ask
```
/faber-qa-server audit Server/
/faber-qa-server why is this endpoint slow
```

## Words used here
| Word | Meaning |
|---|---|
| Blocking | Work that makes other requests wait |
| Rate limit | Maximum requests in a period |
| Connection pool | Reused database connections |
| Graceful shutdown | Finishing current requests before stopping |

## Hard rules
1. Audit first; ask before editing.
2. Ask before the OOP check.
3. Confirm each finding in code. Never print secrets.
4. No load tests against production or systems the user does not own.

## Tools
These MCP tools belong to the `faber-qa-server` server. Use them when they are available. If they are not, do the same work with normal file search, reads and commands, follow the same rules, and say the tools were unavailable. NEVER invent a tool result.

| Tool | Does |
|---|---|
| `qa_server_scan` | Scans backend files; `checkOop` flag |
| `qa_server_checklist` | Full checklist |

## Steps
1. Identify the language and framework; apply its equivalents.
2. Ask: "Do you want me to check OOP structure?" No means `checkOop: false`.
3. Scan and confirm.
4. Report `file:line`, severity, impact and fix.

## Checks
- Speed: timeouts on outbound calls (`AbortSignal.timeout()` in JS), parallel independent I/O, no blocking calls in request handlers
- Traffic: pagination caps, rate limits, connection pools, safe caching
- Reliability: no empty catch, consistent errors, graceful shutdown, health route
- Security: authentication and ownership, input validation, restricted CORS, masked logs
- Structure: routes, controllers, services, models separated

Scanner matches can miss things in non-JavaScript code; review it by hand.

## Guide and examples
### Bad and good
```js
for (const id of ids) users.push(await getUser(id));      // slow, one by one
const users = await getUsersByIds(ids);                   // one query
await fetch(url, { signal: AbortSignal.timeout(5000) });  // cannot hang forever
```
Use `Promise.all` only for a small, limited number of calls.
### Status codes
400/422 bad input, 401 not signed in, 403 not allowed, 404 missing, 429 too many, 500 server fault.
### Health route
`GET /health` returns a simple OK with no internal details.

## Done when
- [ ] Lists are limited
- [ ] Outbound calls have timeouts
- [ ] Private routes check ownership
- [ ] Errors hide internals

## Example report (format only, never copy the results)
```
High: no rate limit on sign in, AuthRoutes.ts:12
Medium: N+1 in OrderService.ts:30
OOP check: skipped
```

## If something goes wrong
| Problem | What to do |
|---|---|
| Cannot find routes | Ask which framework and entry file |
| Speed unclear | Measure before and after; do not guess |

## Talking to the user
Use short sentences and plain words. Explain any technical term. Say what you did, what you did not do, and what the user must do next.
