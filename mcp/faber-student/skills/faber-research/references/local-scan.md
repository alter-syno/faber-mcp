# Local project scan (capstone, thesis, research)

Use when you can read the user's project folder. Goal: every claim about the project traces to something you read.

## Tools
Use the MCP tools `scan_project`, `read_file_chunk`, and `scan_status` if present, following their own input schemas. Otherwise use your normal file tools. Stay inside the project root.

## Step 1: Manifest
List files and save `faber-docs/scan/manifest.md`:

| Path | Lines | Status | Lines read | Note |
|---|---|---|---|---|
| src/auth/login.php | 214 | read | 1-214 | checks password hash, starts session |
| .env | - | skipped | - | secrets |

Status is `pending`, `read`, or `skipped`.

## Step 2: Skip, and record why
- Secrets: `.env*`, keys, credentials, certificates.
- Dependencies and build output: `node_modules`, `vendor`, `venv`, `dist`, `build`.
- Binaries, media, lock files, minified or generated files.
- Raw data containing personal information: ask for an anonymized copy.

## Step 3: Read
- Read all remaining source, config, schema, draft, and documentation files from line 1 to end of file. Chunk large files consecutively with no gaps.
- Order: entry points and config, database schema, features, tests, docs.
- After each file, write a one-line note in the manifest and set its status.
- Resuming in a new session: read the manifest first; reread only `pending` or changed files.

The scan is complete only when every file is `read` or `skipped` (confirm with `scan_status` if present). If you stop early, report what remains. Never describe unread code.

## Step 4: Fill gaps with the user
Code cannot show why the project exists, who was interviewed, or how it was tested. Ask.

If the user does not know, work through these phases and propose answers with `path:line` evidence for them to confirm:
1. Structure and technology
2. Database and data flow
3. Features and user roles
4. Logic of each module
5. Security, error handling, testing
6. Gaps between the code and the stated objectives

A feature exists only if the code shows it. A planned feature is labeled planned.

## Step 5: Outputs
In `faber-docs/`, one Markdown file each for: preliminaries, every chapter, references, appendices, diagrams (Mermaid), and `missing-information.md`. Then `Prompt.md`, built from the handoff template.

Do not overwrite a file the user edited without asking.
