---
name: faber-ai-eng
description: Entry point and router for Faber AI Eng (10 specialist skills) — Production LLM & agent engineering: RAG architectures, automated evals, RAG vs fine-tuning decisions, tool schemas, context-window optimization, guardrails, agent loops, embeddings, cost routing, and structured outputs.
---

# Faber AI Eng Router (`faber-ai-eng`)

> **Category:** Programming & Engineering · **Total Skills:** 11 (1 router + 10 specialists)
> **Standards:** Eval-driven development, hybrid retrieval (BM25 + vector + rerank), strict JSON/Zod schema validation, verify live model pricing/limits (`[VERIFY]`).
> Read `references/rules.md` first, route cleanly to the matching specialist skill, and **always verify live prices, policies, or version-sensitive facts online before answering.**

## 1. Purpose & Audience
Production LLM & agent engineering: RAG architectures, automated evals, RAG vs fine-tuning decisions, tool schemas, context-window optimization, guardrails, agent loops, embeddings, cost routing, and structured outputs.

- **Built for:** AI engineers building production RAG pipelines, eval suites, tool-calling agents, structured outputs, and cost-controlled LLM apps.
- **Zero-slop standard:** Direct, practical, verified, non-generic outputs — never fluffy AI filler.
- **Strict fact-check mandate:** Verify live facts online first; tag anything uncertain `[VERIFY]`.

## 2. Specialist Skill Routing Table

| Skill | Title | When to Route Here |
| :--- | :--- | :--- |
| `faber-rag-arch` | Production RAG Pipeline: Chunking, Hybrid Search & Citations | Designs accurate Retrieval-Augmented Generation systems using structure-aware chunking, hybrid BM25+vector search, reranking, and grounded citations. |
| `faber-llm-eval` | Automated LLM Eval Suite & Regression Harness | Builds a real 30–100 case golden dataset with deterministic checks, LLM-as-judge rubrics, and CI regression gates. |
| `faber-fine-tune` | RAG vs Fine-Tuning vs Prompting Decision & Dataset Prep | Prevents wasted fine-tuning spend by matching the problem honestly to prompting, RAG, or LoRA/SFT fine-tuning with clean dataset hygiene. |
| `faber-tool-schema` | High-Accuracy MCP & Function-Calling Tool Schema Design | Designs crisp, unambiguous tool names, descriptions, Zod/JSON schemas, and error hints so LLMs call the right tool on the first try. |
| `faber-context-opt` | Context-Window Budgeting, Prompt Caching & Compaction | Cuts LLM latency and token bills 50–80% using prefix caching, tool-output trimming, and clean conversation compaction. |
| `faber-guardrails` | Input/Output Guardrails & Prompt-Injection Defense | Defends LLM apps against prompt injection, PII leaks, off-topic abuse, and unsafe tool execution with layered controls. |
| `faber-agent-loop` | Reliable Multi-Step Agent Loop, State & Recovery Design | Architects bounded agent loops with explicit step limits, loop-detection, checkpointing, and graceful human handoffs. |
| `faber-embed-pick` | Embedding Model, Vector Index & Dimension Selector | Matches text/code/multilingual embedding models and vector indexes (HNSW vs IVFFlat vs exact) to corpus size and recall targets. |
| `faber-cost-router` | LLM Model Routing, Fallbacks & Spend-Cap Architecture | Routes simple tasks to fast/cheap models, complex reasoning to frontier models, and enforces hard per-user/daily spend caps. |
| `faber-structured-out` | Bulletproof Structured JSON & Zod Extraction Pipelines | Guarantees valid, typed JSON outputs from LLMs using native Structured Outputs, strict schemas, and targeted repair retries. |

## 3. Interactive Ask-First Q&A Gate (When Intent Is Unclear)
If the user invokes `/faber-ai-eng` without specifying which specialist task they need, **STOP and ask FIRST** using interactive choice buttons (on Gemini, Claude, ChatGPT, IDEs) **plus an optional free-text input field**:

```text
Which Faber AI Eng task do you need?
1. `faber-rag-arch` — Production RAG Pipeline: Chunking, Hybrid Search & Citations
2. `faber-llm-eval` — Automated LLM Eval Suite & Regression Harness
3. `faber-fine-tune` — RAG vs Fine-Tuning vs Prompting Decision & Dataset Prep
4. `faber-tool-schema` — High-Accuracy MCP & Function-Calling Tool Schema Design
5. `faber-context-opt` — Context-Window Budgeting, Prompt Caching & Compaction
6. `faber-guardrails` — Input/Output Guardrails & Prompt-Injection Defense
7. `faber-agent-loop` — Reliable Multi-Step Agent Loop, State & Recovery Design
8. `faber-embed-pick` — Embedding Model, Vector Index & Dimension Selector
9. `faber-cost-router` — LLM Model Routing, Fallbacks & Spend-Cap Architecture
10. `faber-structured-out` — Bulletproof Structured JSON & Zod Extraction Pipelines
Optional details or custom goal (leave blank if none): ____
```

If the user's request clearly matches one specialist skill above, route directly without extra friction and trigger that skill's own Ask-First Q&A Gate only if required inputs are missing.

## 4. Multi-Skill Chaining Rules
- When a request spans 2+ skills, run them in clear sequential order: **Clarify → Fact-Check → Plan/Preview → Execute → Verify**.
- Keep intermediate outputs compact in Markdown tables to protect context budget.
- Never execute destructive, financial, or irreversible steps without explicit user confirmation.

## 5. Cross-Suite Handoffs
- Switch to `faber-literal` whenever the user asks for blunt fact-checking or *"tell me literally"*.
- Switch to `faber-legal-plain` or `faber-health-info` when requests cross into plain-language legal documents or general health literacy.
- Switch to `faber-work` for formal office/government documents, memos, resumes, or invoices.

## 6. Verification Checklist Before Replying
- [ ] Routed to the exact matching specialist skill (or asked via interactive Q&A with optional input).
- [ ] Fact-checked live specs, prices, fees, or standards online (or marked `[VERIFY]`).
- [ ] Confirmed zero raw secrets, passwords, OTPs, or unmasked PII leaked.
- [ ] Output is compact, human, actionable, and free of generic AI filler.

## 7. Quick Prompt Examples
- `/faber-ai-eng` — *"Help me choose the right Faber AI Eng skill. Ask me quick interactive questions first."*
- `/faber-rag-arch` — *"Run production rag pipeline: chunking, hybrid search & citations with real verified baselines."*
- `/faber-structured-out` — *"Walk me through bulletproof structured json & zod extraction pipelines step by step."*
