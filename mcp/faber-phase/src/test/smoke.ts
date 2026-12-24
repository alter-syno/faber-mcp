import assert from "node:assert/strict";
import { buildTokenAwarePhases, evaluateBudget } from "../index.js";

const phases = buildTokenAwarePhases(
  [
    { title: "Step 1", estimatedTokens: 3000 },
    { title: "Step 2", estimatedTokens: 3000 },
    { title: "Step 3", estimatedTokens: 3000 },
  ],
  8000,
  25,
);
assert.equal(phases.length, 2);
assert.equal(evaluateBudget(10000, 3000).recommendedAction, "proceed");
assert.equal(evaluateBudget(4000, 3500).recommendedAction, "split_phase");
assert.equal(evaluateBudget(1000, 5000).recommendedAction, "stop_and_compact");
console.log("faber-phase smoke test passed");
