import assert from "node:assert/strict";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { assertInsideDocsDir, assertInsideRoot, shouldSkipFile } from "../security.js";
import { loadStudentSkills } from "../skills.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, "../..");
const sampleRoot = path.join(pkgRoot, "src/test/sample-project");
const bigFile = path.join(sampleRoot, "big-module.ts");

// 1. Ensure >1,000-line sample file exists
const bigLines = Array.from({ length: 1050 }, (_, i) => `export const line${i + 1} = ${i + 1};`).join("\n");
writeFileSync(bigFile, bigLines, "utf8");

// 2. Clean previous test faber-docs/
rmSync(path.join(sampleRoot, "faber-docs"), { recursive: true, force: true });

// 3. Verify all 6 standalone skills exist with required references
const skills = loadStudentSkills();
const expectedSkills = [
  "faber-student",
  "faber-capstone",
  "faber-thesis",
  "faber-research",
  "faber-essay",
  "faber-activity",
];
for (const name of expectedSkills) {
  assert.ok(skills.has(name), `Missing skill: ${name}`);
  const skillMd = path.join(pkgRoot, "skills", name, "SKILL.md");
  const rulesRef = path.join(pkgRoot, "skills", name, "references/rules.md");
  assert.ok(existsSync(skillMd), `Missing SKILL.md for ${name}`);
  assert.ok(existsSync(rulesRef), `Missing standalone references/rules.md for ${name}`);
  assert.ok(readFileSync(rulesRef, "utf8").includes("NEEDS VERIFICATION"), "Rules must include NEEDS VERIFICATION");
}

// 4. Verify "I don't know" handling is built into capstone (SKILL.md or references/local-scan.md / rules.md)
const capRefs =
  skills.get("faber-capstone")!.content +
  "\n" +
  readFileSync(path.join(pkgRoot, "skills/faber-capstone/references/rules.md"), "utf8") +
  "\n" +
  (existsSync(path.join(pkgRoot, "skills/faber-capstone/references/local-scan.md"))
    ? readFileSync(path.join(pkgRoot, "skills/faber-capstone/references/local-scan.md"), "utf8")
    : "");
