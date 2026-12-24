---
name: faber-migrate
description: Unified SQL & NoSQL database migration manager. Always scans project connections first (local or hosted, masked), then lists, adds, updates, or deletes migrations with confirm-first safety. Use when the user types /faber-migrate.
---

# Faber Migrate

## What this does
Changes your database structure in a safe, recorded way.

## How to ask
```
/faber-migrate add a phone column to users
/faber-migrate show which migrations are applied
```

## Words used here
| Word | Meaning |
|---|---|
| Migration | A saved step that changes the database |
| UP | Applies the change |
| DOWN | Reverses it |
| Hosted | Runs on a server, not your computer |

## Hard rules
1. Know whether the database is local or hosted before doing anything. Never print connection strings.
2. Never edit or delete an applied migration; create a new one.
3. Ask before applying, rolling back, updating or deleting. Production needs a backup first.
4. Use the project's migration tool (Prisma, Drizzle, Django, Laravel, EF Core, Flyway) when there is one.

## Tools
These MCP tools belong to the `faber-migrate` server. Use them when they are available. If they are not, do the same work with normal file search, reads and commands, follow the same rules, and say the tools were unavailable. NEVER invent a tool result.

| Tool | Does |
|---|---|
| `migrate_detect_connections` | Finds local and hosted databases, masked |
| `migrate_list` | Lists migrations |
| `migrate_add` | Creates a timestamped `.sql` or `.mjs` file |
| `migrate_update` | Overwrites one; requires `confirm: true` |
| `migrate_delete` | Deletes one; requires `confirm: true` |

## Steps
1. Detect connections and tell the user which are local or hosted.
2. List migrations and check which are applied, using the migration tool.
3. Explain the change and any data loss risk.
4. Create the migration with UP and DOWN. If it cannot be undone, say so.
5. Test on a local or test database, then ask before touching a hosted one.
6. Report what was created, applied and still pending.

## Safe changes
Expand first, move data, remove later. Supported: MySQL, MariaDB, PostgreSQL, Supabase, SQLite, MongoDB, and Redis data changes. A file being created does not mean it was applied.

## Guide and examples
### Example
```sql
-- UP
ALTER TABLE users ADD COLUMN phone VARCHAR(20);
-- DOWN
ALTER TABLE users DROP COLUMN phone;
```
DOWN removes any data saved in that column.
### Risk level
| Change | Risk |
|---|---|
| Add nullable column or index | Low (large tables may lock) |
| Add required column | Medium: fill old rows first |
| Rename column | High: old code breaks |
| Drop column or table | High: data is lost |

### Renaming safely
Add the new column, write to both, copy old data, switch reads, remove the old one later.

## Done when
- [ ] Ran on a test database
- [ ] Rollback plan written
- [ ] App code matches the new structure
- [ ] Backup taken for hosted data

## Example report (format only, never copy the results)
```
Database: local PostgreSQL
Created: 20261225_add_phone.sql
Applied: local only
Pending: hosted (needs your approval)
```

## If something goes wrong
| Problem | What to do |
|---|---|
| Migration failed halfway | Stop, inspect the database, do not rerun blindly |
| Out of order | Compare the migration list with the database history |

## Talking to the user
Use short sentences and plain words. Explain any technical term. Say what you did, what you did not do, and what the user must do next.
