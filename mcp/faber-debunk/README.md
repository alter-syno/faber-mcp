# Faber Debunk (`faber-debunk`)

> **Critical Thinking Suite · 11 Skills** (1 router + 10 specialists)
> Fact-checking & media literacy: viral claim audits, misleading stats, clickbait headlines, image context checks, study reading, bias mapping, ad decoding, quote tracing, deceptive charts, and calm family rumor replies.

## Included Skills

| Skill | Title | Purpose |
| :--- | :--- | :--- |
| [`faber-debunk`](./skills/faber-debunk/SKILL.md) | Faber Debunk Router | Entry point that routes to the matching specialist skill |
| [`faber-claim-check`](./skills/faber-claim-check/SKILL.md) | Viral Social-Media Claim Auditor (SIFT Method) | Verifies viral posts step-by-step by tracing the original source, checking primary evidence online, and returning a clear verdict. |
| [`faber-stat-bs`](./skills/faber-stat-bs/SKILL.md) | Misleading Percentage & Fake-Correlation Detector | Exposes relative-vs-absolute risk tricks, cherry-picked baselines, survivorship bias, and correlation-as-causation claims. |
| [`faber-headline-audit`](./skills/faber-headline-audit/SKILL.md) | Clickbait Headline vs Actual Article/Study Auditor | Compares sensational headlines against the actual body text, caveats, and sample limitations. |
| [`faber-image-verify`](./skills/faber-image-verify/SKILL.md) | Suspicious Photo & Video Context Checker | Guides systematic checks for recycled old footage, cropped context, AI generation clues, and reverse-image verification. |
| [`faber-study-read`](./skills/faber-study-read/SKILL.md) | Plain-English Scientific Paper & Study Evaluator | Breaks down academic studies into design strength, sample size, control group, effect size, funding conflicts, and real-world relevance. |
| [`faber-bias-map`](./skills/faber-bias-map/SKILL.md) | News Framing, Omitted-Context & Loaded-Language Mapper | Strips emotional framing out of news/opinion pieces to show verifiable facts vs editorial spin side-by-side. |
| [`faber-ad-decode`](./skills/faber-ad-decode/SKILL.md) | Supplement, Skincare & Gadget Marketing Claim Decoder | Strips vague marketing buzzwords ('clinically proven', 'detox', 'military-grade') down to actual active ingredients and specs. |
| [`faber-quote-trace`](./skills/faber-quote-trace/SKILL.md) | Viral Quote Attribution & Origin Tracer | Checks whether famous quotes attributed to Einstein, Churchill, Twain, or Rizal are authentic, paraphrased, or completely fabricated. |
| [`faber-chart-lie`](./skills/faber-chart-lie/SKILL.md) | Viral Chart & Infographic Manipulation Detector | Audits social-media graphs for truncated Y-axes, cherry-picked start dates, dual-axis tricks, and unadjusted inflation/population counts. |
| [`faber-rumor-check`](./skills/faber-rumor-check/SKILL.md) | Polite Family Group-Chat Hoax & Chain-Message Reply | Fact-checks forwarded family-chat warnings/hoaxes and writes a warm, respectful 3-line reply that corrects the rumor without embarrassing relatives. |

## Quality & Safety Standards
- **200+ lines** of structured `SKILL.md` + `references/rules.md` per specialist skill.
- **Interactive Ask-First Q&A Gate** with clickable choices and optional free-text input (`____`).
- **Strict Online Fact-Checking** — verifies live specs, fees, and policies first; tags unverified items `[VERIFY]`.
- **Zero AI Slop** — compact tables, real formulas/scripts, honest trade-offs, and confirm-first safety.

## Usage
- **Web MCP Hub:** `https://fabermcp.vercel.app/mcp` (or scoped `https://fabermcp.vercel.app/mcp/faber-debunk`)
- **Local Installer:** Select `faber-debunk` in `install.ps1` (Windows) or `install.sh` (macOS/Linux).
