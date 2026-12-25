import assert from "node:assert/strict";
import { loadConfig } from "../config.js";
import { loadAllSkills, LOCAL_ONLY_SKILLS } from "../skills.js";

const cfg = loadConfig();
const skills = loadAllSkills(cfg.skillsDir, { webOnly: true });
assert.equal(skills.size, 32, `Expected 32 web-accessible skills, got ${skills.size}`);
assert.ok(skills.has("faber-mockup"), "Expected faber-mockup skill");
assert.ok(skills.has("faber-img-protect"), "Expected faber-img-protect skill");
assert.ok(skills.has("faber-qa-design"), "Expected faber-qa-design skill");
assert.ok(skills.has("faber-brevo"), "Expected faber-brevo skill");
assert.ok(skills.has("faber-wind"), "Expected faber-wind skill");

for (const localSkill of LOCAL_ONLY_SKILLS) {
  assert.ok(!skills.has(localSkill), `Local-only skill '${localSkill}' must be excluded from web gateway`);
}

console.log(`faber-mcp-server smoke test passed (${skills.size} web-only skills loaded, ${LOCAL_ONLY_SKILLS.size} local-only excluded)`);
