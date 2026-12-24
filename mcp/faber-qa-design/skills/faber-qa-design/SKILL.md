---
name: faber-qa-design
description: Strict professional UI/UX Quality Assurance audit for layout, margins, spacing, edges/corners, mobile & desktop responsiveness, overlapping elements, animations, glitches, non-emoji icons, informative placeholders, 'i' info buttons/tooltips, headings, dividers, and loading/empty/error states. Use when the user types /faber-qa-design or asks for a UI/layout QA review.
---

# Faber QA Design

## What this does
Checks your screens the way a careful tester would, on phone, tablet and desktop.

## How to ask
```
/faber-qa-design check the checkout page
/faber-qa-design review mobile layout
```

## Words used here
| Word | Meaning |
|---|---|
| Viewport | The visible screen area |
| Overflow | Content spilling off the screen |
| Skeleton | Grey placeholder shaped like the content |
| Empty state | What shows when there is no data |

## Hard rules
1. Audit first; ask before editing.
2. Cite `file:line` for every finding.
3. Check every category below. Mark what could not be checked.
4. Do not claim visual results you did not see.

## Tools
These MCP tools belong to the `faber-qa-design` server. Use them when they are available. If they are not, do the same work with normal file search, reads and commands, follow the same rules, and say the tools were unavailable. NEVER invent a tool result.

| Tool | Does |
|---|---|
| `qa_scan_design` | Scans a frontend folder |
| `qa_audit_file` | Audits one file |
| `qa_checklist` | Full checklist |

## Steps
1. Scan the code.
2. Run the app and view 360, 375, 768, 1280 and 1440px. If impossible, label findings "from code only".
3. Confirm matches in context.
4. Report by severity and ask which to fix.

## Categories
1. Spacing and edges: padding, gutters, alignment, clipping
2. Responsive: no horizontal overflow, suspicious fixed widths
3. Layering: overlap, extreme z-index, large negative margins, sticky headers
4. Icons: icon library or SVG, no emoji
5. Help: visible labels, useful placeholders, info buttons or tooltips where a control is unclear
6. Headings and dividers: correct order, clear sections
7. States: hover, focus, active, disabled, loading skeletons, empty, error
8. Motion: no `transition: all`, prefer transform and opacity, respect reduced motion

Also check keyboard use and contrast.

## Severity
`error` blocks use; `warn` hurts use; `info` is polish.

## Guide and examples
### Try each screen with
No data, one item, many items, a very long name, slow internet, a failed request, double click, keyboard only.
### Common fixes
| Problem | Fix |
|---|---|
| Sideways scrolling on phone | `w-full max-w-*` instead of fixed width |
| Tiny buttons | About 44px touch area |
| Input zooms on iPhone | 16px input text |
| Layout jumps | Set image size; match skeletons |
| Unclear icon button | Add `aria-label` and tooltip |

### Placeholders
Good: "name@example.com". Bad: "Enter here". A placeholder never replaces a label.

## Done when
- [ ] All widths viewed or marked unviewed
- [ ] All states checked
- [ ] Keyboard works
- [ ] Findings have file and line

## Example report (format only, never copy the results)
```
error 1: button off screen at 360px, Checkout.tsx:88
warn 3
info 2
Which should I fix?
```

## If something goes wrong
| Problem | What to do |
|---|---|
| Cannot run the app | Audit the code and say so |
| Fix breaks desktop | Recheck every width after editing |

## Talking to the user
Use short sentences and plain words. Explain any technical term. Say what you did, what you did not do, and what the user must do next.
