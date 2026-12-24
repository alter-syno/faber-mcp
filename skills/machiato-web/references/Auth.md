# Authentication

## Ownership of data
- Supabase Auth: credentials, password hashes, OAuth identities, sessions.
- Supabase Postgres (through Prisma): `Profile { Id (auth user id), Username (unique, stored lowercase), DisplayName, ImageUrl, ProfileCompleted Boolean @default(false), CreatedAt }`.
- MongoDB (through the server): all other user data, keyed by `OwnerId`.

## Session
- Only the Next.js server talks to Supabase Auth, using `@supabase/ssr`. No browser Supabase client.
- Tokens live ONLY in cookies set with `HttpOnly`, `Secure`, `SameSite=Lax`, `Path=/`. Never in localStorage, sessionStorage, IndexedDB or JavaScript-readable cookies. Override the library's default cookie options to enforce this.
- The user stays signed in for up to 1 year: cookie `Max-Age` 365 days, short-lived access token (1 hour or less) with rotating refresh tokens, and a signed server-set start time that forces sign-in again after 365 days.
- Do not issue a single 1-year JWT. It cannot be taken back if stolen.
- Let the library split large tokens into cookie chunks. Chunking is for size; it adds no security. Do not invent custom token scrambling.
- Sign out revokes the session. Password change or reset signs out other devices.
- Protect cookie-based writes against CSRF: verify `Origin` and require a CSRF token.
- Check the user with `getUser()` or verified claims on the server, never an unverified session object.

## Google OAuth
- Create the OAuth client in Google Cloud Console and add it to Supabase. Put IDs and redirect URLs in env or provider dashboards.
- Use PKCE, an exact redirect allow-list, and accept only relative paths as return targets.

## New OAuth user
1. After the callback, the server looks up the profile.
2. `ProfileCompleted = true`: go to the app.
3. No profile: create it with `ProfileCompleted = false` and show a dialog: "You're new here. Do you want to sign in with this account?" Yes / No.
4. No: delete the pending account, sign out, return to the start page.
5. Yes: open Complete Profile.

## Complete Profile
- Fields: profile image (Cloudinary), name, username, password, confirm password, show/hide password.
- Username: 3-30 characters, letters, numbers, underscore; live availability check (debounced, rate limited). The database unique index is the final authority; handle the race with a friendly message.
- Set the password with `updateUser`. Save the profile, then set `ProfileCompleted = true` only after every step succeeds. Make it safe to retry.
- It cannot be skipped: while `ProfileCompleted = false`, the server redirects every protected page to Complete Profile and rejects every other protected API call. Back, refresh, new tab and later sign-ins all return to it. Do not rely on client checks.
- Cancel button: confirm "Cancel your account? This removes what you've entered. You can sign up again anytime." Yes deletes the auth user, profile, uploaded image and Mongo data, then signs out.

## Email sign up and password
- Offer email/password sign up (with email verification) besides Google; the same completion rule applies, without asking for the password twice.
- Forgot password: always answer "If an account exists for that email, we've sent a link." Single-use, expiring link; new password plus confirm and show/hide.
- Send auth emails through Brevo by setting Brevo as Supabase custom SMTP. Send app emails through the Brevo API from the server.
- Password minimum 12 characters; enable leaked-password protection only if the free plan offers it.
