# Data, jobs, tests, deploy
- Constraints, indexes and versioned migrations. Never edit an applied migration. Back up before risky changes.
- Use row-level security where the database supports it; otherwise enforce ownership in one data layer.
- Database account with least privilege.
- Cache shared data only; never share one user's data.
- Jobs must be safe to repeat. Verify what the free host offers for workers and schedules.
- Test only the requested scope plus affected auth checks, with a test database and synthetic data.
- No secrets or personal paths in logs, reports or screenshots.
- Docker: multi-stage, non-root, ignore env files. Order: migrations, server, client.
- Deploy only when asked. Check current free limits and commercial-use terms.
