import assert from "node:assert/strict";
import { groupErrors } from "../index.js";

const grouped = groupErrors("2026-12-24T10:00:00Z ERROR DB down\n2026-12-24T10:01:00Z ERROR DB down\nINFO ok");
assert.equal(grouped.length, 1);
assert.equal(grouped[0].count, 2);
console.log("faber-logs smoke test passed");
