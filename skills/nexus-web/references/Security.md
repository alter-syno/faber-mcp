# Security

## Only the frontend can call the server
CORS alone does not stop scripts or tools. Use this design:

`Browser -> Next.js route handler -> Express (TypeScript) API`

- The backend URL is a server-only env variable. The browser never sees it.
- Next signs each request with HMAC-SHA256 over method, path with query, timestamp, nonce and body hash, using `INTERNAL_API_SECRET`.
- The server rejects bad signatures (constant-time compare), timestamps older than 60 seconds and reused nonces.
- The server also verifies the user's Supabase JWT (signature via JWKS, issuer, audience, expiry). The signature proves the caller is our app; the JWT proves who the user is. Both are required.
- CORS: deny by default. Public health check returns no details.

## Input and output
- Validate on both ends with matching rules; the server is the authority. Reject unknown fields.
- Block Mongo operator injection: typed input objects only, never pass request JSON into a query.
- Never accept `OwnerId`, roles or `ProfileCompleted` from the client.
- Every record read or write filters by the signed-in user's id.
- Errors to users are generic; details go to logs without secrets, tokens or personal data.
- Headers: nonce-based Content-Security-Policy, HSTS, `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors 'none'`.
- Block SSRF: the server never fetches user-supplied URLs without an allow-list.

## Encryption
- Encrypt sensitive MongoDB fields with AES-256-GCM, a fresh random 96-bit IV each time, and a key version for rotation. Bind the owner id as associated data.
- Where lookup by an encrypted value is needed, store a separate HMAC-SHA256 index.
- Keys come from env only. Never write your own cryptography. Never hash passwords yourself; Supabase does it.
- Tell the user: losing the encryption key makes the data unreadable.

## Rate limits (Upstash, shared across instances; values from env)
| Action | Default |
|---|---|
| Sign in, reset password | 5 per 15 min per IP and per account |
| Sign up, send email | 3 per hour |
| Username check | 20 per min |
| Writes | 30 per min per user |
| Reads | 100 per min per user |
| Upload signature | 10 per min per user |

Return 429 with `Retry-After`. Limit body size and request time. In the UI, debounce inputs and disable submit while pending. These reduce abuse; they cannot stop a large DDoS, which needs protection at the host or CDN.

## Images (Cloudinary only)
- Signed uploads; the server signs folder, public id and allowed formats. The API secret never reaches the browser.
- Allow JPG, PNG, WebP up to 5 MB. No SVG. Verify the result on the server before saving the URL.
- Delete old images when replaced. Never store images on the host disk.

## Extra hardening (all required)
- Optional two-factor sign in with an authenticator app (Supabase TOTP) with recovery steps; check the required assurance level on the server.
- Ask for the password or second factor again before changing password or email, or deleting the account.
- Cloudflare Turnstile (free) on sign up, sign in and reset, verified on the server.
- Growing delay after failed sign-ins; do not permanently lock accounts.
- Reject breached passwords with the Have I Been Pwned range API (only the hash prefix is sent).
- Email a Brevo alert for new sign in, password change and two-factor change.
- "Your devices" screen with sign out of one or all.
- Append-only audit log of security events, without secrets, with expiry.
- Detect reuse of an old refresh token and revoke the session.
- Permissions-Policy header, `Cache-Control: no-store` on private responses, no production source maps.
- Security tests: other user's record, missing or bad signature, replayed request, expired token, injection input, oversized body, rate limit.

## Supply chain
Commit lockfiles, run a dependency audit, a secret scan (Gitleaks), static analysis (Semgrep), an image scan (Trivy) and Dependabot, and update vulnerable packages.
