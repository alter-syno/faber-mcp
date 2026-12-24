# Data, jobs, tests and deployment

## Supabase Postgres (Prisma)
- Enable RLS on every table in a SQL migration; deny by default; policies use `auth.uid()`. Revoke unneeded `anon` access.
- Prisma's database role can bypass RLS, so every Prisma query must also filter by user id.
- Use the pooled connection for the app and the direct connection for migrations.
- Real foreign keys, unique constraints and indexes. Change schema only through committed migrations.

## MongoDB (Atlas free tier)
- MongoDB has no RLS. Enforce ownership in one base repository that always adds `OwnerId`, and test that user A cannot reach user B's data.
- Database user with access to this database only.
- Relational design: references by id, embed only small owned data, transactions for multi-document changes.
- `$jsonSchema` validators, indexes for every filter and sort (start with `OwnerId`), unique indexes, TTL indexes for temporary data.
- Versioned, repeatable migrations in `Migrations/`, recorded in a `Migrations` collection, run once per release. Never edit an applied migration.
- Atlas network access: restrict as far as the free host allows. If it must be open, say so as a risk and rely on strong credentials and TLS.

## Cache
- Client: TanStack Query with stale times; deduplicate requests; invalidate after writes.
- Next/server: cache shared public data only. Never cache one user's data under a shared key.

## Keep-alive and free jobs
Render free web services sleep after 15 minutes without inbound traffic. Build this into the server:
- A `KeepAlive` class in `Jobs/` that, when `KEEP_ALIVE_ENABLED=true`, requests `KEEP_ALIVE_URL` (the server's public `/Health`) every 10 minutes. Start it on boot, stop it on shutdown, add a timeout, log failures only. With several server processes, run it in one only.
- `/Health` is public, unsigned, rate limited and returns only "ok".
- A self-ping cannot wake a sleeping server, so a GitHub Actions schedule also calls `/Health` as a backup after restarts.
- A `JobRunner` in the same server processes the Mongo `Jobs` collection (status, run time, attempts, lock expiry, idempotency key). Jobs must survive restarts and be safe to repeat. The signed `Jobs/Run` endpoint with `JOBS_SECRET` is the backup trigger.
- Render gives 750 free instance hours per workspace per month: enough for ONE always-on service. Enable keep-alive on only one project at a time.
- Keep-alive is a grey area under Render's acceptable use rules and could get a service suspended. The env flag turns it off.

## Free-tier limits to tell the user
- Vercel Hobby is for personal, non-commercial use only.
- Render free: cold start of about a minute, no permanent disk. Show a friendly "Waking things up" skeleton state with retry.
- Re-check Supabase, Atlas, Brevo, Cloudinary and Upstash limits before launch.

## Deployment
- Multi-stage Dockerfile, non-root user, `.dockerignore` excluding env files and tests, listen on `PORT`, health check.
- `render.yaml` with secrets marked `sync: false`. Frontend root on Vercel is `Client/`.
- Deploy order: migrations, server, client. Do not deploy unless the user asks.

## Tests
- Test keep-alive with a fake clock; never call real URLs.
- Vitest for units, Playwright for user flows, the server's test tool for the API.
- Test only the scope of the request, plus auth and ownership checks it affects. Do not add unrelated suites.
- Use a separate test database and fake email and upload services. Never run against production.
- Use synthetic data. Relative paths only. No home directory, developer paths, env values or tokens in code, logs, snapshots, screenshots, traces or reports.
- Git-ignore `test-results/`, `playwright-report/`, saved auth state and coverage.
