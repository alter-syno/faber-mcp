#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-cloudinary/icons/logo.svg";
const SKIP = new Set(["node_modules", ".git", "dist", "build", ".next"]);
const IMAGE_EXT = /\.(png|jpe?g|webp|gif|avif|bmp|tiff?|ico|heic|heif|svg)$/i;
const OTHER_ASSET_EXT = /\.(mp4|mov|webm|mp3|wav|pdf|docx?|xlsx?|zip|tar|gz)$/i;

export function classifyAssets(files: string[]): { images: string[]; otherAssets: string[] } {
  const images: string[] = [];
  const otherAssets: string[] = [];
  for (const f of files) {
    if (IMAGE_EXT.test(f)) images.push(f);
    else if (OTHER_ASSET_EXT.test(f)) otherAssets.push(f);
  }
  return { images, otherAssets };
}

function walk(dir: string, root: string, out: string[] = [], depth = 0): string[] {
  if (depth > 5 || !existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, root, out, depth + 1);
    else out.push(path.relative(root, full).replace(/\\/g, "/"));
  }
  return out;
}

function jsonResult(data: unknown) {
  return { content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }] };
}

function loadIcons() {
  try {
    const svg = readFileSync(new URL("../icons/logo.svg", import.meta.url));
    return [
      { src: `data:image/svg+xml;base64,${svg.toString("base64")}`, mimeType: "image/svg+xml", sizes: ["any"] },
      { src: LOGO_URL, mimeType: "image/svg+xml", sizes: ["any"] },
    ];
  } catch { return [{ src: LOGO_URL, mimeType: "image/svg+xml", sizes: ["any"] }]; }
}

const server = new McpServer({
  name: "faber-cloudinary",
  title: "Faber Cloudinary",
  version: "1.0.0",
  description: "Enforce Cloudinary storage for all images, inspect masked env config, scan local media assets, and ask user first for non-image files.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-cloudinary",
  icons: loadIcons(),
});

server.tool("cloudinary_check_config", "Check .env files for Cloudinary keys (never exposes raw secret values).", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  const envFiles = [".env", ".env.local", ".env.example"].filter((f) => existsSync(path.join(root, f)));
  const foundKeys = new Set<string>();
  for (const f of envFiles) {
    const text = readFileSync(path.join(root, f), "utf8");
    for (const m of text.matchAll(/^([A-Z0-9_]*CLOUDINARY[A-Z0-9_]*)\s*=/gm)) foundKeys.add(m[1]);
  }
  const hasCloudUrl = foundKeys.has("CLOUDINARY_URL");
  const hasTriple = foundKeys.has("CLOUDINARY_CLOUD_NAME") && foundKeys.has("CLOUDINARY_API_KEY") && foundKeys.has("CLOUDINARY_API_SECRET");
  return jsonResult({ envFilesScanned: envFiles, foundKeys: [...foundKeys], configured: hasCloudUrl || hasTriple });
});

server.tool("cloudinary_scan_local_images", "Scan a project for local image files (MUST use Cloudinary) and other assets (ASK user first before uploading).", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  const { images, otherAssets } = classifyAssets(walk(root, root));
  const withSizes = (list: string[]) => list.map((f) => ({ file: f, bytes: statSync(path.join(root, f)).size }));
  return jsonResult({
    policy: "All image types MUST be stored in Cloudinary. For non-image assets (PDF, video, audio, zip, docs), ASK the user first before deciding storage.",
    imageCount: images.length,
    images: withSizes(images).slice(0, 100),
    otherAssetCount: otherAssets.length,
    otherAssets: withSizes(otherAssets).slice(0, 100),
  });
});

server.tool("cloudinary_upload_policy", "Return the standard Cloudinary storage policy, folder conventions, and delivery transformation defaults.", {}, async () => jsonResult({
  imagesRule: "FORCE all image uploads (PNG, JPG, WebP, GIF, AVIF, SVG, HEIC, etc.) to Cloudinary — never store user-uploaded images on local disk or in DB blobs.",
  otherAssetsRule: "ASK the user first before uploading non-image assets (video, audio, PDF, Office docs, archives) to Cloudinary vs R2/S3/Supabase Storage.",
  deliveryDefaults: "Use `f_auto,q_auto` transformations for optimized responsive image delivery.",
  security: "Never expose CLOUDINARY_API_SECRET to the frontend; use signed server-side uploads or restricted unsigned presets.",
}));

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
