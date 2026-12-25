# Faber Student

A plain-English toolkit that helps students in the Philippines (and elsewhere) with **capstone projects, theses, Senior High School research, essays, and coursework**.

It includes:
- **6 standalone skills** (each works completely alone)
- **1 MCP server** with **Local (`stdio`)** mode and **Remote (`http`)** mode

---

## Skills Included

| Skill | Local (reads project files) | Web (chat only) | Best For |
| :--- | :---: | :---: | :--- |
| `faber-student` | Yes | Yes | Router that helps you pick the right skill |
| `faber-capstone` | Yes | Yes | Capstone projects, full code scan, `faber-docs/`, `Prompt.md`, mock defense |
| `faber-thesis` | Yes | Yes | College or graduate thesis in any field (PH default) |
| `faber-research` | Yes | Yes | Senior High School PR1, PR2, and Strengthened SHS (SY 2026–2027+) |
| `faber-essay` | No | Yes | English, Filipino, or Taglish essays and reaction papers |
| `faber-activity` | No | Yes | Assignments, activities, quiz review, and performance tasks |

---

## 1. Install in Antigravity (Local)

1. Build the skills and server:
   ```bash
   cd mcp/faber-student
   npm install
   npm run build
   npm run zip:skills
   ```
2. Copy the folders inside `skills/` into your project's `.agents/skills/` folder.
3. Copy `configs/antigravity.local.mcp_config.json` into `.agents/mcp_config.json` and update the path to `dist/index.js` and your project folder (`FABER_STUDENT_ROOT`).
4. Start a chat in Antigravity and say:
   > "Use `faber-student` to help me get started."

*(Note: If your version of Antigravity skips workspace-local MCP config, paste the same `mcpServers` block into `~/.gemini/config/mcp_config.json`.)*

---

## 2. Use in Web AI Apps (Claude Web, ChatGPT Web, Gemini Web)

### Option A — Upload a Skill Zip
Run `npm run zip:skills` and upload any file from `dist/zips/` (e.g., `faber-capstone.zip`) in your AI app's **Skills** tab. Or paste the contents of `skills/<name>/SKILL.md` into a chat or custom instructions.

### Option B — Connect the Remote MCP Server
Host `mcp/faber-student` using the included `Dockerfile` or `render.yaml`:
1. Push the repo to GitHub.
2. On **Render**, choose **New -> Blueprint** and select `mcp/faber-student/render.yaml` (free tier).
3. Your remote endpoint will be:
   ```text
   https://<your-service>.onrender.com/mcp
   ```
4. Paste that URL into Claude Web (**Connectors**), ChatGPT Web (**Add custom MCP server**), Gemini Web (**Connectors**), or Antigravity using `serverUrl` (see `configs/antigravity.remote.mcp_config.json`).

> **Privacy note:** Remote mode **cannot** read files on your computer. It only works on text you paste or upload.

---

## 3. MCP Tools

| Tool | Local | Remote | What It Does |
| :--- | :---: | :---: | :--- |
| `scan_project` | Yes | No | Lists every file, counts lines, skips secrets/binaries/deps, saves `faber-docs/scan/manifest.md` |
| `read_file_chunk` | Yes | No | Reads a file in line chunks (read-only) and marks `read` only at the end |
| `scan_status` | Yes | No | Shows `read`, `partial`, `unread`, and `skipped` counts |
| `create_docs_structure` | Yes | No | Creates `faber-docs/` chapter and diagram Markdown files |
| `generate_prompt_md` | Yes | Yes | Builds `Prompt.md` for handing off to any other AI |
| `check_consistency` | Yes | Yes | Checks alignment across title, problem, objectives, scope, methodology, data, conclusions |
| `verify_reference` | Yes | Yes | Checks a citation/DOI on Crossref; never invents citations |
| `export_docx` | Yes | Markdown + steps | Saves a real `.docx` in `faber-docs/exports/` locally |
| `export_pdf` | Yes | Markdown + steps | Saves a real `.pdf` in `faber-docs/exports/` locally |
| `list_skills` / `get_skill` | Yes | Yes | Lists and reads the 6 standalone skills |

---

## 4. Safety & Academic Honesty
- Source code is **read-only**. Local writes stay strictly inside `faber-docs/`.
- Paths outside the project folder are blocked.
- `.env*`, keys, and credential files are always skipped and never copied.
- Always check your school's rules on AI use and review everything before submitting.

## 5. Run Tests
```bash
npm run smoke
```
