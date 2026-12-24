import assert from "node:assert/strict";
import { probePort } from "../index.js";

const closed = await probePort(59999, "127.0.0.1", 200);
assert.equal(typeof closed, "boolean");
console.log("faber-ports smoke test passed");
