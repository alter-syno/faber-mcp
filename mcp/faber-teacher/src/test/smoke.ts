import assert from "node:assert/strict";
import { existsSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadTeacherSkills } from "../skills.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkgRoot = path.resolve(__dirname, "../..");

const skills = loadTeacherSkills();
for (const name of [
  "faber-teacher",
  "faber-lesson-plan",
  "faber-grade",
  "faber-teacher-activity",
  "faber-attendance",
  "faber-check",
]) {
  assert.ok(skills.has(name), `Missing skill: ${name}`);
  assert.ok(existsSync(path.join(pkgRoot, "skills", name, "references/rules.md")), `Missing rules.md for ${name}`);
}

const { Client } = await import("@modelcontextprotocol/sdk/client/index.js");
const { StdioClientTransport } = await import("@modelcontextprotocol/sdk/client/stdio.js");

const transport = new StdioClientTransport({
  command: process.execPath,
  args: [path.join(pkgRoot, "dist/index.js"), "--mode=stdio"],
});
const client = new Client({ name: "faber-teacher-smoke", version: "1.0.0" });
await client.connect(transport);

const call = async (name: string, args: Record<string, unknown> = {}) => {
  const res = (await client.callTool({ name, arguments: args })) as { content: Array<{ type: string; text: string }> };
  return res.content[0].text;
};

const grade = JSON.parse(
  await call("calculate_grade", {
    studentName: "Sample Student",
    components: [
      { name: "Written", score: 40, maxScore: 50, weightPercent: 50 },
      { name: "Performance", score: 45, maxScore: 50, weightPercent: 50 },
    ],
  }),
);
assert.equal(grade.finalGrade, 85);

const sets = JSON.parse(
  await call("build_activity_sets", {
    items: [
      { question: "Q1?", answer: "A1" },
      { question: "Q2?", answer: "A2" },
      { question: "Q3?", answer: "A3" },
    ],
  }),
);
assert.equal(sets.setA.length, 3);
assert.equal(sets.setB.length, 3);

const check = JSON.parse(
  await call("check_worksheet", {
    studentName: "Sample Student",
    items: [
      { number: 1, expectedAnswer: "Manila", studentAnswer: "manila", points: 1 },
      { number: 2, expectedAnswer: "Photosynthesis", studentAnswer: "photo", points: 1 },
      { number: 3, expectedAnswer: "Open essay", studentAnswer: "Plants make food.", points: 5, subjective: true },
    ],
  }),
);
assert.equal(check.autoScoredPoints, 1);
assert.equal(check.needsTeacherReview, 2);

const attendance = await call("format_attendance", {
  date: "2026-12-26",
  subjectOrSection: "IT-1A",
  records: [
    { name: "Juan Dela Cruz", status: "P" },
    { name: "Maria Santos", status: "E", remarks: "Medical note" },
  ],
});
assert.ok(attendance.includes("Formal Attendance Sheet"));

await client.close();
rmSync(path.join(pkgRoot, "faber-teacher-docs"), { recursive: true, force: true });
console.log("faber-teacher smoke test passed (6 standalone skills, grading, Set A/B, attendance, worksheet check)");
