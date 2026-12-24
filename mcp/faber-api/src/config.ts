export interface ApiConfig {
  baseUrl: string;
  timeoutMs: number;
  allowExternal: boolean;
  maxBodyChars: number;
}

export function loadConfig(): ApiConfig {
  return {
    baseUrl: process.env.FABER_API_BASE_URL || "http://127.0.0.1:3000",
    timeoutMs: Math.max(500, Number(process.env.FABER_API_TIMEOUT_MS || 10000)),
    allowExternal: process.env.FABER_API_ALLOW_EXTERNAL === "true",
    maxBodyChars: Math.max(1000, Number(process.env.FABER_API_MAX_BODY_CHARS || 20000)),
  };
}

export function isLocalHost(hostname: string): boolean {
  return new Set(["127.0.0.1", "localhost", "::1", "0.0.0.0"]).has(hostname);
}

export function resolveUrl(config: ApiConfig, urlOrPath: string, allowExternalConfirm = false): string {
  const full = /^https?:\/\//i.test(urlOrPath)
    ? new URL(urlOrPath)
    : new URL(urlOrPath, config.baseUrl);
  if (!config.allowExternal && !allowExternalConfirm && !isLocalHost(full.hostname)) {
    throw new Error(`CONFIRMATION_REQUIRED: External host (${full.hostname}). Ask the user to confirm first, then retry with confirmExternal: true.`);
  }
  return full.toString();
}
