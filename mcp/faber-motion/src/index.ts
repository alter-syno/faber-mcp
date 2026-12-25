#!/usr/bin/env node
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-motion/icons/logo.svg";
const SKIP = new Set(["node_modules", ".git", "dist", "build", ".next"]);

const VANILLA_MOTION_JS = `(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  const reveal = () => {
    const items = document.querySelectorAll('[data-motion="fade"], [data-motion="slide-up"], [data-motion="scale"]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const delay = Number(el.dataset.motionDelay || 0);
        setTimeout(() => {
          el.style.opacity = '1';
          el.style.transform = 'translate3d(0,0,0) scale(1)';
        }, delay);
        observer.unobserve(el);
      });
    }, { threshold: 0.12 });

    items.forEach((el) => {
      const type = el.dataset.motion;
      el.style.opacity = '0';
      el.style.willChange = 'transform, opacity';
      el.style.transition = 'transform 520ms cubic-bezier(0.22,1,0.36,1), opacity 420ms ease';
      if (type === 'slide-up') el.style.transform = 'translate3d(0,22px,0)';
      else if (type === 'scale') el.style.transform = 'scale(0.95)';
      observer.observe(el);
    });
  };

  const tilt = () => {
    document.querySelectorAll('[data-motion-tilt]').forEach((el) => {
      el.style.transition = 'transform 180ms ease';
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * 8;
        const y = ((e.clientY - r.top) / r.height - 0.5) * -8;
        el.style.transform = \`perspective(700px) rotateX(\${y}deg) rotateY(\${x}deg)\`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = 'perspective(700px) rotateX(0) rotateY(0)'; });
    });
  };

  const magnetic = () => {
    document.querySelectorAll('[data-motion-magnetic]').forEach((el) => {
      el.style.transition = 'transform 160ms cubic-bezier(0.22,1,0.36,1)';
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
        el.style.transform = \`translate3d(\${dx}px,\${dy}px,0)\`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = 'translate3d(0,0,0)'; });
    });
  };

  document.addEventListener('DOMContentLoaded', () => { reveal(); tilt(); magnetic(); });
})();
`;

export function inspectMotionSupport(text: string): {
  hasFramerMotion: boolean;
  hasGsap: boolean;
  hasThreeJs: boolean;
  hasCssTransition: boolean;
  hasReducedMotion: boolean;
  needsMotion: boolean;
} {
  const hasFramerMotion = /framer-motion|motion\.(?:div|section|button|span|h1)/i.test(text);
  const hasGsap = /\bgsap\b|ScrollTrigger/i.test(text);
  const hasThreeJs = /\bthree\b|@react-three\/fiber|WebGLRenderer/i.test(text);
  const hasCssTransition = /transition(?:-[a-z]+)?\s*:|@keyframes|\banimate-|\bhover:/i.test(text);
  const hasReducedMotion = /prefers-reduced-motion|useReducedMotion/i.test(text);
  return {
    hasFramerMotion,
    hasGsap,
    hasThreeJs,
    hasCssTransition,
    hasReducedMotion,
    needsMotion: !hasFramerMotion && !hasGsap && !hasThreeJs && !hasCssTransition,
  };
}

function walkUi(dir: string, out: string[] = [], depth = 0): string[] {
  if (depth > 5 || !existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walkUi(full, out, depth + 1);
    else if (/\.(html|jsx|tsx|vue|svelte|css)$/i.test(e.name)) out.push(full);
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
  name: "faber-motion",
  title: "Faber Motion",
  version: "1.0.0",
  description: "Scan UI components for missing animations/interactivity; recommend Framer Motion, GSAP, or Three.js for frameworks, or generate adaptive faber-motion.js for vanilla HTML/CSS/JS.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-motion",
  icons: loadIcons(),
});

server.tool("motion_detect_stack", "Detect whether the project uses a web framework or vanilla HTML/CSS/JS and recommend Framer Motion, GSAP, Three.js, or faber-motion.js.", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  const pkgPath = path.join(root, "package.json");
  let isFramework = false;
  let installedLibs: string[] = [];
  if (existsSync(pkgPath)) {
    const pkg = readFileSync(pkgPath, "utf8");
    isFramework = /"next"|"react"|"vue"|"svelte"|"astro"|"nuxt"/.test(pkg);
    if (pkg.includes("framer-motion")) installedLibs.push("framer-motion");
    if (pkg.includes('"gsap"')) installedLibs.push("gsap");
    if (pkg.includes('"three"')) installedLibs.push("three");
  }
  return jsonResult({
    root,
    isFramework,
    installedLibs,
    recommendation: isFramework
      ? "Framework detected — use Framer Motion (UI transitions/springs), GSAP (scroll timelines), or Three.js (3D/interactive scenes)."
      : "Vanilla HTML/CSS/JS detected — generate faber-motion.js (adaptive IntersectionObserver reveal, tilt, magnetic hover, reduced-motion safe).",
  });
});

server.tool("motion_scan", "Scan UI components for animations, transitions, interactivity, and prefers-reduced-motion support.", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const root = path.resolve(dir);
  const files = walkUi(root);
  const staticFiles: string[] = [];
  let animatedCount = 0;
  for (const f of files) {
    const info = inspectMotionSupport(readFileSync(f, "utf8"));
    const rel = path.relative(root, f).replace(/\\/g, "/");
    if (info.needsMotion) staticFiles.push(rel);
    else animatedCount++;
  }
  return jsonResult({
    scannedFiles: files.length,
    animatedCount,
    missingMotionCount: staticFiles.length,
    missingMotionFiles: staticFiles.slice(0, 60),
  });
});

server.tool("motion_generate_vanilla_js", "Generate a zero-dependency adaptive faber-motion.js file (scroll reveal, slide-up, scale, 3D tilt, magnetic buttons, reduced-motion safe) for vanilla HTML/CSS/JS sites. Ask user before setting confirm: true.", {
  dir: z.string().default("."),
  fileName: z.string().default("faber-motion.js"),
  confirm: z.boolean().default(false),
}, async ({ dir, fileName, confirm }) => {
  const target = path.join(path.resolve(dir), fileName);
  if (!confirm) {
    return jsonResult({
      confirmationRequired: true,
      target,
      features: ["data-motion=\"fade|slide-up|scale\"", "data-motion-delay=\"ms\"", "data-motion-tilt", "data-motion-magnetic", "prefers-reduced-motion guard"],
      message: "Ask the user to confirm before retrying motion_generate_vanilla_js with confirm: true.",
    });
  }
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, VANILLA_MOTION_JS, "utf8");
  return jsonResult({ written: true, file: target, bytes: Buffer.byteLength(VANILLA_MOTION_JS, "utf8") });
});

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
