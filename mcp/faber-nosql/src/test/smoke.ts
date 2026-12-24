import assert from "node:assert/strict";
import { ObjectId } from "mongodb";
import { detectLocalMongoTools, normalizeFilter } from "../mongo-client.js";
import { encodeRespCommand, inferSchema } from "../nosql-utils.js";

assert.equal(encodeRespCommand(["PING"]), "*1\r\n$4\r\nPING\r\n");

const schema = inferSchema([
  { id: 1, name: "alice", tags: ["admin"] },
  { id: "2", name: "bob", active: true },
]);
assert.deepEqual(schema.id, ["number", "string"]);
assert.deepEqual(schema.tags, ["array"]);
assert.deepEqual(schema.active, ["boolean"]);

const oidHex = "507f1f77bcf86cd799439011";
const normalized = normalizeFilter({ _id: oidHex, role: "admin" });
assert.ok(normalized._id instanceof ObjectId);
assert.equal(normalized._id.toHexString(), oidHex);
assert.equal(normalized.role, "admin");

const detected = detectLocalMongoTools();
assert.ok(Array.isArray(detected.compassPaths));
assert.ok(Array.isArray(detected.mongoshPaths));
assert.ok(Array.isArray(detected.mongodPaths));

console.log("faber-nosql v2.0.0 smoke test passed");
