import assert from "node:assert/strict";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { loadConfig } from "../config.js";
import { loadAllSkills, LOCAL_ONLY_SKILLS } from "../skills.js";
import { getScopedToolNames, registerHubTools, registerScopedSkillTools } from "../tools.js";

const cfg = loadConfig();
const skills = loadAllSkills(cfg.skillsDir, { webOnly: true });
assert.equal(skills.size, 482, `Expected 482 web-accessible skills, got ${skills.size}`);
assert.ok(skills.has("faber-shop"), "Expected faber-shop skill");
assert.ok(skills.has("faber-life-admin"), "Expected faber-life-admin skill");
assert.ok(skills.has("faber-social"), "Expected faber-social skill");
assert.ok(skills.has("faber-mind"), "Expected faber-mind skill");
assert.ok(skills.has("faber-style"), "Expected faber-style skill");
assert.ok(skills.has("faber-elder"), "Expected faber-elder skill");
assert.ok(skills.has("faber-lang-learn"), "Expected faber-lang-learn skill");
assert.ok(skills.has("faber-hobby"), "Expected faber-hobby skill");
assert.ok(skills.has("faber-product"), "Expected faber-product skill");
assert.ok(skills.has("faber-data"), "Expected faber-data skill");
assert.ok(skills.has("faber-career"), "Expected faber-career skill");
assert.ok(skills.has("faber-writing"), "Expected faber-writing skill");
assert.ok(skills.has("faber-cyber"), "Expected faber-cyber skill");
assert.ok(skills.has("faber-home"), "Expected faber-home skill");
assert.ok(skills.has("faber-comm"), "Expected faber-comm skill");
assert.ok(skills.has("faber-devops"), "Expected faber-devops skill");
assert.ok(skills.has("faber-files"), "Expected faber-files skill");
assert.ok(skills.has("faber-convert"), "Expected faber-convert skill");
assert.ok(skills.has("faber-pdf"), "Expected faber-pdf skill");
assert.ok(skills.has("faber-clip"), "Expected faber-clip skill");
assert.ok(skills.has("faber-qr"), "Expected faber-qr skill");
assert.ok(skills.has("faber-pkm"), "Expected faber-pkm skill");
assert.ok(skills.has("faber-focus"), "Expected faber-focus skill");
assert.ok(skills.has("faber-automate"), "Expected faber-automate skill");
assert.ok(skills.has("faber-hardware"), "Expected faber-hardware skill");
assert.ok(skills.has("faber-agri"), "Expected faber-agri skill");
assert.ok(skills.has("faber-pets"), "Expected faber-pets skill");
assert.ok(skills.has("faber-auto"), "Expected faber-auto skill");
assert.ok(skills.has("faber-food"), "Expected faber-food skill");
assert.ok(skills.has("faber-realty"), "Expected faber-realty skill");
assert.ok(skills.has("faber-games"), "Expected faber-games skill");
assert.ok(skills.has("faber-parent"), "Expected faber-parent skill");
assert.ok(skills.has("faber-nonprofit"), "Expected faber-nonprofit skill");
assert.ok(skills.has("faber-music"), "Expected faber-music skill");
assert.ok(skills.has("faber-browser"), "Expected faber-browser skill");
assert.ok(skills.has("faber-literal"), "Expected faber-literal skill");
assert.ok(skills.has("faber-studio"), "Expected faber-studio skill");
assert.ok(skills.has("faber-img-prompt"), "Expected faber-img-prompt skill");
assert.ok(skills.has("faber-finance"), "Expected faber-finance skill");
assert.ok(skills.has("faber-creator"), "Expected faber-creator skill");
assert.ok(skills.has("faber-legal-plain"), "Expected faber-legal-plain skill");
assert.ok(skills.has("faber-health-info"), "Expected faber-health-info skill");
assert.ok(skills.has("faber-accessibility"), "Expected faber-accessibility skill");
assert.ok(skills.has("faber-translate"), "Expected faber-translate skill");
assert.ok(skills.has("faber-student"), "Expected faber-student skill");
assert.ok(skills.has("faber-capstone"), "Expected faber-capstone skill");
assert.ok(skills.has("faber-summarizer"), "Expected faber-summarizer skill");
assert.ok(skills.has("faber-explain"), "Expected faber-explain skill");
assert.ok(skills.has("faber-learn"), "Expected faber-learn skill");
assert.ok(skills.has("faber-teacher"), "Expected faber-teacher skill");
assert.ok(skills.has("faber-lesson-plan"), "Expected faber-lesson-plan skill");
assert.ok(skills.has("faber-work"), "Expected faber-work skill");
assert.ok(skills.has("faber-gov"), "Expected faber-gov skill");
assert.ok(skills.has("faber-mockup"), "Expected faber-mockup skill");
assert.ok(skills.has("faber-img-protect"), "Expected faber-img-protect skill");
assert.ok(skills.has("faber-qa-design"), "Expected faber-qa-design skill");
assert.ok(skills.has("faber-brevo"), "Expected faber-brevo skill");
assert.ok(skills.has("faber-wind"), "Expected faber-wind skill");

for (const localSkill of LOCAL_ONLY_SKILLS) {
  assert.ok(!skills.has(localSkill), `Local-only skill '${localSkill}' must be excluded from web gateway`);
}

assert.deepEqual(getScopedToolNames("faber-brevo"), ["get_skill", "brevo_generate_template"]);
assert.deepEqual(getScopedToolNames("faber-motion"), ["get_skill"]);

const hub = new McpServer({ name: "hub-test", version: "1.0.0" });
registerHubTools(hub, skills);

const scoped = new McpServer({ name: "scoped-test", version: "1.0.0" });
registerScopedSkillTools(scoped, skills.get("faber-brevo")!);

console.log(`faber-mcp-server smoke test passed (${skills.size} web-only skills, 3 hub router tools, scoped endpoints verified)`);
