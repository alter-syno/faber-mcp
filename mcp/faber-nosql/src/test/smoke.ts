import assert from "node:assert/strict";
import { encodeRespCommand, inferSchema } from "../nosql-utils.js";

assert.equal(encodeRespCommand(["PING"]), "*1\r\n$4\r\nPING\r\n");
const schema = inferSchema([
  { id: 1, name: "alice", tags: ["admin"] },
  { id: "2", name: "bob", active: true },
]);
assert.deepEqual(schema.id, ["number", "string"]);
assert.deepEqual(schema.tags, ["array"]);
assert.deepEqual(schema.active, ["boolean"]);
console.log("faber-nosql smoke test passed");
