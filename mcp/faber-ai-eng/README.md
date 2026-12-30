# Faber AI Eng (`faber-ai-eng`)

> **Programming & Engineering Suite · 11 Skills** (1 router + 10 specialists)
> Production LLM & agent engineering: RAG architectures, automated evals, RAG vs fine-tuning decisions, tool schemas, context-window optimization, guardrails, agent loops, embeddings, cost routing, and structured outputs.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-ai-eng`](./skills/faber-ai-eng/SKILL.md) | Faber AI Eng Router | Entry point that routes to the matching specialist skill |
| [`faber-rag-arch`](./skills/faber-rag-arch/SKILL.md) | Production RAG Pipeline: Chunking, Hybrid Search & Citations | Designs accurate Retrieval-Augmented Generation systems using structure-aware chunking, hybrid BM25+vector search, reranking, and grounded citations. |
| [`faber-llm-eval`](./skills/faber-llm-eval/SKILL.md) | Automated LLM Eval Suite & Regression Harness | Builds a real 30–100 case golden dataset with deterministic checks, LLM-as-judge rubrics, and CI regression gates. |
| [`faber-fine-tune`](./skills/faber-fine-tune/SKILL.md) | RAG vs Fine-Tuning vs Prompting Decision & Dataset Prep | Prevents wasted fine-tuning spend by matching the problem honestly to prompting, RAG, or LoRA/SFT fine-tuning with clean dataset hygiene. |
| [`faber-tool-schema`](./skills/faber-tool-schema/SKILL.md) | High-Accuracy MCP & Function-Calling Tool Schema Design | Designs crisp, unambiguous tool names, descriptions, Zod/JSON schemas, and error hints so LLMs call the right tool on the first try. |
| [`faber-context-opt`](./skills/faber-context-opt/SKILL.md) | Context-Window Budgeting, Prompt Caching & Compaction | Cuts LLM latency and token bills 50–80% using prefix caching, tool-output trimming, and clean conversation compaction. |
| [`faber-guardrails`](./skills/faber-guardrails/SKILL.md) | Input/Output Guardrails & Prompt-Injection Defense | Defends LLM apps against prompt injection, PII leaks, off-topic abuse, and unsafe tool execution with layered controls. |
| [`faber-agent-loop`](./skills/faber-agent-loop/SKILL.md) | Reliable Multi-Step Agent Loop, State & Recovery Design | Architects bounded agent loops with explicit step limits, loop-detection, checkpointing, and graceful human handoffs. |
| [`faber-embed-pick`](./skills/faber-embed-pick/SKILL.md) | Embedding Model, Vector Index & Dimension Selector | Matches text/code/multilingual embedding models and vector indexes (HNSW vs IVFFlat vs exact) to corpus size and recall targets. |
| [`faber-cost-router`](./skills/faber-cost-router/SKILL.md) | LLM Model Routing, Fallbacks & Spend-Cap Architecture | Routes simple tasks to fast/cheap models, complex reasoning to frontier models, and enforces hard per-user/daily spend caps. |
| [`faber-structured-out`](./skills/faber-structured-out/SKILL.md) | Bulletproof Structured JSON & Zod Extraction Pipelines | Guarantees valid, typed JSON outputs from LLMs using native Structured Outputs, strict schemas, and targeted repair retries. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-ai-eng`)
- **Local Installer:** Select `faber-ai-eng` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
