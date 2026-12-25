import assert from "node:assert/strict";
import { buildRunScript } from "../index.js";

const ps1 = buildRunScript([{ dir: "backend", stack: "Laravel (PHP)", command: "php artisan serve" }], "ps1");
assert.ok(ps1.includes("php artisan serve"));
const sh = buildRunScript([{ dir: "frontend", stack: "Node/JS", command: "bun run dev" }], "sh");
assert.ok(sh.includes("#!/usr/bin/env bash"));
assert.ok(sh.includes("bun run dev"));
console.log("faber-run-dev smoke test passed");
