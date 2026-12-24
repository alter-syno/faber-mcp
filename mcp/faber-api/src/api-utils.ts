export function maskHeaders(headers: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(headers)) {
    if (/authorization|cookie|token|api[-_]?key|secret/i.test(k)) {
      out[k] = "***(masked)";
    } else {
      out[k] = v;
    }
  }
  return out;
}

export function diffJsonShapes(a: unknown, b: unknown, prefix = "$"): string[] {
  const diffs: string[] = [];
  const typeA = Array.isArray(a) ? "array" : a === null ? "null" : typeof a;
  const typeB = Array.isArray(b) ? "array" : b === null ? "null" : typeof b;
  if (typeA !== typeB) {
    diffs.push(`${prefix}: type changed ${typeA} -> ${typeB}`);
    return diffs;
  }
  if (typeA === "object" && a && b) {
    const objA = a as Record<string, unknown>;
    const objB = b as Record<string, unknown>;
    const keys = new Set([...Object.keys(objA), ...Object.keys(objB)]);
    for (const k of keys) {
      if (!(k in objA)) diffs.push(`${prefix}.${k}: added (${typeof objB[k]})`);
      else if (!(k in objB)) diffs.push(`${prefix}.${k}: removed`);
      else diffs.push(...diffJsonShapes(objA[k], objB[k], `${prefix}.${k}`));
    }
  } else if (typeA === "array" && Array.isArray(a) && Array.isArray(b)) {
    if (a.length > 0 && b.length > 0) {
      diffs.push(...diffJsonShapes(a[0], b[0], `${prefix}[0]`));
    }
  }
  return diffs;
}
