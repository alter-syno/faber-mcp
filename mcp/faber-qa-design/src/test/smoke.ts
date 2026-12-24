import assert from "node:assert/strict";
import { auditUiContent } from "../index.js";

const sample = `<div className="w-[1200px] z-[9999] transition-all -mt-12"><input type="text" /><span>🚀 Launch</span><img src="x.png" /></div>`;
const findings = auditUiContent("App.tsx", sample);
const cats = new Set(findings.map((f) => f.category));
assert.ok(cats.has("icons-no-emoji"));
assert.ok(cats.has("animation"));
assert.ok(cats.has("overlap-zindex"));
assert.ok(cats.has("spacing-overlap"));
assert.ok(cats.has("responsiveness"));
assert.ok(cats.has("placeholders"));
assert.ok(cats.has("accessibility"));
console.log("faber-qa-design smoke test passed");
