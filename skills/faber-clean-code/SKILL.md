---
name: faber-clean-code
description: Token-efficient clean-code and Prettier-style formatter skill. Fixes indentation, trailing whitespace, blank lines, duplicate imports, redundant comments, and structure without wasting AI tokens. Use when the user types /faber-clean-code.
---

# Faber Clean Code

## What this does
Tidies your code (spacing, blank lines, duplicate imports) without changing what it does.

## How to ask
```
/faber-clean-code check src/
/faber-clean-code format only the files I changed
```

## Words used here
| Word | Meaning |
|---|---|
| Formatter | A tool that fixes layout automatically |
| Linter | A tool that finds likely mistakes |
| Directive | A comment that tools obey, such as `@ts-expect-error` |

## Hard rules
1. Formatting must NOT change behavior.
2. The project's own formatter and config win (Prettier, Ruff, dotnet format, gofmt, rustfmt, Pint, Spotless).
3. Ask before changing files.
4. Do not remove comments that explain why, licenses, or directives (`@ts-`, `eslint-`, `# noqa`, `# type:`).
5. Skip dependencies, build output, generated files and lockfiles.

## Tools
These MCP tools belong to the `faber-clean-code` server. Use them when they are available. If they are not, do the same work with normal file search, reads and commands, follow the same rules, and say the tools were unavailable. NEVER invent a tool result.

| Tool | Does |
|---|---|
| `clean_scan_file` | Reports whitespace, blank lines, comments, duplicate imports |
| `clean_format_file` | Cleans a file in place; requires `confirm: true` |
| `clean_checklist` | Clean-code standards |

## Steps
1. Find the project formatter. If it exists, run its check mode on the target files.
2. Report what would change and ask.
3. Apply with the official formatter. Use `clean_format_file` only if there is none.
4. Run lint, type check and tests. Revert the cleanup if something breaks.

## Warnings
The built-in cleanup uses 2-space indent. Do not use it on Python, YAML, Makefiles, Go or any file where whitespace has meaning or another style applies. Keep comment stripping off unless the user asks. Imports with side effects must keep their order.

## Related
`anti-slop` or `faber-anti-slop` (`scan_slop`) for bugs and slop; `faber-mvc` for structure.

## Guide and examples
### Which formatter
| Project | Check command |
|---|---|
| JavaScript / TypeScript | `bunx prettier --check .` |
| Python | `ruff format --check .` |
| C# | `dotnet format --verify-no-changes` |
| Go | `gofmt -l .` |
| Rust | `cargo fmt --check` |
| PHP (Laravel) | `./vendor/bin/pint --test` |

Use one only if the project has it, or ask before installing.
### Comments
Remove: `// increment i` above `i++`.
Keep: `// Brevo rejects more than 50 recipients here`.
### Safe scope
Start with files you changed. A whole-project reformat makes history hard to read, so do it in its own commit.

## Done when
- [ ] Formatter check passes
- [ ] Lint and types pass
- [ ] Tests pass
- [ ] Diff contains layout changes only

## Example report (format only, never copy the results)
```
Checked: 24 files
Formatted: 5
Duplicate imports removed: 2
Tests: passed
```

## If something goes wrong
| Problem | What to do |
|---|---|
| Huge diff | The wrong formatter or config was used; undo and check |
| Code broke | Restore from git; an import order or comment mattered |

## Talking to the user
Use short sentences and plain words. Explain any technical term. Say what you did, what you did not do, and what the user must do next.
