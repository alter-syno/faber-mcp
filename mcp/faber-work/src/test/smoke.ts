import assert from "node:assert/strict";
import { existsSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadWorkSkills } from "../skills.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, "../..");

const skills = loadWorkSkills();
const expected = [
  "faber-work",
  "faber-gov",
  "faber-resume",
  "faber-email-work",
  "faber-meeting",
  "faber-report",
  "faber-sop",
  "faber-interview",
  "faber-spreadsheet",
  "faber-present",
  "faber-contract",
  "faber-invoice",
  "faber-schedule",
];
for (const name of expected) {
  assert.ok(skills.has(name), `Missing skill: ${name}`);
  assert.ok(existsSync(path.join(pkgRoot, "skills", name, "references/rules.md")), `Missing rules.md for ${name}`);
}

const { Client } = await import("@modelcontextprotocol/sdk/client/index.js");
const { StdioClientTransport } = await import("@modelcontextprotocol/sdk/client/stdio.js");
const transport = new StdioClientTransport({
  command: process.execPath,
  args: [path.join(pkgRoot, "dist/index.js"), "--mode=stdio"],
});
const client = new Client({ name: "faber-work-smoke", version: "1.0.0" });
await client.connect(transport);

const call = async (name: string, args: Record<string, unknown> = {}) => {
  const res = (await client.callTool({ name, arguments: args })) as { content: Array<{ type: string; text: string }> };
  return res.content[0].text;
};

const memo = await call("build_gov_document", {
  documentType: "Memorandum",
  subject: "Quarterly Accomplishment Submission",
  body: "All units are requested to submit verified reports on or before the confirmed deadline.",
});
assert.ok(memo.includes("MEMORANDUM"));
assert.ok(memo.includes("[TO BE ASSIGNED]"));

const inv = JSON.parse(
  await call("generate_invoice_md", {
    seller: "Juan Consulting",
    client: "Acme PH",
    items: [{ description: "Web Audit", qty: 2, unitPrice: 5000 }],
    taxPercent: 12,
  }),
);
assert.equal(inv.subtotal, 10000);
assert.equal(inv.total, 11200);

const minutes = await call("format_meeting_minutes", {
  title: "Weekly Sync",
  date: "2026-12-26",
  decisions: ["Use official agency memo template"],
  actionItems: [{ task: "Prepare report" }],
});
assert.ok(minutes.includes("Weekly Sync"));

await client.close();
rmSync(path.join(pkgRoot, "faber-work-docs"), { recursive: true, force: true });
console.log("faber-work smoke test passed (13 standalone skills, gov doc, invoice, meeting minutes)");
