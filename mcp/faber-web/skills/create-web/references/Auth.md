# Authentication (use the chosen provider)
- Use a maintained auth library or service. Never write password hashing or token crypto.
- Tokens or session ids only in `HttpOnly`, `Secure`, `SameSite` cookies, never browser storage. For a separate API or mobile client, document the alternative in the plan.
- Short-lived access, rotating refresh, revocable sessions. Default session length: ask; longer is riskier.
- CSRF protection for cookie-based writes.
- OAuth: PKCE and exact redirect allow-list.
- Forgot password: same answer whether or not the account exists; single-use expiring link.
- If profile completion is required, store `ProfileCompleted`, enforce it on the server, and offer a confirmed cancel that deletes the account.
- Unique usernames are enforced by the database.
- Offer two-factor sign in and re-check identity before sensitive changes.
