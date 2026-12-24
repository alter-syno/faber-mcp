import assert from "node:assert/strict";
import { diffJsonShapes, maskHeaders } from "../api-utils.js";
import { loadConfig, resolveUrl } from "../config.js";

const masked = maskHeaders({ Authorization: "Bearer secret", "X-Custom": "ok" });
assert.equal(masked.Authorization, "***(masked)");
assert.equal(masked["X-Custom"], "ok");

const diffs = diffJsonShapes({ id: 1, name: "a" }, { id: "1", name: "a", email: "b" });
assert.equal(diffs.length, 2);

const cfg = loadConfig();
assert.equal(resolveUrl(cfg, "/health"), "http://127.0.0.1:3000/health");
assert.throws(() => resolveUrl(cfg, "https://example.com/api"));
console.log("faber-api smoke test passed");
