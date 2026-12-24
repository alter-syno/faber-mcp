#!/usr/bin/env node
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const LOGO_URL = "https://raw.githubusercontent.com/alter-syno/faber-mcp/main/mcp/faber-phase/icons/logo.svg";
const STATE_FILE = ".faber-phase.json";

export interface PhaseItem {
  phase: number;
  title: string;
  tasks: string[];
  estimatedTokens: number;
  status: "pending" | "in_progress" | "done";
}

export interface PhaseState {
  goal: string;
  budgetTokens: number;
  usedTokens: number;
  currentPhase: number;
  phases: PhaseItem[];
  updatedAt: string;
}

export function buildTokenAwarePhases(
  tasks: Array<{ title: string; estimatedTokens?: number }>,
  budgetTokens: number,
  reservedPercent = 25,
): PhaseItem[] {
  const usable = Math.max(500, Math.floor(budgetTokens * ((100 - reservedPercent) / 100)));
  const phases: PhaseItem[] = [];
  let bucket: string[] = [];
  let bucketTokens = 0;

  const flush = () => {
    if (bucket.length === 0) return;
    phases.push({
      phase: phases.length + 1,
      title: `Phase ${phases.length + 1}`,
      tasks: bucket,
      estimatedTokens: bucketTokens,
      status: phases.length === 0 ? "in_progress" : "pending",
    });
    bucket = [];
    bucketTokens = 0;
  };

  for (const t of tasks) {
    const cost = Math.max(200, t.estimatedTokens ?? 1500);
    if (bucket.length > 0 && bucketTokens + cost > usable) {
      flush();
    }
    bucket.push(t.title);
    bucketTokens += cost;
  }
  flush();
  return phases;
}

export function evaluateBudget(remainingTokens: number, neededTokens: number): {
  fits: boolean;
  ratio: number;
  recommendedAction: "proceed" | "split_phase" | "stop_and_compact";
} {
  if (remainingTokens <= 0) return { fits: false, ratio: 1, recommendedAction: "stop_and_compact" };
  const ratio = Number((neededTokens / remainingTokens).toFixed(2));
  if (ratio <= 0.65) return { fits: true, ratio, recommendedAction: "proceed" };
  if (ratio <= 1.5) return { fits: false, ratio, recommendedAction: "split_phase" };
  return { fits: false, ratio, recommendedAction: "stop_and_compact" };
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
  name: "faber-phase",
  title: "Faber Phase",
  version: "1.0.0",
  description: "Token-aware phased implementation planner: checks remaining budget, splits work to fit, persists state, and pauses for user confirmation between every phase.",
  websiteUrl: "https://github.com/alter-syno/faber-mcp/tree/main/mcp/faber-phase",
  icons: loadIcons(),
});

server.tool("phase_plan", "Split an implementation into token-safe phases saved to .faber-phase.json. Always pause after each phase and ask the user before continuing.", {
  goal: z.string(),
  tasks: z.array(z.object({ title: z.string(), estimatedTokens: z.number().int().min(100).optional() })).min(1),
  budgetTokens: z.number().int().min(1000).default(12000),
  reservedPercent: z.number().int().min(10).max(60).default(25),
  dir: z.string().default("."),
}, async ({ goal, tasks, budgetTokens, reservedPercent, dir }) => {
  const phases = buildTokenAwarePhases(tasks, budgetTokens, reservedPercent);
  const state: PhaseState = {
    goal,
    budgetTokens,
    usedTokens: 0,
    currentPhase: 1,
    phases,
    updatedAt: new Date().toISOString(),
  };
  const file = path.join(path.resolve(dir), STATE_FILE);
  writeFileSync(file, JSON.stringify(state, null, 2) + "\n", "utf8");
  return jsonResult({
    savedTo: file,
    totalPhases: phases.length,
    usableTokensPerPhase: Math.floor(budgetTokens * ((100 - reservedPercent) / 100)),
    rule: "Execute ONLY Phase 1 now, then STOP and ask the user if they want to continue to Phase 2.",
    phases,
  });
});

server.tool("phase_check_budget", "Check whether the next phase or task fits in the remaining token/usage budget.", {
  remainingTokens: z.number().int().min(0),
  neededTokens: z.number().int().min(1),
}, async ({ remainingTokens, neededTokens }) => {
  const evalRes = evaluateBudget(remainingTokens, neededTokens);
  return jsonResult({
    remainingTokens,
    neededTokens,
    ...evalRes,
    guidance: evalRes.recommendedAction === "proceed"
      ? "Safe to execute this phase now."
      : evalRes.recommendedAction === "split_phase"
        ? "Usage is tight — divide this phase into smaller sub-phases before continuing."
        : "Usage/tokens are too low — STOP immediately, save progress, and ask the user to compact or start a new session.",
  });
});

server.tool("phase_get_state", "Read the active phased implementation plan from .faber-phase.json.", {
  dir: z.string().default("."),
}, async ({ dir }) => {
  const file = path.join(path.resolve(dir), STATE_FILE);
  if (!existsSync(file)) return jsonResult({ exists: false, message: "No active .faber-phase.json found." });
  return jsonResult(JSON.parse(readFileSync(file, "utf8")));
});

server.tool("phase_advance", "Mark the current phase done and advance to the next phase ONLY after the user explicitly confirms continuing.", {
  dir: z.string().default("."),
  usedTokensDelta: z.number().int().min(0).default(0),
  userConfirmed: z.boolean().default(false).describe("Must be true after the user confirms continuing to the next phase"),
}, async ({ dir, usedTokensDelta, userConfirmed }) => {
  if (!userConfirmed) {
    return jsonResult({
      confirmationRequired: true,
      message: "STOP — report what the current phase completed and ask the user if they want to continue to the next phase before calling phase_advance with userConfirmed: true.",
    });
  }
  const file = path.join(path.resolve(dir), STATE_FILE);
  if (!existsSync(file)) return jsonResult({ error: "No active .faber-phase.json found." });
  const state = JSON.parse(readFileSync(file, "utf8")) as PhaseState;
  const cur = state.phases.find((p) => p.phase === state.currentPhase);
  if (cur) cur.status = "done";
  state.usedTokens += usedTokensDelta;
  const next = state.phases.find((p) => p.status === "pending");
  if (next) {
    next.status = "in_progress";
    state.currentPhase = next.phase;
  }
  state.updatedAt = new Date().toISOString();
  writeFileSync(file, JSON.stringify(state, null, 2) + "\n", "utf8");
  return jsonResult({
    completedPhase: cur?.phase ?? null,
    nextPhase: next ?? null,
    allDone: !next,
    usedTokens: state.usedTokens,
    remainingBudget: Math.max(0, state.budgetTokens - state.usedTokens),
  });
});

if (process.argv[1]?.endsWith("index.js")) {
  await server.connect(new StdioServerTransport());
}
