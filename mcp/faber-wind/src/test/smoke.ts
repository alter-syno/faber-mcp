import assert from "node:assert/strict";
import { analyzeCssForTailwind } from "../index.js";

const res = analyzeCssForTailwind(".card { display: flex; padding: 12px; } @keyframes spin { from {} to {} }");
assert.ok(res.convertibleHints.some((h) => h.includes("flex")));
assert.ok(res.keepInCss.some((k) => k.includes("@keyframes")));
console.log("faber-wind smoke test passed");
