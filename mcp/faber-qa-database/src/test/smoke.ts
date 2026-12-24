import assert from "node:assert/strict";
import { auditDbContent } from "../index.js";

const sql = "CREATE TABLE orders (id INT, user_id INT);\nSELECT * FROM orders;\nconst q = `DELETE FROM orders WHERE id=${id}`;";
const hits = auditDbContent("supabase/schema.sql", sql);
const cats = new Set(hits.map((h) => h.category));
assert.ok(cats.has("foreign-keys"));
assert.ok(cats.has("performance"));
assert.ok(cats.has("sql-injection"));
assert.ok(cats.has("rls-security"));
console.log("faber-qa-database smoke test passed");
