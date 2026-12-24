import assert from "node:assert/strict";
import { scanTextForSlop } from "../index.js";

const sample = "const x: any = 1;\nconsole.log(x);\ntry {} catch {}\n// TODO: fix lorem ipsum";
const hits = scanTextForSlop("a.ts", sample);
const rules = new Set(hits.map((h) => h.rule));
assert.ok(rules.has("ts-any"));
assert.ok(rules.has("console-log"));
assert.ok(rules.has("empty-catch"));
assert.ok(rules.has("todo-fixme"));
assert.ok(rules.has("placeholder-copy"));
console.log("faber-anti-slop smoke test passed");
