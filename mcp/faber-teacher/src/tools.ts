import { createWriteStream, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { Document, HeadingLevel, Packer, Paragraph, TextRun } from "docx";
import PDFDocument from "pdfkit";
import { z } from "zod";

function jsonOut(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function isSafeDocsPath(projectRoot: string, relName: string): string {
  const docsDir = path.resolve(projectRoot, "faber-teacher-docs", "exports");
  const safeName = path.basename(relName);
  return path.join(docsDir, safeName);
}

function findTeacherFiles(root: string, rel = "", out: string[] = []): string[] {
  const skipDirs = new Set(["node_modules", ".git", ".next", "dist", "build", "faber-teacher-docs"]);
  const cur = path.join(root, rel);
  if (!existsSync(cur)) return out;
  for (const entry of readdirSync(cur, { withFileTypes: true })) {
    const childRel = rel ? `${rel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      if (skipDirs.has(entry.name)) continue;
      findTeacherFiles(root, childRel, out);
    } else if (!/^\.env($|\.)|\.pem$|\.key$/i.test(entry.name)) {
      if (/\.(md|txt|pdf|docx|pptx|xlsx|csv)$/i.test(entry.name)) {
        out.push(childRel);
      }
    }
  }
  return out;
}

export function registerTeacherTools(server: McpServer, mode: "stdio" | "http"): void {
  if (mode === "stdio") {
    server.tool(
      "scan_teacher_files",
      "Scan the current folder (read-only) for Rubric, Lesson Plan, Syllabus, and course reference files (skips .env and secrets).",
      { projectRoot: z.string().optional() },
      async ({ projectRoot }) => {
        const root = path.resolve(projectRoot || process.cwd());
        const files = findTeacherFiles(root).sort();
        const categorized = {
          rubrics: files.filter((f) => /rubric/i.test(f)),
          syllabi: files.filter((f) => /syllabus|curriculum|course[-_ ]?outline/i.test(f)),
          lessonPlans: files.filter((f) => /lesson|plan|dll|dlp/i.test(f)),
          other: files.filter((f) => !/rubric|syllabus|curriculum|course[-_ ]?outline|lesson|plan|dll|dlp/i.test(f)),
        };
        return jsonOut({
          projectRoot: root,
          totalFound: files.length,
          categorized,
          askTeacher: "Confirm which rubric, lesson plan, and syllabus files should be used before generating lessons or code.",
        });
      },
    );
  }

  server.tool(
    "generate_lesson_plan",
    "Generate a structured, teacher-ready lesson plan outline in Markdown from confirmed objectives, duration, and rubric/syllabus notes.",
    {
      subject: z.string().min(1),
      topic: z.string().min(1),
      gradeLevel: z.string().min(1),
      duration: z.string().default("60 minutes"),
      objectives: z.array(z.string()).min(1),
      activities: z.array(z.string()).default([]),
      assessment: z.string().default("[NEEDS CONFIRMATION FROM TEACHER]"),
    },
    async ({ subject, topic, gradeLevel, duration, objectives, activities, assessment }) => {
      const md = `# Lesson Plan — ${topic}

- **Subject:** ${subject}
- **Grade / Year Level:** ${gradeLevel}
- **Duration:** ${duration}

## Learning Objectives
${objectives.map((o, i) => `${i + 1}. ${o}`).join("\n")}

## Lesson Flow
1. **Warm-up / Review** (5–10 min) — connect to prior lesson.
2. **Lesson Proper / Guided Example** — teach core concept clearly.
3. **Practice / Activity**
${(activities.length ? activities : ["[ASK TEACHER] Confirm group or individual activity."]).map((a) => `   - ${a}`).join("\n")}
4. **Wrap-up & Exit Check** (5 min) — quick check for understanding.

## Assessment
${assessment}

## Teacher Check Notes
- Verify all facts, examples, and curriculum codes against your school syllabus before class.
`;
      return { content: [{ type: "text" as const, text: md }] };
    },
  );

  server.tool(
    "generate_slide_outline",
    "Generate a slide-by-slide presentation outline matching the teacher's requested slide count and style.",
    {
      topic: z.string().min(1),
      slideCount: z.number().int().min(3).max(40).default(10),
      style: z.string().default("Clean classroom visual"),
      keyPoints: z.array(z.string()).default([]),
    },
    async ({ topic, slideCount, style, keyPoints }) => {
      const slides = Array.from({ length: slideCount }, (_, i) => {
        if (i === 0) return { slide: 1, title: topic, purpose: "Title slide (subject, date, teacher name)" };
        if (i === 1) return { slide: 2, title: "Learning Objectives", purpose: "List what students will be able to do" };
        if (i === slideCount - 1) return { slide: slideCount, title: "Recap & Next Steps", purpose: "Quick check question + assignment reminder" };
        const kp = keyPoints[i - 2];
        return {
          slide: i + 1,
          title: kp || `Core Concept ${i - 1}`,
          purpose: kp ? `Explain and illustrate: ${kp}` : "[Fill from confirmed lesson content]",
        };
      });
      return jsonOut({
        topic,
        slideCount,
        style,
        slides,
        conversionNote: "Paste into PowerPoint, Google Slides, or Canva (or export Markdown via Pandoc: pandoc slides.md -o slides.pptx).",
      });
    },
  );

  server.tool(
    "calculate_grade",
    "Calculate exact weighted grades from teacher-provided scores and weights. Never invents missing scores.",
    {
      studentName: z.string().min(1),
      passingScore: z.number().default(75),
      components: z
        .array(
          z.object({
            name: z.string(),
            score: z.number(),
            maxScore: z.number().positive(),
            weightPercent: z.number().min(0).max(100),
          }),
        )
        .min(1),
    },
    async ({ studentName, passingScore, components }) => {
      const totalWeight = components.reduce((acc, c) => acc + c.weightPercent, 0);
      const breakdown = components.map((c) => {
        const pct = (c.score / c.maxScore) * 100;
        const weighted = (pct * c.weightPercent) / 100;
        return { ...c, percentage: Number(pct.toFixed(2)), weightedContribution: Number(weighted.toFixed(2)) };
      });
      const finalGrade = Number(breakdown.reduce((acc, b) => acc + b.weightedContribution, 0).toFixed(2));
      return jsonOut({
        studentName,
        totalWeightPercent: totalWeight,
        warning: totalWeight !== 100 ? `Weights sum to ${totalWeight}% (expected 100%). Confirm with teacher.` : null,
        finalGrade,
        passed: finalGrade >= passingScore,
        passingScore,
        breakdown,
      });
    },
  );

  server.tool(
    "build_activity_sets",
    "Split and deterministically shuffle teacher-provided activity items into Set A and Set B anti-cheat versions with matching answer keys.",
    {
      title: z.string().default("Class Activity"),
      seed: z.number().int().default(2026),
      items: z
        .array(
          z.object({
            question: z.string(),
            answer: z.string(),
            points: z.number().positive().default(1),
          }),
        )
        .min(2),
    },
    async ({ title, seed, items }) => {
      const shuffle = <T,>(arr: T[], sInit: number): T[] => {
        const copy = [...arr];
        let s = sInit >>> 0;
        for (let i = copy.length - 1; i > 0; i--) {
          s = (s * 1664525 + 1013904223) >>> 0;
          const j = s % (i + 1);
          [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        return copy;
      };
      const setA = items.map((it, i) => ({ number: i + 1, ...it }));
      const setB = shuffle(items, seed).map((it, i) => ({ number: i + 1, ...it }));
      const totalPoints = items.reduce((a, b) => a + b.points, 0);
      return jsonOut({
        title,
        totalItems: items.length,
        totalPoints,
        setA: setA.map(({ number, question, points }) => ({ number, question, points })),
        setB: setB.map(({ number, question, points }) => ({ number, question, points })),
        answerKeySetA: setA.map(({ number, answer, points }) => ({ number, answer, points })),
        answerKeySetB: setB.map(({ number, answer, points }) => ({ number, answer, points })),
      });
    },
  );

  server.tool(
    "format_attendance",
    "Build a formal dated attendance sheet with Present/Absent/Late/Excused totals from a teacher-confirmed student list.",
    {
      date: z.string().min(1),
      subjectOrSection: z.string().min(1),
      teacherName: z.string().default("[Teacher Name]"),
      records: z
        .array(
          z.object({
            name: z.string(),
            status: z.enum(["P", "A", "L", "E"]),
            remarks: z.string().optional(),
          }),
        )
        .min(1),
    },
    async ({ date, subjectOrSection, teacherName, records }) => {
      const counts = { P: 0, A: 0, L: 0, E: 0 };
      for (const r of records) counts[r.status]++;
      const rows = records
        .map((r, i) => `| ${i + 1} | ${r.name} | ${r.status} | ${r.remarks || "-"} |`)
        .join("\n");
      const presentPct = (((counts.P + counts.L) / records.length) * 100).toFixed(1);
      const md = `# Formal Attendance Sheet

- **Date:** ${date}
- **Subject / Section:** ${subjectOrSection}
- **Teacher:** ${teacherName}
- **Summary:** ${records.length} total | Present: ${counts.P} | Late: ${counts.L} | Absent: ${counts.A} | Excused: ${counts.E} (${presentPct}% attended)

| # | Student Name | Status (P/A/L/E) | Remarks |
| ---: | :--- | :---: | :--- |
${rows}
`;
      return { content: [{ type: "text" as const, text: md }] };
    },
  );

  server.tool(
    "check_worksheet",
    "Check a student's worksheet answers against the teacher's answer key. Marks ambiguous or subjective answers as needs_teacher_review instead of guessing.",
    {
      studentName: z.string().min(1),
      caseSensitive: z.boolean().default(false),
      items: z
        .array(
          z.object({
            number: z.number().int().positive(),
            expectedAnswer: z.string(),
            studentAnswer: z.string(),
            points: z.number().positive().default(1),
            subjective: z.boolean().default(false),
          }),
        )
        .min(1),
    },
    async ({ studentName, caseSensitive, items }) => {
      const norm = (s: string) => (caseSensitive ? s.trim() : s.trim().toLowerCase()).replace(/\s+/g, " ");
      let earned = 0;
      let total = 0;
      const results = items.map((item) => {
        total += item.points;
        if (item.subjective || !item.studentAnswer.trim()) {
          return {
            number: item.number,
            result: item.studentAnswer.trim() ? "needs_teacher_review" : "blank",
            pointsAwarded: 0,
            maxPoints: item.points,
            studentAnswer: item.studentAnswer,
            expectedAnswer: item.expectedAnswer,
          };
        }
        const exact = norm(item.studentAnswer) === norm(item.expectedAnswer);
        if (exact) {
          earned += item.points;
          return {
            number: item.number,
            result: "correct",
            pointsAwarded: item.points,
            maxPoints: item.points,
            studentAnswer: item.studentAnswer,
            expectedAnswer: item.expectedAnswer,
          };
        }
        const nearMatch =
          norm(item.expectedAnswer).includes(norm(item.studentAnswer)) ||
          norm(item.studentAnswer).includes(norm(item.expectedAnswer));
        return {
          number: item.number,
          result: nearMatch ? "needs_teacher_review" : "incorrect",
          pointsAwarded: 0,
          maxPoints: item.points,
          studentAnswer: item.studentAnswer,
          expectedAnswer: item.expectedAnswer,
        };
      });
      const reviewCount = results.filter((r) => r.result === "needs_teacher_review").length;
      return jsonOut({
        studentName,
        autoScoredPoints: earned,
        totalPoints: total,
        needsTeacherReview: reviewCount,
        note: reviewCount > 0 ? "Ask the teacher to confirm all items marked needs_teacher_review before finalizing." : "All items checked.",
        results,
      });
    },
  );

  server.tool(
    "export_lesson_docx",
    mode === "stdio"
      ? "Export lesson plan/activity Markdown to a real .docx file in faber-teacher-docs/exports/."
      : "Return clean Markdown plus steps to save as Word (.docx).",
    {
      projectRoot: z.string().optional(),
      fileName: z.string().default("lesson-plan.docx"),
      markdown: z.string().min(1),
    },
    async ({ projectRoot, fileName, markdown }) => {
      if (mode === "http") {
        return jsonOut({
          mode: "remote",
          format: "docx",
          instructions: "Paste into Google Docs or Microsoft Word (Save As .docx), or run: pandoc file.md -o file.docx",
          markdown,
        });
      }
      const root = path.resolve(projectRoot || process.cwd());
      const dest = isSafeDocsPath(root, fileName.replace(/\.docx$/i, "") + ".docx");
      const children = markdown.replace(/\r\n/g, "\n").split("\n").map((line) => {
        if (line.startsWith("# ")) return new Paragraph({ text: line.slice(2), heading: HeadingLevel.HEADING_1 });
        if (line.startsWith("## ")) return new Paragraph({ text: line.slice(3), heading: HeadingLevel.HEADING_2 });
        return new Paragraph({ children: [new TextRun(line)] });
      });
      const buf = await Packer.toBuffer(new Document({ sections: [{ children }] }));
      mkdirSync(path.dirname(dest), { recursive: true });
      writeFileSync(dest, buf);
      return jsonOut({ saved: `faber-teacher-docs/exports/${path.basename(dest)}` });
    },
  );

  server.tool(
    "export_lesson_pdf",
    mode === "stdio"
      ? "Export lesson plan/activity Markdown to a real .pdf file in faber-teacher-docs/exports/."
      : "Return clean Markdown plus steps to save as PDF.",
    {
      projectRoot: z.string().optional(),
      fileName: z.string().default("lesson-plan.pdf"),
      markdown: z.string().min(1),
    },
    async ({ projectRoot, fileName, markdown }) => {
      if (mode === "http") {
        return jsonOut({
          mode: "remote",
          format: "pdf",
          instructions: "Paste into Google Docs or Word and export as PDF, or run: pandoc file.md -o file.pdf",
          markdown,
        });
      }
      const root = path.resolve(projectRoot || process.cwd());
      const dest = isSafeDocsPath(root, fileName.replace(/\.pdf$/i, "") + ".pdf");
      mkdirSync(path.dirname(dest), { recursive: true });
      await new Promise<void>((resolve, reject) => {
        const pdf = new PDFDocument({ margin: 54 });
        const stream = createWriteStream(dest);
        stream.on("finish", resolve);
        stream.on("error", reject);
        pdf.on("error", reject);
        pdf.pipe(stream);
        for (const raw of markdown.replace(/\r\n/g, "\n").split("\n")) {
          if (raw.startsWith("# ")) pdf.moveDown(0.4).font("Helvetica-Bold").fontSize(17).text(raw.slice(2));
          else if (raw.startsWith("## ")) pdf.moveDown(0.3).font("Helvetica-Bold").fontSize(13).text(raw.slice(3));
          else if (!raw.trim()) pdf.moveDown(0.3);
          else pdf.font("Helvetica").fontSize(11).text(raw);
        }
        pdf.end();
      });
      return jsonOut({ saved: `faber-teacher-docs/exports/${path.basename(dest)}` });
    },
  );
}
