# Cookies and consent
No Google Analytics, no tracking or advertising cookies. Cookies must really work, not just show a banner.

## Cookies used
| Cookie | Type | Set by | Readable by scripts | Lifetime |
|---|---|---|---|---|
| Supabase session chunks | Essential | Next server | No (HttpOnly) | 365 days |
| Session start (signed) | Essential | Next server | No | 365 days |
| CSRF token | Essential | Next server | Only if the CSRF design needs it | Session |
| Cookie choice | Essential | Next server | No | 180 days |
| Preferences (theme, layout, language) | Optional | Next server | No | 180 days |

- All use `Secure`, `SameSite=Lax`, `Path=/`; use the `__Host-` prefix where the library allows. No `Domain` attribute.
- The Next.js server sets and clears cookies. The backend API never sets browser cookies; it receives the token from Next.
- One `CookieService` class holds every name, option and read/write. No cookie code elsewhere.

## Confirmation
- First visit: a compact, non-blocking banner: "We use cookies to keep you signed in. Can we also remember your preferences?" Buttons with equal weight: "Yes, remember them" and "No, only what's needed". Link to a short cookie page listing the table above.
- Save the choice through a server route. Do not show the banner again until the choice expires or the cookie list changes (store a version).
- No: do not set preference cookies and delete existing ones. Sign-in still works.
- A "Cookie settings" link lets the user change the choice any time, with a toast to confirm.
- Never use localStorage or sessionStorage as a substitute.
- Skeleton or layout must not jump when the banner appears.

## Verify
Playwright: banner appears once; Yes keeps the preference after refresh; No leaves no preference cookie; session cookies are HttpOnly and Secure and invisible to `document.cookie`; sign out clears them. `Secure` and `__Host-` cookies need HTTPS or localhost.
