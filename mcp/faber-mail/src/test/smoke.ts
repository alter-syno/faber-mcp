import assert from "node:assert/strict";
import { extractOtpAndLinks } from "../index.js";

const res = extractOtpAndLinks("Your code is 482910. Verify at https://example.test/verify?t=abc");
assert.ok(res.otps.includes("482910"));
assert.ok(res.links.includes("https://example.test/verify?t=abc"));
console.log("faber-mail smoke test passed");
