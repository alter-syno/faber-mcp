const FIRST_NAMES = ["Alex", "Sam", "Jordan", "Taylor", "Morgan", "Casey", "Riley", "Avery", "Quinn", "Maya"];
const LAST_NAMES = ["Santos", "Reyes", "Cruz", "Garcia", "Mendoza", "Torres", "Ramos", "Navarro", "Flores", "Lim"];
const STATUSES = ["active", "pending", "inactive", "archived"];

export type FieldKind = "id" | "uuid" | "name" | "firstName" | "lastName" | "email" | "phone" | "price" | "int" | "boolean" | "status" | "date" | "url";

export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

export function generateRows(
  fields: Record<string, FieldKind>,
  count: number,
  seed = 42,
): Record<string, unknown>[] {
  const rng = makeRng(seed);
  const pick = <T,>(arr: T[]) => arr[Math.floor(rng() * arr.length)];
  const rows: Record<string, unknown>[] = [];
  for (let i = 1; i <= count; i++) {
    const first = pick(FIRST_NAMES);
    const last = pick(LAST_NAMES);
    const row: Record<string, unknown> = {};
    for (const [col, kind] of Object.entries(fields)) {
      switch (kind) {
        case "id": row[col] = i; break;
        case "uuid": row[col] = `${seed.toString(16).padStart(8, "0")}-${String(i).padStart(4, "0")}-4000-8000-${Math.floor(rng() * 1e12).toString(16).padStart(12, "0")}`; break;
        case "firstName": row[col] = first; break;
        case "lastName": row[col] = last; break;
        case "name": row[col] = `${first} ${last}`; break;
        case "email": row[col] = `${first.toLowerCase()}.${last.toLowerCase()}.${i}@example.test`; break;
        case "phone": row[col] = `+1-555-${String(100 + Math.floor(rng() * 900))}-${String(1000 + Math.floor(rng() * 9000))}`; break;
        case "price": row[col] = Number((5 + rng() * 495).toFixed(2)); break;
        case "int": row[col] = Math.floor(rng() * 1000); break;
        case "boolean": row[col] = rng() >= 0.5; break;
        case "status": row[col] = pick(STATUSES); break;
        case "date": row[col] = new Date(Date.UTC(2025, Math.floor(rng() * 12), 1 + Math.floor(rng() * 28))).toISOString(); break;
        case "url": row[col] = `https://example.test/${col}/${i}`; break;
      }
    }
    rows.push(row);
  }
  return rows;
}

export function rowsToCsv(rows: Record<string, unknown>[]): string {
  if (rows.length === 0) return "";
  const headers = Object.keys(rows[0]);
  const esc = (v: unknown) => {
    const s = String(v ?? "");
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return [headers.join(","), ...rows.map((r) => headers.map((h) => esc(r[h])).join(","))].join("\n") + "\n";
}

export function rowsToSql(table: string, rows: Record<string, unknown>[]): string {
  if (rows.length === 0) return "";
  const safeTable = table.replace(/[^a-zA-Z0-9_]/g, "");
  const cols = Object.keys(rows[0]);
  const colList = cols.map((c) => `\`${c.replace(/[^a-zA-Z0-9_]/g, "")}\``).join(", ");
  const valSql = (v: unknown) => {
    if (v === null || v === undefined) return "NULL";
    if (typeof v === "number") return String(v);
    if (typeof v === "boolean") return v ? "1" : "0";
    return `'${String(v).replace(/'/g, "''")}'`;
  };
  return rows.map((r) => `INSERT INTO \`${safeTable}\` (${colList}) VALUES (${cols.map((c) => valSql(r[c])).join(", ")});`).join("\n") + "\n";
}

export function anonymizeValue(value: unknown, idx: number): unknown {
  if (Array.isArray(value)) return value.map((item, i) => anonymizeValue(item, i));
  if (value && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (/email/i.test(k)) out[k] = `anon_${idx + 1}@example.test`;
      else if (/phone|mobile/i.test(k)) out[k] = `+1-555-000-${String(idx + 1).padStart(4, "0")}`;
      else if (/password|secret|token|api[-_]?key/i.test(k)) out[k] = "REDACTED";
      else if (/^(ip|ip_address)$/i.test(k)) out[k] = "127.0.0.1";
      else out[k] = anonymizeValue(v, idx);
    }
    return out;
  }
  return value;
}
