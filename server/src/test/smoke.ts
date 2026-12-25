import assert from "node:assert/strict";
import { loadConfig } from "../config.js";
import { loadAllSkills } from "../skills.js";

const cfg = loadConfig();
const skills = loadAllSkills(cfg.skillsDir);
assert.ok(skills.size >= 40, `Expected >=40 skills loaded, got ${skills.size}`);
assert.ok(skills.has("faber-sql"), "Expected faber-sql skill");
assert.ok(skills.has("faber-mockup"), "Expected faber-mockup skill");
assert.ok(skills.has("faber-img-protect"), "Expected faber-img-protect skill");
console.log(`faber-mcp-server smoke test passed (${skills.size} skills loaded)`);
