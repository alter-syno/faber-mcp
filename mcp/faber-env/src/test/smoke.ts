import assert from "node:assert/strict";
import { inferShape, maskValue, parseEnvContent } from "../env-utils.js";

const entries = parseEnvContent("# comment\nPORT=3000\nexport API_KEY=\"super-secret-token-value\"\nDEBUG=true\n");
assert.equal(entries.length, 3);
assert.equal(entries[0].key, "PORT");
assert.equal(entries[1].key, "API_KEY");
assert.equal(inferShape("true"), "boolean");
assert.equal(inferShape("3000"), "number");
assert.equal(inferShape("https://example.com"), "url");
assert.ok(maskValue("super-secret-token-value").startsWith("***("));
console.log("faber-env smoke test passed");
