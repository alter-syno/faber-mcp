import assert from "node:assert/strict";
import { detectWebStack } from "../index.js";

const res = detectWebStack(".");
assert.ok(typeof res.recommendedSkill === "string");
assert.ok(Array.isArray(res.stack));
console.log("faber-web smoke test passed");
