# Core rules

## Code
- Object-oriented, layered server. Small classes with one job. Dependencies passed through constructors.
- Reuse before writing. Extract when the same logic appears twice. Shorter is good only when still readable.
- No `any`, no swallowed errors, no dead code, no commented-out blocks.
- One API client and one route registry on each end. Never write a URL or path inline.
- Release what you open: database cursors, streams, timers, listeners. Always paginate lists (default 20, maximum 100).
- Select only needed fields. Avoid N+1 queries. Stream large payloads.

## Configuration
- Every key, secret, URL, URI, link and tunable limit comes from env.
- Validate env at startup and stop with a clear message naming the missing variable (never print values).
- Keep `Client/.env.local` and `Server/.env` out of git. Commit `.env.example` with names and empty values.
- This is a personal project and the user wants you to fill in env files. When they paste keys or links, you MUST write them into the correct env file yourself. Do not ask them to edit it by hand.
- Then report only the variable names set and any still missing. Never echo values, log them, commit them or put them in any other file. Confirm the env files are git-ignored first.
- Generate internal secrets and encryption keys yourself without printing them. Never overwrite an existing encryption key.
- Only `NEXT_PUBLIC_` variables reach the browser. Never give that prefix to a secret.

## Cost
- Free tiers only. If a feature needs a paid plan, stop and say so, then propose a free alternative.


## Env names
`Client/.env.local`: NEXT_PUBLIC_TURNSTILE_SITE_KEY, TURNSTILE_SECRET_KEY, APP_URL, API_BASE_URL, INTERNAL_API_SECRET, NEXT_PUBLIC_SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, DATABASE_URL, DIRECT_URL, SESSION_SIGNING_SECRET, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET

`Server/.env`: KEEP_ALIVE_ENABLED, KEEP_ALIVE_URL, TURNSTILE_SECRET_KEY, PORT, APP_URL, INTERNAL_API_SECRET, JOBS_SECRET, MONGODB_URI, MONGODB_DB, DATA_ENCRYPTION_KEY, BLIND_INDEX_KEY, SUPABASE_JWKS_URL, SUPABASE_JWT_ISSUER, BREVO_API_KEY, BREVO_SENDER_EMAIL, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN, CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET

Google client ID and secret go in the Supabase dashboard. Generate our own secrets with a secure random generator, without printing them.
