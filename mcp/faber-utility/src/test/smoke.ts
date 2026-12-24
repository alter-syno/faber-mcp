import assert from "node:assert/strict";
import { auditSeoHtml } from "../index.js";

const ok = auditSeoHtml('<head><title>Hi</title><meta name="description" content="d"><meta property="og:title" content="t"><link rel="canonical" href="https://x.test"></head>');
assert.equal(ok.hasTitle, true);
assert.equal(ok.hasDescription, true);
assert.equal(ok.hasOgTitle, true);
assert.equal(ok.hasCanonical, true);
console.log("faber-utility smoke test passed");
