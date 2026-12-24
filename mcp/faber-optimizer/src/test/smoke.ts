import assert from "node:assert/strict";
import { chunkTasks, estimateTokens } from "../index.js";

assert.equal(estimateTokens("12345678"), 2);
const phases = chunkTasks(["a", "b", "c", "d", "e"], 2);
assert.equal(phases.length, 3);
assert.deepEqual(phases[0].items, ["a", "b"]);
assert.deepEqual(phases[2].items, ["e"]);
console.log("faber-optimizer smoke test passed");
