import { createWriteStream, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { Document, HeadingLevel, Packer, Paragraph, TextRun } from "docx";
import PDFDocument from "pdfkit";
import { z } from "zod";

function jsonOut(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function safeExportPath(projectRoot: string, fileName: string): string {
  return path.join(path.resolve(projectRoot, "faber-work-docs", "exports"), path.basename(fileName));
}

export function registerWorkTools(server: McpServer, mode: "stdio" | "http"): void {
  server.tool(
    "build_gov_document",
    "Format a formal government document (Memorandum, Office Order, Special Order, Transmittal Letter, Indorsement, Notice of Meeting, Accomplishment Report, Resolution, Routing Slip). Leaves blank official fields as [TO BE ASSIGNED] — never invents memo numbers or laws.",
    {
      documentType: z.enum([
        "Memorandum",
        "Office Order",
        "Special Order",
        "Transmittal Letter",
        "Indorsement",
        "Notice of Meeting",
        "Accomplishment Report",
        "Resolution",
        "Routing Slip",
      ]),
      agency: z.string().default("[AGENCY / OFFICE NAME]"),
      referenceNo: z.string().default("[TO BE ASSIGNED]"),
      date: z.string().default("[DATE]"),
      to: z.string().default("[RECIPIENT NAME / POSITION]"),
      from: z.string().default("[SENDER NAME / POSITION]"),
      subject: z.string().min(1),
      body: z.string().min(1),
      signatory: z.string().default("[SIGNATORY NAME & POSITION]"),
      note: z.string().default("DEFAULT format — transfer onto your agency's official letterhead and confirm against current agency issuance."),
    },
    async (a) => {
      const md = `> ${a.note}

# ${a.documentType.toUpperCase()}

**${a.agency}**
**${a.documentType} No.:** ${a.referenceNo}
**DATE:** ${a.date}

---

**TO:** ${a.to}
**FROM:** ${a.from}
**SUBJECT:** ${a.subject}

---

${a.body}

---

**${a.signatory}**
${a.agency}
`;
      return { content: [{ type: "text" as const, text: md }] };
    },
  );

  server.tool(
    "format_meeting_minutes",
    "Turn confirmed meeting notes into formal minutes with Decisions and Action Items (owner & due date).",
    {
      title: z.string().min(1),
      date: z.string().min(1),
      attendees: z.array(z.string()).default([]),
      decisions: z.array(z.string()).default([]),
      actionItems: z
        .array(
          z.object({
            task: z.string(),
            owner: z.string().default("[TO BE CONFIRMED]"),
            dueDate: z.string().default("[TO BE CONFIRMED]"),
          }),
        )
        .default([]),
    },
    async ({ title, date, attendees, decisions, actionItems }) => {
      const decBlock = decisions.length ? decisions.map((d) => `- ${d}`).join("\n") : "- None recorded";
      const rows = actionItems.length
        ? actionItems.map((i, idx) => `| ${idx + 1} | ${i.task} | ${i.owner} | ${i.dueDate} |`).join("\n")
        : "| - | No action items recorded | - | - |";
      const md = `# Meeting Minutes — ${title}

- **Date:** ${date}
- **Attendees:** ${attendees.length ? attendees.join(", ") : "[TO BE CONFIRMED]"}

## Decisions Made
${decBlock}

## Action Items
| # | Task | Owner | Due Date |
| ---: | :--- | :--- | :--- |
${rows}
`;
      return { content: [{ type: "text" as const, text: md }] };
    },
  );

  server.tool(
    "generate_invoice_md",
    "Compute exact subtotal, discount, tax, and total for a freelance/project invoice without inventing rates or amounts.",
    {
      invoiceNo: z.string().default("[TO BE ASSIGNED]"),
      currency: z.string().default("PHP"),
      seller: z.string().min(1),
      client: z.string().min(1),
      dueDate: z.string().default("[DUE DATE]"),
      discountPercent: z.number().min(0).max(100).default(0),
      taxPercent: z.number().min(0).max(100).default(0),
      items: z
        .array(
          z.object({
            description: z.string(),
            qty: z.number().positive(),
            unitPrice: z.number().min(0),
          }),
        )
        .min(1),
    },
    async ({ invoiceNo, currency, seller, client, dueDate, discountPercent, taxPercent, items }) => {
      const subtotal = items.reduce((sum, it) => sum + it.qty * it.unitPrice, 0);
      const discount = subtotal * (discountPercent / 100);
      const taxable = subtotal - discount;
      const tax = taxable * (taxPercent / 100);
      const total = taxable + tax;
      const rows = items
        .map((it) => `| ${it.description} | ${it.qty} | ${currency} ${it.unitPrice.toFixed(2)} | ${currency} ${(it.qty * it.unitPrice).toFixed(2)} |`)
        .join("\n");
      return jsonOut({
        invoiceNo,
        currency,
        subtotal: Number(subtotal.toFixed(2)),
        discount: Number(discount.toFixed(2)),
        tax: Number(tax.toFixed(2)),
        total: Number(total.toFixed(2)),
        markdown: `# INVOICE ${invoiceNo}\n\n- **From:** ${seller}\n- **Bill To:** ${client}\n- **Due Date:** ${dueDate}\n\n| Description | Qty | Unit Price | Amount |\n| :--- | ---: | ---: | ---: |\n${rows}\n\n- **Subtotal:** ${currency} ${subtotal.toFixed(2)}\n- **Discount (${discountPercent}%):** -${currency} ${discount.toFixed(2)}\n- **Tax (${taxPercent}%):** ${currency} ${tax.toFixed(2)}\n- **Total Due:** **${currency} ${total.toFixed(2)}**\n`,
      });
    },
  );

  server.tool(
    "build_task_schedule",
    "Group work tasks into High, Medium, and Low priority buckets with estimated hours.",
    {
      tasks: z
        .array(
          z.object({
            title: z.string(),
            priority: z.enum(["high", "medium", "low"]).default("medium"),
            estimatedHours: z.number().positive().default(1),
            dueDate: z.string().optional(),
          }),
        )
        .min(1),
    },
    async ({ tasks }) => {
      const grouped = {
        high: tasks.filter((t) => t.priority === "high"),
        medium: tasks.filter((t) => t.priority === "medium"),
        low: tasks.filter((t) => t.priority === "low"),
      };
      const totalHours = Number(tasks.reduce((s, t) => s + t.estimatedHours, 0).toFixed(1));
      return jsonOut({ totalTasks: tasks.length, totalHours, grouped });
    },
  );

  server.tool(
    "export_work_docx",
    mode === "stdio"
      ? "Export work or government document Markdown to a real .docx file in faber-work-docs/exports/."
      : "Return clean Markdown plus steps to save as Word (.docx).",
    {
      projectRoot: z.string().optional(),
      fileName: z.string().default("document.docx"),
      markdown: z.string().min(1),
    },
    async ({ projectRoot, fileName, markdown }) => {
      if (mode === "http") {
        return jsonOut({
          mode: "remote",
          format: "docx",
          instructions: "Paste into Google Docs or Microsoft Word (Save As .docx), or run: pandoc doc.md -o doc.docx",
          markdown,
        });
      }
      const root = path.resolve(projectRoot || process.cwd());
      const dest = safeExportPath(root, fileName.replace(/\.docx$/i, "") + ".docx");
      const children = markdown.replace(/\r\n/g, "\n").split("\n").map((line) => {
        if (line.startsWith("# ")) return new Paragraph({ text: line.slice(2), heading: HeadingLevel.HEADING_1 });
        if (line.startsWith("## ")) return new Paragraph({ text: line.slice(3), heading: HeadingLevel.HEADING_2 });
        return new Paragraph({ children: [new TextRun(line)] });
      });
      const buf = await Packer.toBuffer(new Document({ sections: [{ children }] }));
      mkdirSync(path.dirname(dest), { recursive: true });
      writeFileSync(dest, buf);
      return jsonOut({ saved: `faber-work-docs/exports/${path.basename(dest)}` });
    },
  );

  server.tool(
    "export_work_pdf",
    mode === "stdio"
      ? "Export work or government document Markdown to a real .pdf file in faber-work-docs/exports/."
      : "Return clean Markdown plus steps to save as PDF.",
    {
      projectRoot: z.string().optional(),
      fileName: z.string().default("document.pdf"),
      markdown: z.string().min(1),
    },
    async ({ projectRoot, fileName, markdown }) => {
      if (mode === "http") {
        return jsonOut({
          mode: "remote",
          format: "pdf",
          instructions: "Paste into Google Docs or Word and export as PDF, or run: pandoc doc.md -o doc.pdf",
          markdown,
        });
      }
      const root = path.resolve(projectRoot || process.cwd());
      const dest = safeExportPath(root, fileName.replace(/\.pdf$/i, "") + ".pdf");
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
      return jsonOut({ saved: `faber-work-docs/exports/${path.basename(dest)}` });
    },
  );
}
