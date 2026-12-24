# UI and QA

## Look
- Design for this product. First pick a direction from its purpose: one typeface pair, a restrained neutral palette with one accent, spacing and radius tokens.
- Avoid the AI look: purple gradients, glass cards everywhere, giant hero text, emoji as icons, three identical feature cards, filler copy.
- Compact and neutral: body 14px, small text 12px, headings 18-24px, controls 32-36px high. On touch screens keep tap areas 44px and input text 16px.
- Show real information: status, last updated, counts, next action.
- Mobile first. Tables become cards or scroll on narrow screens.

## Every input
Visible label, helpful placeholder, correct `type`, `autocomplete`, maximum length, inline error.

## Feedback
- Confirm with Yes / No before delete, update, send reminder, sign out everywhere and cancel account. Name the thing and the result: "Delete 'Trip notes'? You can't undo this."
- Every action shows a toast or dialog for success and failure. No double toasts.
- Plain language. Say "We couldn't save your changes. Please try again.", never "500 Internal Server Error".
- All text lives in `Messages/`.

## Motion
- Use Motion for purposeful transitions: list reorder, shared layout, dialog entry, page change. 150-250ms.
- Respect `prefers-reduced-motion`. Never delay a task for an animation.

## Loading
- Skeletons only for loading content, no spinners. A submit button shows "Saving..." and is disabled.
- Each data component has a matching `<Name>Skeleton` with the same grid, sizes and breakpoints, so nothing jumps.
- Also build empty, error (with retry) and offline states.

## Accessibility
Keyboard reachable, visible focus, focus trapped in dialogs, WCAG AA contrast, meaningful alt text.

## Act as QA before finishing
Check at 360, 768 and 1440px: long names, empty data, slow network, double click, back button, refresh, expired session, failed upload, rate limit. Compare skeleton with loaded screen. Fix what you find. If you could not view the screen, say so.
