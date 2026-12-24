# Phase Protocol & Context Hygiene

## Phase Sizing Guidelines
- **Too big**: "Build the entire auth system + dashboard + billing." -> Hits rate limits mid-flight and bloats context.
- **Right size**:
  - **Phase 1**: Auth config, env vars, and user model/migration
  - **Phase 2**: Sign-up / sign-in API endpoints + validation
  - **Phase 3**: Login / register UI forms + error states
  - **Phase 4**: Protected route middleware + auth tests

## Phase Checkpoint Template

```markdown
### Phase <N> Complete: <Title>
- **Changed**: `path/to/file1`, `path/to/file2`
- **Verified**: `<targeted test/lint/build command>` passed
- **Next up (Phase <N+1>)**: <1-line summary of next phase>

Would you like to proceed to **Phase <N+1>**, adjust anything in Phase <N>, or pause here?
```

## Session Handoff (When Context Gets Heavy)
If the user wants to start a fresh chat between phases to reset token/rate limits, provide a 5-line handoff block they can paste into the new session:
- Repo & branch
- Completed phases
- Current phase to execute next
- Any key decisions or constraints
