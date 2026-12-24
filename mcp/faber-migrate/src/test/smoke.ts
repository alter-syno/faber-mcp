import assert from "node:assert/strict";
import { detectDbKeys } from "../index.js";

const found = detectDbKeys("DATABASE_URL=postgresql://u:p@127.0.0.1:5432/app\nMONGODB_URI=mongodb+srv://cluster.example.net/db\n");
assert.equal(found.length, 2);
assert.equal(found[0].engine, "PostgreSQL");
assert.equal(found[0].target, "local");
assert.equal(found[1].engine, "MongoDB");
assert.equal(found[1].target, "hosted");
console.log("faber-migrate smoke test passed");