assert.ok(/don't know/i.test(capRefs), "faber-capstone must handle 'I don't know'");
assert.ok(skills.get("faber-research")!.content.includes("2026-2027"), "faber-research must note SY 2026-2027 DepEd SHS shift");
assert.ok(/live|right now|during an active/i.test(skills.get("faber-activity")!.content), "faber-activity must refuse live quiz answers");

// 5. Verify secret skipping & path traversal blocking
assert.ok(shouldSkipFile(".env")?.includes("secret"), ".env must be skipped as secret");
assert.throws(() => assertInsideRoot(sampleRoot, "../outside.txt"), /Blocked path outside project root/);
assert.throws(() => assertInsideDocsDir(sampleRoot, "../README.md"), /Write blocked/);

// 6. Test MCP Client <-> stdio server end-to-end (scan, >1000 line chunk read, .env block, fake citation)
const { Client } = await import("@modelcontextprotocol/sdk/client/index.js");
const { StdioClientTransport } = await import("@modelcontextprotocol/sdk/client/stdio.js");

const transport = new StdioClientTransport({
  command: process.execPath,
  args: [path.join(pkgRoot, "dist/index.js"), "--mode=stdio"],
  env: { ...process.env, FABER_STUDENT_ROOT: sampleRoot },
});
const client = new Client({ name: "faber-student-smoke", version: "1.0.0" });
await client.connect(transport);

const call = async (name: string, args: Record<string, unknown> = {}) => {
  const res = (await client.callTool({ name, arguments: args })) as {
    content: Array<{ type: string; text: string }>;
  };
  return res.content[0].text;
};

// scan_project
const scanJson = JSON.parse(await call("scan_project", { projectRoot: sampleRoot }));
assert.ok(scanJson.entries.some((e: { path: string; status: string }) => e.path === ".env" && e.status === "skipped"), ".env must be skipped in manifest");
assert.ok(existsSync(path.join(sampleRoot, "faber-docs/scan/manifest.md")), "manifest.md must be written");
const manifestContent = readFileSync(path.join(sampleRoot, "faber-docs/scan/manifest.md"), "utf8");
assert.ok(!manifestContent.includes("DO_NOT_LEAK"), "Secret must NEVER appear in manifest");

// try reading .env directly -> blocked
const envRead = JSON.parse(await call("read_file_chunk", { projectRoot: sampleRoot, filePath: ".env" }));
assert.equal(envRead.blocked, true, "Reading .env must be blocked");

// read >1,000-line file in chunks until EOF
const c1 = JSON.parse(await call("read_file_chunk", { projectRoot: sampleRoot, filePath: "big-module.ts", startLine: 1, endLine: 400 }));
assert.equal(c1.reachedEnd, false, "First chunk of 1050-line file must not mark EOF");
await call("read_file_chunk", { projectRoot: sampleRoot, filePath: "big-module.ts", startLine: 401, endLine: 800 });
const c3 = JSON.parse(await call("read_file_chunk", { projectRoot: sampleRoot, filePath: "big-module.ts", startLine: 801, endLine: 1200 }));
assert.equal(c3.reachedEnd, true, "Final chunk must reach EOF");
await call("read_file_chunk", { projectRoot: sampleRoot, filePath: "README.md", startLine: 1, endLine: 100 });

const statusJson = JSON.parse(await call("scan_status", { projectRoot: sampleRoot }));
assert.equal(statusJson.complete, true, `Expected scan complete, got remaining: ${JSON.stringify(statusJson.remaining)}`);

// create_docs_structure + generate_prompt_md
await call("create_docs_structure", { projectRoot: sampleRoot, title: "Sample Capstone", chapterCount: 5 });
assert.ok(existsSync(path.join(sampleRoot, "faber-docs/chapter-1.md")));
await call("generate_prompt_md", {
  projectRoot: sampleRoot,
  title: "Sample Capstone",
  type: "capstone",
  unconfirmed: ["Adviser name"],
});
const promptMd = readFileSync(path.join(sampleRoot, "faber-docs/Prompt.md"), "utf8");
assert.ok(promptMd.includes("[NEEDS VERIFICATION] Adviser name"));
assert.ok(!promptMd.includes("DO_NOT_LEAK"));

// check_consistency
const consistency = JSON.parse(await call("check_consistency", { title: "Sample", objectives: "Obj 1\nObj 2", conclusions: "" }));
assert.equal(consistency.aligned, false);

// verify_reference on a non-existent DOI (must return not_found or network_unavailable — NEVER verified!)
const fakeRef = JSON.parse(await call("verify_reference", { query: "10.9999/this-doi-does-not-exist-faber-test-99999" }));
assert.ok(
  fakeRef.status === "not_found" || fakeRef.status === "network_unavailable",
  `Expected not_found/network_unavailable for fake DOI, got ${fakeRef.status}`,
);

// export_docx + export_pdf
const docxRes = JSON.parse(await call("export_docx", { projectRoot: sampleRoot, fileName: "test.docx", markdown: "# Test Heading\n\nBody paragraph." }));
assert.ok(existsSync(path.join(sampleRoot, docxRes.saved)), "DOCX export must exist");
const pdfRes = JSON.parse(await call("export_pdf", { projectRoot: sampleRoot, fileName: "test.pdf", markdown: "# Test Heading\n\nBody paragraph." }));
assert.ok(existsSync(path.join(sampleRoot, pdfRes.saved)), "PDF export must exist");

await client.close();
mkdirSync(path.join(sampleRoot, "faber-docs"), { recursive: true });
rmSync(path.join(sampleRoot, "faber-docs"), { recursive: true, force: true });

console.log(
  `faber-student smoke test passed (6 standalone skills, >1000-line chunking, .env blocked, fake DOI -> ${fakeRef.status}, docx & pdf exported)`,
);
