---
name: faber-qa-database
description: Strict SQL & NoSQL database QA audit checking relational integrity, foreign keys, NoSQL references, indexes, RLS policies (Supabase/Postgres), SQL injection safety, query optimization, migrations, and optional backup verification. Use when the user types /faber-qa-database.
---

# Faber QA Database

## What this does
Inspects your database design and queries for safety, correct links and speed.

## How to ask
```
/faber-qa-database check my schema
/faber-qa-database why is the orders list slow
```

## Words used here
| Word | Meaning |
|---|---|
| Foreign key | A link from one table to another |
| Index | A lookup aid that speeds searches |
| RLS | Rules limiting which rows each user can see |
| N+1 | One query per item instead of one for all |

## Hard rules
1. Read-only. Ask before any fix.
2. Never run write or destructive queries for an audit.
3. Ask before checking backups.
4. Report only confirmed problems; a pattern match is a lead. Never print credentials.

## Tools
These MCP tools belong to the `faber-qa-database` server. Use them when they are available. If they are not, do the same work with normal file search, reads and commands, follow the same rules, and say the tools were unavailable. NEVER invent a tool result.

| Tool | Does |
|---|---|
| `qa_db_scan` | Scans schemas and queries; `checkBackup` flag |
| `qa_db_checklist` | Full checklist |

## Steps
1. Identify each database and ORM.
2. Ask: "Do you want me to check if database backups are configured?" No means `checkBackup: false`.
3. Scan, then confirm each finding in the code.
4. Report and ask which to fix.

## Checks
- Relations: foreign keys in SQL; documented references in NoSQL (`ref:` for Mongoose)
- Safety: parameterized queries, no operator injection, least-privilege user
- Access: Postgres and Supabase tables have RLS enabled with policies; databases without RLS enforce ownership in code
- Speed: indexes for foreign keys and frequent filters or sorts, no `SELECT *` on hot paths, pagination, no N+1
- Migrations: versioned, with a rollback plan

## Report
| Severity | File:line | Problem | Fix |
|---|---|---|---|

Also list what could not be checked (for example live indexes).

## Guide and examples
### Bad and good
```js
db.query(`SELECT * FROM users WHERE email='${email}'`)   // unsafe
db.query('SELECT id, name FROM users WHERE email=$1', [email])  // safe
```
### RLS example (Supabase)
```sql
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;
CREATE POLICY own_notes ON notes
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
```
### Severity
Critical: injection or other users' data visible. High: missing relation or ownership. Medium: missing index. Low: naming.

## Done when
- [ ] Each finding confirmed in code
- [ ] User A cannot read user B's data
- [ ] Unchecked items listed
- [ ] No data was changed

## Example report (format only, never copy the results)
```
Critical 1: unsafe query, UserRepo.ts:42
Medium 2: missing indexes
Not checked: backups (declined)
Fix which ones?
```

## If something goes wrong
| Problem | What to do |
|---|---|
| Scanner flags safe code | Confirm manually and leave it out |
| No live access | Say the review is from code only |

## Talking to the user
Use short sentences and plain words. Explain any technical term. Say what you did, what you did not do, and what the user must do next.
