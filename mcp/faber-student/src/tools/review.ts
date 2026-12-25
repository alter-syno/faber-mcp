import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

function jsonOut(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

export function registerReviewTools(server: McpServer): void {
  server.tool(
    "check_consistency",
    "Check alignment across title, problem, objectives, scope, methodology, system/data, and conclusions. Flags missing or mismatched sections with severity and fixes.",
    {
      title: z.string().default(""),
      problem: z.string().default(""),
      objectives: z.string().default(""),
      scope: z.string().default(""),
      methodology: z.string().default(""),
      systemOrData: z.string().default(""),
      conclusions: z.string().default(""),
    },
    async (input) => {
      const findings: {
        severity: "Critical" | "Major" | "Minor";
        source: string;
        issue: string;
        fix: string;
      }[] = [];

      const required = [
        ["title", "Title"],
        ["problem", "Statement of the Problem"],
        ["objectives", "Objectives"],
        ["scope", "Scope and Delimitations"],
        ["methodology", "Methodology"],
        ["systemOrData", "System / Data Evidence"],
        ["conclusions", "Conclusions"],
      ] as const;

      for (const [key, label] of required) {
        if (!input[key].trim()) {
          findings.push({
            severity: key === "conclusions" ? "Major" : "Critical",
            source: label,
            issue: `${label} is missing.`,
            fix: `Provide the actual ${label.toLowerCase()} or mark it [NEEDS VERIFICATION] before defense.`,
          });
        }
      }

      if (input.objectives && input.conclusions) {
        const objLines = input.objectives.split(/\r?\n/).filter((l) => l.trim().length > 8).length;
        const concLines = input.conclusions.split(/\r?\n/).filter((l) => l.trim().length > 8).length;
        if (objLines > 0 && concLines < objLines) {
          findings.push({
            severity: "Major",
            source: "Objectives vs Conclusions",
            issue: `There are ${objLines} objective item(s) but only ${concLines} conclusion line(s).`,
            fix: "Ensure every specific objective has a matching conclusion backed by real evidence.",
          });
        }
      }

      return jsonOut({
        aligned: findings.length === 0,
        findingCount: findings.length,
        findings,
      });
    },
  );

  server.tool(
    "verify_reference",
    "Verify a citation or DOI against the public Crossref API. Never invents authors, years, or DOIs; returns verified, not_found, or network_unavailable.",
    {
      query: z.string().min(2).describe("Title, author+title, or DOI to check."),
    },
    async ({ query }) => {
      const trimmed = query.trim();
      const isDoi = /^10\.\d{4,9}\/\S+$/i.test(trimmed.replace(/^https?:\/\/doi\.org\//i, ""));
      const endpoint = isDoi
        ? `https://api.crossref.org/works/${encodeURIComponent(trimmed.replace(/^https?:\/\/doi\.org\//i, ""))}`
        : `https://api.crossref.org/works?query.bibliographic=${encodeURIComponent(trimmed)}&rows=3`;

      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 8000);
        const res = await fetch(endpoint, {
          signal: controller.signal,
          headers: { "User-Agent": "FaberStudentMCP/1.0 (https://github.com/alter-syno/faber-mcp)" },
        });
        clearTimeout(timer);

        if (res.status === 404) {
          return jsonOut({
            status: "not_found",
            query: trimmed,
            note: "No matching record found on Crossref. Mark this citation [NEEDS VERIFICATION] and ask the user for the exact source link.",
          });
        }
        if (!res.ok) {
          return jsonOut({
            status: "network_unavailable",
            query: trimmed,
            httpStatus: res.status,
            note: "Crossref did not return a usable response. Do not treat this citation as verified.",
          });
        }

        const payload = (await res.json()) as {
          message?: {
            items?: Array<{
              title?: string[];
              DOI?: string;
              URL?: string;
              author?: Array<{ given?: string; family?: string }>;
              issued?: { "date-parts"?: number[][] };
            }>;
            title?: string[];
            DOI?: string;
            URL?: string;
            author?: Array<{ given?: string; family?: string }>;
            issued?: { "date-parts"?: number[][] };
          };
        };

        const rawItems = isDoi && payload.message?.DOI ? [payload.message] : payload.message?.items || [];
        const matches = rawItems.map((item) => ({
          title: item.title?.[0] || "",
          authors: (item.author || []).map((a) => `${a.given || ""} ${a.family || ""}`.trim()).filter(Boolean),
          year: item.issued?.["date-parts"]?.[0]?.[0] || null,
          doi: item.DOI || null,
          url: item.URL || (item.DOI ? `https://doi.org/${item.DOI}` : null),
        }));

        const strongMatch = isDoi
          ? matches.length > 0
          : matches.some((m) =>
              m.title.toLowerCase().includes(trimmed.toLowerCase().slice(0, Math.min(20, trimmed.length))),
            );

        if (!strongMatch) {
          return jsonOut({
            status: "not_found",
            query: trimmed,
            note: "No exact/strong match found on Crossref. Mark this citation [NEEDS VERIFICATION].",
            closestCandidates: matches,
          });
        }

        return jsonOut({ status: "verified", query: trimmed, matches });
      } catch (err) {
        return jsonOut({
          status: "network_unavailable",
          query: trimmed,
          error: err instanceof Error ? err.message : "Network error",
          note: "Could not reach Crossref right now. Mark this citation [NEEDS VERIFICATION].",
        });
      }
    },
  );
}
