import assert from "node:assert/strict";
import { anonymizeValue, generateRows, rowsToCsv, rowsToSql } from "../seed-utils.js";

const rows = generateRows({ id: "id", name: "name", email: "email", price: "price" }, 3, 7);
assert.equal(rows.length, 3);
assert.deepEqual(rows, generateRows({ id: "id", name: "name", email: "email", price: "price" }, 3, 7));
assert.ok(rowsToCsv(rows).startsWith("id,name,email,price\n"));
assert.ok(rowsToSql("users", rows).includes("INSERT INTO `users`"));
const scrubbed = anonymizeValue({ email: "real@corp.com", api_key: "sk-123" }, 0) as Record<string, unknown>;
assert.equal(scrubbed.email, "anon_1@example.test");
assert.equal(scrubbed.api_key, "REDACTED");
console.log("faber-seed smoke test passed");
