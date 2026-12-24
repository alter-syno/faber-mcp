import assert from "node:assert/strict";
import { findComposeFiles } from "../index.js";

assert.ok(Array.isArray(findComposeFiles(".")));
console.log("faber-docker smoke test passed");
