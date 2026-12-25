import { createWriteStream, mkdirSync } from "node:fs";
import path from "node:path";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { Document, HeadingLevel, Packer, Paragraph, TextRun } from "docx";
import PDFDocument from "pdfkit";
import { z } from "zod";
import { assertInsideDocsDir, resolveProjectRoot } from "../security.js";

function jsonOut(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function conversionInstructions(format: "docx" | "pdf") {
  return format === "docx"
    ? "Remote/web mode cannot save files directly to your PC. Copy the Markdown into Google Docs or Microsoft Word (File -> Download/Save As .docx), or run: pandoc manuscript.md -o manuscript.docx"
    : "Remote/web mode cannot save files directly to your PC. Paste the Markdown into Google Docs or Word and export as PDF, or run: pandoc manuscript.md -o manuscript.pdf";
}

async function writeDocx(dest: string, markdown: string): Promise<void> {
  const children: Paragraph[] = [];
  for (const raw of markdown.replace(/\r\n/g, "\n").split("\n")) {
    const line = raw.trimEnd();
    if (line.startsWith("# ")) {
      children.push(new Paragraph({ text: line.slice(2), heading: HeadingLevel.HEADING_1 }));
    } else if (line.startsWith("## ")) {
      children.push(new Paragraph({ text: line.slice(3), heading: HeadingLevel.HEADING_2 }));
    } else if (line.startsWith("### ")) {
      children.push(new Paragraph({ text: line.slice(4), heading: HeadingLevel.HEADING_3 }));
    } else if (!line.trim()) {
      children.push(new Paragraph({ text: "" }));
    } else {
      children.push(new Paragraph({ children: [new TextRun(line)] }));
    }
  }
  const doc = new Document({ sections: [{ children }] });
  const buf = await Packer.toBuffer(doc);
  mkdirSync(path.dirname(dest), { recursive: true });
  const { writeFileSync } = await import("node:fs");
  writeFileSync(dest, buf);
}

async function writePdf(dest: string, markdown: string): Promise<void> {
  mkdirSync(path.dirname(dest), { recursive: true });
  await new Promise<void>((resolve, reject) => {
    const pdf = new PDFDocument({ margin: 54 });
    const stream = createWriteStream(dest);
    stream.on("finish", resolve);
    stream.on("error", reject);
    pdf.on("error", reject);
    pdf.pipe(stream);

    for (const raw of markdown.replace(/\r\n/g, "\n").split("\n")) {
      const line = raw.trimEnd();
      if (line.startsWith("# ")) {
        pdf.moveDown(0.5).font("Helvetica-Bold").fontSize(18).text(line.slice(2));
        pdf.moveDown(0.25);
      } else if (line.startsWith("## ")) {
        pdf.moveDown(0.4).font("Helvetica-Bold").fontSize(14).text(line.slice(3));
        pdf.moveDown(0.2);
      } else if (line.startsWith("### ")) {
        pdf.moveDown(0.3).font("Helvetica-Bold").fontSize(12).text(line.slice(4));
      } else if (!line.trim()) {
        pdf.moveDown(0.35);
      } else {
        pdf.font("Helvetica").fontSize(11).text(line);
      }
    }
    pdf.end();
  });
}

export function registerExportTools(server: McpServer, mode: "stdio" | "http"): void {
  server.tool(
    "export_docx",
    mode === "stdio"
      ? "Export Markdown to a real .docx file strictly inside faber-docs/exports/."
      : "Return clean Markdown plus simple instructions to convert it to Word (.docx) (remote mode does not write local files).",
    {
      projectRoot: z.string().optional(),
      fileName: z.string().default("manuscript.docx"),
      markdown: z.string().min(1),
    },
    async ({ projectRoot, fileName, markdown }) => {
      if (mode === "http") {
        return jsonOut({
          mode: "remote",
          format: "docx",
          instructions: conversionInstructions("docx"),
          markdown,
        });
      }
      const root = resolveProjectRoot(projectRoot);
      const safeName = path.basename(fileName).replace(/\.docx$/i, "") + ".docx";
      const dest = assertInsideDocsDir(root, `exports/${safeName}`);
      await writeDocx(dest, markdown);
      return jsonOut({ saved: `faber-docs/exports/${safeName}` });
    },
  );

  server.tool(
    "export_pdf",
    mode === "stdio"
      ? "Export Markdown to a real .pdf file strictly inside faber-docs/exports/."
      : "Return clean Markdown plus simple instructions to convert it to PDF (remote mode does not write local files).",
    {
      projectRoot: z.string().optional(),
      fileName: z.string().default("manuscript.pdf"),
      markdown: z.string().min(1),
    },
    async ({ projectRoot, fileName, markdown }) => {
      if (mode === "http") {
        return jsonOut({
          mode: "remote",
          format: "pdf",
          instructions: conversionInstructions("pdf"),
          markdown,
        });
      }
      const root = resolveProjectRoot(projectRoot);
      const safeName = path.basename(fileName).replace(/\.pdf$/i, "") + ".pdf";
      const dest = assertInsideDocsDir(root, `exports/${safeName}`);
      await writePdf(dest, markdown);
      return jsonOut({ saved: `faber-docs/exports/${safeName}` });
    },
  );
}
