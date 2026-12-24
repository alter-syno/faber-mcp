# Core rules
- Layered, modular, reusable code. One job per class or module. No dead code or swallowed errors.
- One API client and one route registry. No inline URLs.
- Paginate lists (default 20, max 100). Release connections, streams and timers.
- Every key, secret, URL and limit comes from env. Validate at startup without printing values.
- Keep env files out of git; commit `.env.example`. When the user gives keys, write them into the right file, never echo or commit them.
- Secrets never get a browser-exposed prefix.
- Use current official docs and commands for the chosen stack.
- If something needs a paid plan and the budget is free, stop and offer an alternative.
