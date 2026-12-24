# .gitignore (include what matches the detected stacks)
- Secrets: `.env`, `.env.*`, `!.env.example`, `*.pem`, `*.key`, `*.p12`, `*.pfx`, `*.jks`, `*.keystore`, `credentials*.json`, `client_secret*.json`, `service-account*.json`, `secrets/`, `appsettings.*.local.json`, `application-local.*`
- Node/Next/Bun: `node_modules/`, `.next/`, `out/`, `dist/`, `.vercel/`, `*.tsbuildinfo` (keep the lockfile)
- Python: `__pycache__/`, `*.pyc`, `.venv/`, `venv/`, `.pytest_cache/`, `.mypy_cache/`, `.ruff_cache/`
- .NET: `bin/`, `obj/`, `TestResults/`, `*.user`
- Java: `target/`, `build/`, `.gradle/`, `*.class` (keep the wrapper)
- Rust: `target/` (keep `Cargo.lock` for applications)
- Tests: `coverage/`, `test-results/`, `playwright-report/`, `playwright/.auth/`
- Local data: `*.log`, `*.sqlite`, `*.db`, `dump/`, `backups/`, `uploads/`
- Editor and OS: `.DS_Store`, `Thumbs.db`, `.idea/`, `.vscode/*`, `!.vscode/extensions.json`
Do not ignore source, migrations or examples. Add a `.dockerignore` when Docker is used. An ignore rule does not remove an already tracked file.
