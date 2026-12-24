export interface EnvEntry {
  key: string;
  value: string;
  line: number;
}

export function parseEnvContent(content: string): EnvEntry[] {
  const entries: EnvEntry[] = [];
  const lines = content.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const match = trimmed.match(/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_.-]*)\s*=\s*(.*)$/);
    if (!match) continue;
    let val = match[2].trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    entries.push({ key: match[1], value: val, line: i + 1 });
  }
  return entries;
}

export function inferShape(value: string): string {
  if (!value) return "empty";
  if (/^(true|false)$/i.test(value)) return "boolean";
  if (/^-?\d+(\.\d+)?$/.test(value)) return "number";
  if (/^https?:\/\//i.test(value)) return "url";
  if (/^[a-z]+:\/\/.+/.test(value)) return "connection-uri";
  if (value.length >= 20) return "secret/token";
  return "string";
}

export function maskValue(value: string): string {
  if (!value) return "(empty)";
  return `***(${value.length} chars, ${inferShape(value)})`;
}
