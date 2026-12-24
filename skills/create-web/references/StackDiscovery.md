# Mapping the rules to the chosen stack
- Frontend: `Routes -> Feature components -> State -> Validators -> Typed API client`
- Backend: `Routes -> Handlers -> Validators -> Services -> Data access -> Models`
- Follow the framework's required file names and folders; they override naming preferences.
- No business logic in route handlers or UI components.
- For each rule, pick the stack's official or well-maintained tool: validator, ORM or driver, migrations, test runner, formatter, linter.
- If a rule does not fit (for example row-level security in a database without it), name the replacement in the plan.
