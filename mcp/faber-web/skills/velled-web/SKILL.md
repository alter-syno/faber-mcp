---
name: velled-web
description: Production-grade full-stack builder for the VelledWeb project (Next.js + Bun frontend, Laravel (PHP) backend, Supabase auth, MongoDB). Use when the user types /velled-web or asks to build, change, test, secure or deploy anything in VelledWeb.
---

<img src="./logo.svg" alt="velled-web logo" width="36" height="36" />

# VelledWeb

This is a PRODUCTION build. Never produce generic scaffolds, placeholder logic, `TODO` stubs, fake data presented as real, or template-looking UI.

## Read before writing code
Read the files in `references/` that apply to the task. Always read `Rules.md`.

| File | Read when |
|---|---|
| `references/Rules.md` | Every task |
| `references/Structure.md` | Creating or moving files |
| `references/Backend.md` | Server work (Laravel) |
| `references/Auth.md` | Sign up, sign in, OAuth, profile, password, session |
| `references/Security.md` | Any endpoint, input, data, upload, email or secret |
| `references/Cookies.md` | Cookies, session, preferences, consent banner |
| `references/UiAndQa.md` | Any screen or component |
| `references/DataAndDeploy.md` | Database, migrations, cache, jobs, Docker, deploy, tests |

## Stack
- Frontend: Next.js (App Router), Bun, TypeScript strict, Tailwind CSS, shadcn/ui, Motion (Framer Motion), Prisma, Supabase Auth, Prettier, Vitest, Playwright, Vercel
- Backend: Laravel (PHP), MongoDB, Docker, Render
- Services: Google Cloud Console (OAuth), Cloudinary (all images), Brevo (all email), Upstash Redis (rate limits and shared cache, free tier)

## Priority when rules disagree
1. Security rules
2. The user's current request
3. `references/Backend.md` for anything specific to Laravel
4. The other references

## Workflow
1. Restate the request in one or two lines and list the files you will touch.
2. Ask only if a wrong guess would lose data, weaken security or cost money.
3. Check current official docs for the installed versions before using an API. Do not guess package names or versions.
4. Build the whole feature: validators on both ends, authorization, rate limit, confirmation dialog, toast, skeleton, error and empty states.
5. Test only what the request touches.
6. Run format, lint, type check and build. Fix every failure.
7. Report what changed, what was verified, what was NOT verified, and manual steps left.

## Definition of done
- [ ] Both ends validate the input
- [ ] Ownership is checked on the server
- [ ] Rate limit applied
- [ ] No secret or URL hardcoded; `.env.example` updated
- [ ] Skeleton matches the real layout
- [ ] Destructive or changing actions ask Yes / No
- [ ] User-facing messages are plain language
- [ ] Works at 360px, 768px and 1440px
- [ ] Format, lint, types, tests and build pass

Never claim something is unhackable. Report real remaining risks.
## Companion MCP Tools (`faber-web`)
When the `faber-web` MCP server is available, use it to confirm stack & project readiness first:
- `web_detect_stack` — detect the repository's frontend/backend stack and matching Faber skill
- `web_list_stacks` — list all supported Faber web stacks
- `web_audit_hygiene` — check `.env.example`, `.gitignore`, `README.md`, `Dockerfile`/`compose`, `.github/workflows`, and `AGENTS.md`
