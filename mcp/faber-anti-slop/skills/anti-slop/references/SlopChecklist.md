# Anti-Slop Audit Checklist

## Code & Function Smells
- `TODO`, `FIXME`, `XXX`, `stub`, `mockData`, `dummy`, `lorem ipsum`
- Empty `catch` blocks or `console.log`-only error handling
- Functions >60 lines mixing UI, validation, and fetch logic
- Duplicate helper functions across modules that should be one shared utility
- Unnecessary wrapper functions that just forward arguments with zero added value
- TypeScript `any`, `@ts-ignore`, or disabled lint rules without justification

## UI & Design Smells
- `href="#"` or `onClick={() => {}}` dead controls
- Excessive decorative gradients, floating blobs, or emoji clutter in production UI
- Generic spinners instead of layout-matched skeletons
- Forms without inline validation, disabled submit state, or error feedback
- Tables/cards overflowing horizontally on `360px` viewports

## Security Smells
- Hardcoded API keys, JWT secrets, or `http://localhost` URLs in production paths
- Client-only validation without matching server-side validation
- Missing authorization/ownership checks on mutating endpoints
