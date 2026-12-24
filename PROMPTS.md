# Faber MCP — Prompt Library

Copy and paste these prompts into any MCP-compatible AI agent (Antigravity, Cursor, Claude Code, Codex, Gemini CLI, Windsurf, Copilot, Devin, etc.) to get reliable, safe results with **Faber MCP**.

---

## `faber-sql` — Local SQL (MySQL / MariaDB; Postgres & SQLite planned)

### Discovery & Inspection
- *"Detect which local MySQL/MariaDB servers are installed and running on my machine."*
- *"Test the connection to my active database and show me the server version and status."*
- *"List all databases, pick `shop_db`, list its tables, and summarize the schema and foreign keys."*
- *"Explain this slow query and suggest an index that would speed it up: `SELECT ...`"*

### Creating & Migrating Safely
- *"Create a database called `app_dev` with `users` and `orders` tables linked by a foreign key, using proper indexes and timestamps."*
- *"Write a migration script `001_add_roles.sql`, show me the SQL first, and then execute it on `app_dev`."*
- *"Before altering the `orders` table, export a `.sql` backup of `app_dev` and verify the file was created."*

### Querying & CRUD
- *"Insert 5 realistic test users into `users` using safe parameterized inserts and show me the resulting rows."*
- *"Update user `bob@example.com`'s role to `admin`, then count how many admins exist."*
- *"Show me the 10 most recent orders joined with customer names."*

### Export & Import
- *"Export `shop_db` as a `.sql` backup."*
- *"Export the `users` table as `.csv` and `.json`."*
- *"Import `seed_users.csv` into the `users` table after previewing the column mapping."*

### Switching Local Stacks
- *"Switch my active SQL connection from XAMPP to Laragon on port 3306."*

---

## `faber-nosql` — Local NoSQL *(planned)*
- *"Detect local MongoDB and Redis instances running on my machine."*
- *"List collections in `app_db` and infer the document schema from 20 sample documents."*
- *"Scan Redis keys matching `session:*` with their TTLs (paginated, max 50 keys)."*
- *"Export the `events` MongoDB collection to JSON."*

---

## `faber-api` — Local HTTP / REST / GraphQL *(planned)*
- *"Discover the API routes in this project and test `GET /api/health`."*
- *"Send a `POST /api/users` request with sample JSON and verify the response status and schema."*
- *"Compare the response time of `GET /api/products` across 5 local requests."*

---

## `faber-env` — Local `.env` & Secrets *(planned)*
- *"Compare `.env` against `.env.example` and tell me which keys are missing — do NOT print secret values."*
- *"Scan my source code for `process.env.*` references that are missing from `.env.example`."*
- *"Check if `.gitignore` properly ignores all `.env` files."*

---

## `faber-seed` — Backups, Snapshots & Seeding *(planned)*
- *"Take a snapshot of my local database before I run the new migration."*
- *"Generate 25 deterministic fake orders matching the `orders` table schema."*
- *"Diff the schemas of `app_dev` and `app_staging` and list every column mismatch."*
