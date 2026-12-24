import assert from "node:assert/strict";
import { auditCookieHeader, decodeJwt } from "../index.js";

const h = Buffer.from(JSON.stringify({ alg: "HS256" })).toString("base64url");
const p = Buffer.from(JSON.stringify({ sub: "123", exp: 1999999999 })).toString("base64url");
const decoded = decodeJwt(`${h}.${p}.sig`);
assert.equal(decoded.payload.sub, "123");
assert.equal(decoded.expired, false);
const c = auditCookieHeader("sid=abc; HttpOnly; SameSite=Lax");
assert.equal(c.httpOnly, true);
assert.equal(c.secure, false);
assert.equal(c.sameSite, "Lax");
console.log("faber-auth smoke test passed");
