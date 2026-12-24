import assert from "node:assert/strict";
import { auditServerCode } from "../index.js";

const code = `readFileSync('a');\nfetch('/api');\nfor (const x of arr) {\n await doWork(x);\n}\ntry {} catch {}\napp.use(cors());`;
const hits = auditServerCode("server.ts", code, false);
const cats = new Set(hits.map((h) => h.category));
assert.ok(cats.has("blocking-io"));
assert.ok(cats.has("fetch-timeout"));
assert.ok(cats.has("n-plus-one-loop"));
assert.ok(cats.has("error-handling"));
assert.ok(cats.has("security"));
console.log("faber-qa-server smoke test passed");
