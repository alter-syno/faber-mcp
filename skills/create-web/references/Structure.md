# Structure
- Separate `Client/` and `Server/` when they deploy separately; keep one app when the framework is full-stack.
- Organize by feature. Shared UI in one place. Tests apart from source or as the framework expects.
- Server: config, routes, controllers, services, repositories, models, validators, middleware, security, jobs, migrations.
- PascalCase for own files where the language and framework allow it; otherwise follow their convention.
- Match letter case exactly in imports.
