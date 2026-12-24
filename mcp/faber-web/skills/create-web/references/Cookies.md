# Cookies and consent
- Essential cookies (session, CSRF, consent choice) work without consent; they are `HttpOnly`, `Secure`, `SameSite`.
- Optional cookies (preferences) need a Yes / No choice with equal buttons, changeable later.
- No analytics or tracking cookies unless the user asks.
- One module owns cookie names and options.
- Test: choice persists after refresh, No sets no optional cookie, sign out clears the session.
- Legal duties vary by country; this is not legal advice.
