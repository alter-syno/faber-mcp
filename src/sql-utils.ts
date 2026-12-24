import mysql from "mysql2/promise";

export function escapeId(identifier: string): string {
  return mysql.escapeId(identifier);
}

export function escapeValue(value: unknown): string {
  if (value === null || value === undefined) return "NULL";
  if (typeof value === "boolean") return value ? "1" : "0";
  if (typeof value === "bigint") return value.toString();
  if (typeof value === "number" || typeof value === "string") {
    return mysql.escape(value);
  }
  if (value instanceof Date) return mysql.escape(value);
  if (Buffer.isBuffer(value)) {
    return `X'${value.toString("hex")}'`;
  }
  if (typeof value === "object") {
    return mysql.escape(JSON.stringify(value));
  }
  return mysql.escape(String(value));
}

export function qualifyTable(table: string, database?: string): string {
  if (table.includes(".")) {
    const parts = table.split(".");
    return parts.map((p) => escapeId(p)).join(".");
  }
  return database ? `${escapeId(database)}.${escapeId(table)}` : escapeId(table);
}

export function splitSqlStatements(sql: string): string[] {
  const statements: string[] = [];
  let delimiter = ";";
  let current = "";
  let i = 0;
  let inSingle = false;
  let inDouble = false;
  let inBacktick = false;

  const flush = () => {
    const trimmed = current.trim();
    if (trimmed) statements.push(trimmed);
    current = "";
  };

  while (i < sql.length) {
    if (!inSingle && !inDouble && !inBacktick && (i === 0 || sql[i - 1] === "\n" || sql[i - 1] === "\r")) {
      const rest = sql.slice(i);
      const delimMatch = rest.match(/^[ \t]*DELIMITER[ \t]+(\S+)[ \t]*(?:\r?\n|$)/i);
      if (delimMatch) {
        flush();
        delimiter = delimMatch[1];
        i += delimMatch[0].length;
        continue;
      }
    }

    const ch = sql[i];
    const next = sql[i + 1];

    if (!inSingle && !inDouble && !inBacktick) {
      if ((ch === "-" && next === "-" && (sql[i + 2] === " " || sql[i + 2] === "\t" || sql[i + 2] === "\n" || sql[i + 2] === "\r" || i + 2 === sql.length)) || ch === "#") {
        while (i < sql.length && sql[i] !== "\n") i++;
        continue;
      }
      if (ch === "/" && next === "*") {
        const end = sql.indexOf("*/", i + 2);
        if (end === -1) break;
        if (sql[i + 2] === "!") {
          current += sql.slice(i, end + 2);
        }
        i = end + 2;
        continue;
      }
    }

    if (!inDouble && !inBacktick && ch === "'") {
      if (inSingle && sql[i - 1] !== "\\") {
        if (next === "'") {
          current += "''";
          i += 2;
          continue;
        }
        inSingle = false;
      } else if (!inSingle) {
        inSingle = true;
      }
      current += ch;
      i++;
      continue;
    }

    if (!inSingle && !inBacktick && ch === '"') {
      if (inDouble && sql[i - 1] !== "\\") {
        inDouble = false;
      } else if (!inDouble) {
        inDouble = true;
      }
      current += ch;
      i++;
      continue;
    }

    if (!inSingle && !inDouble && ch === "`") {
      inBacktick = !inBacktick;
      current += ch;
      i++;
      continue;
    }

    if (!inSingle && !inDouble && !inBacktick && sql.startsWith(delimiter, i)) {
      flush();
      i += delimiter.length;
      continue;
    }

    current += ch;
    i++;
  }

  flush();
  return statements;
}

export function rowsToCsv(rows: Record<string, unknown>[], columns?: string[]): string {
  const cols = columns ?? (rows.length > 0 ? Object.keys(rows[0]) : []);
  if (cols.length === 0) return "";

  const escapeCsvCell = (val: unknown): string => {
    if (val === null || val === undefined) return "";
    const str =
      val instanceof Date
        ? val.toISOString()
        : Buffer.isBuffer(val)
          ? val.toString("hex")
          : typeof val === "object"
            ? JSON.stringify(val)
            : String(val);
    if (/[",\r\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const lines = [cols.map(escapeCsvCell).join(",")];
  for (const row of rows) {
    lines.push(cols.map((c) => escapeCsvCell(row[c])).join(","));
  }
  return lines.join("\n") + "\n";
}

export function parseCsv(content: string): { headers: string[]; rows: string[][] } {
  const records: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < content.length; i++) {
    const ch = content[i];
    const next = content[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\r" && next === "\n") {
      row.push(field);
      records.push(row);
      row = [];
      field = "";
      i++;
    } else if (ch === "\n" || ch === "\r") {
      row.push(field);
      records.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field);
    records.push(row);
  }

  const nonEmpty = records.filter((r) => !(r.length === 1 && r[0] === ""));
  if (nonEmpty.length === 0) return { headers: [], rows: [] };
  return { headers: nonEmpty[0], rows: nonEmpty.slice(1) };
}

export function serializeValueForJson(value: unknown): unknown {
  if (typeof value === "bigint") return value.toString();
  if (Buffer.isBuffer(value)) return { __type: "buffer_hex", data: value.toString("hex") };
  if (Array.isArray(value)) return value.map(serializeValueForJson);
  if (value && typeof value === "object" && !(value instanceof Date)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = serializeValueForJson(v);
    }
    return out;
  }
  return value;
}

export function formatToolResult(data: unknown): {
  content: Array<{ type: "text"; text: string }>;
} {
  const safe = serializeValueForJson(data);
  return {
    content: [
      {
        type: "text",
        text: typeof safe === "string" ? safe : JSON.stringify(safe, null, 2),
      },
    ],
  };
}

export function formatToolError(err: unknown): {
  isError: true;
  content: Array<{ type: "text"; text: string }>;
} {
  const message =
    err instanceof Error
      ? err.message
      : typeof err === "string"
        ? err
        : JSON.stringify(err);
  const code =
    err && typeof err === "object" && "code" in err
      ? ` (code: ${String((err as { code: unknown }).code)})`
      : "";
  return {
    isError: true,
    content: [{ type: "text", text: `Error: ${message}${code}` }],
  };
}
