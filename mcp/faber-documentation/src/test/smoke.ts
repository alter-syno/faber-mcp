import assert from "node:assert/strict";
import { buildPlanMarkdown, scanProjectSummary } from "../index.js";

const summary = scanProjectSummary(".");
assert.equal(typeof summary.hasReadme, "boolean");
assert.ok(Array.isArray(summary.structure));

const plan = buildPlanMarkdown({
  title: "Demo",
  targetFile: "README.md",
  summary: "Compact demo summary",
  sections: ["Overview", "Install", "Credits"],
  credits: "Built by Demo",
});
assert.ok(plan.includes("Documentation Plan"));
assert.ok(plan.includes("Awaiting user approval"));
console.log("faber-documentation smoke test passed");
