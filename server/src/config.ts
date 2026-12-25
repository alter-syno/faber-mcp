import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export interface ServerConfig {
  port: number;
  publicUrl: string;
  bearerToken: string;
  allowedOrigins: string[];
  rateLimitPerMin: number;
  skillsDir: string;
}

export function loadConfig(): ServerConfig {
  const port = Math.max(1, Math.min(65535, Number(process.env.PORT || 3456)));
  const rawOrigins = (process.env.ALLOWED_ORIGINS || "*").trim();
  const allowedOrigins = rawOrigins === "*"
    ? ["*"]
    : rawOrigins.split(",").map((s) => s.trim()).filter(Boolean);
  const skillsDir = process.env.FABER_SKILLS_DIR
    ? path.resolve(process.env.FABER_SKILLS_DIR)
    : path.resolve(__dirname, "../../skills");

  return {
    port,
    publicUrl: (process.env.PUBLIC_URL || `http://127.0.0.1:${port}`).replace(/\/+$/, ""),
    bearerToken: (process.env.FABER_SERVER_TOKEN || "").trim(),
    allowedOrigins,
    rateLimitPerMin: Math.max(10, Number(process.env.RATE_LIMIT_PER_MIN || 120)),
    skillsDir,
  };
}
