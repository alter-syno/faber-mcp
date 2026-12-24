---
name: secret-injector
description: Writes API keys and environment variables from chat or a .txt file into the correct .env files with a temporary script that deletes itself. Use when the user types /secret-injector or asks to add, update or rotate keys or env variables.
---

<img src="./logo.svg" alt="secret-injector logo" width="36" height="36" />

# Secret Injector

## Hard rules
1. NEVER print, echo, log or commit a secret value. Show names and file paths only.
2. NEVER write a value into a script, example file, source code or command line.
3. NEVER give a secret a public prefix (`NEXT_PUBLIC_`, `VITE_`, `PUBLIC_`).
4. NEVER write to a file git does not ignore.

## Workflow
1. **Find** every `.env.example`, `.env.local.example` and `.env.template`. If none exist, find the variables the code reads and create the examples (names, empty values).
2. **Protect:** ensure `.gitignore` has `.env`, `.env.*`, `!.env.example`, `!.env.local.example`, `secrets*.txt`.
3. **List** the required names per file and which are missing.
4. **Get values:** a `.txt` file of `KEY=VALUE` lines (preferred), or pasted in chat. For chat, save them to `secrets.tmp.txt`. Say once that pasted text goes to the AI provider.
5. **Run:** copy the script from this skill's `scripts/` folder into the project as `inject-secrets-tmp.ps1` (Windows) or `inject-secrets-tmp.sh` (macOS/Linux). The copy deletes itself.
   - `powershell -NoProfile -ExecutionPolicy Bypass -File inject-secrets-tmp.ps1 -InputFile secrets.tmp.txt -DeleteInput` (ask the user before using the Bypass option)
   - `bash inject-secrets-tmp.sh secrets.tmp.txt . --delete-input`
6. **Verify** by names only. Confirm the temporary script is gone. Exit code 1 means something was skipped or not set: fix it, then run again.
7. **Clean up:** delete `secrets.tmp.txt` if it remains. Ask before deleting a file the user provided (omit the delete flag for it).

## How targets are chosen
A key is written only where an example file lists it, so server secrets do not reach the client. Next.js folders use `.env.local`; others use `.env`. Existing keys are updated; all other lines are kept.

## If a secret was exposed
Tell the user to revoke and replace it at the provider. Deleting the text is not enough.
