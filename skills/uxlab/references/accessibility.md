# Accessibility (WCAG 2.2 AA baseline)

The floor for every product screen. Products serving Brazil also answer to the Lei Brasileira de Inclusão (13.146/2015) and the eMAG, which point at the same WCAG criteria. Code recipes (focus traps, roving tabindex, live regions, hit-area CSS) live in the `better-accessibility` reference files listed in `toolchain.md`; where they differ from this file (for example a global reduced-motion kill switch), this file wins.

## Criteria to check on product screens

**Perceivable**
- 1.1.1 Text alternatives: functional images say what they do ("Buscar", not "lupa"), decorative ones get `alt=""`, charts get a summary plus a data table.
- 1.3.1 Structure in markup: headings, lists, tables with headers, labels bound to inputs, landmarks.
- 1.3.2 DOM order matches visual order at every breakpoint. 1.3.4 No orientation lock. 1.3.5 `autocomplete` on personal-data fields.
- 1.4.1 Colour never carries meaning alone. 1.4.3 Text contrast 4.5:1 (large 3:1). 1.4.11 UI components, focus indicators and graphics 3:1.
- 1.4.4 Usable at 200% zoom. 1.4.10 Reflows at 320px with vertical scrolling only (tables, canvases and code may scroll inside their own containers). 1.4.12 Survives user text spacing. 1.4.13 Hover and focus content can be dismissed (Esc), hovered, and stays until dismissed.

**Operable**
- 2.1.1 Everything works from the keyboard. A container that scrolls and holds nothing focusable takes `tabindex="0"`, `role="region"` and an accessible name, or the keyboard cannot scroll it. 2.1.2 No keyboard traps outside modal dialogs. 2.1.4 Single-key shortcuts can be turned off or remapped, or work only while their widget has focus.
- 2.2.1 Time limits (session expiry) warn and offer an extension. 2.2.2 Anything that moves, blinks or auto-updates for more than 5s has pause or stop. 2.3.1 Nothing flashes more than 3 times per second.
- 2.4.1 Skip link to main content. 2.4.2 Descriptive title per route. 2.4.3 Focus order follows meaning. 2.4.4 Link text makes sense alone (no bare "saiba mais"). 2.4.6 Headings and labels describe their content. 2.4.7 Focus is visible. 2.4.11 Focus is never hidden behind sticky headers, toasts or the composer.
- 2.5.1 Multi-point and path gestures have single-pointer alternatives. 2.5.2 Actions fire on release, not on pointer-down. 2.5.3 The visible label is part of the accessible name. 2.5.7 Every drag (kanban cards, connecting and moving flow nodes, reordering columns, sliders) has a single-pointer, non-drag alternative. 2.5.8 Targets are at least 24×24px, or spaced so a 24px circle around each touches no other target.

**Understandable**
- 3.1.1 `<html lang>` names the UI language (`pt-BR`, `en`); 3.1.2 passages in another language are marked.
- 3.2.1 / 3.2.2 Focusing or changing a field never submits, navigates or switches context. 3.2.3 Navigation stays consistent. 3.2.4 The same function has the same name. 3.2.6 Help sits in the same place on every page.
- 3.3.1 Errors are identified in text. 3.3.2 Labels and instructions are present. 3.3.3 Errors suggest the fix. 3.3.4 Legal, financial and data submissions can be reviewed, confirmed or reversed. 3.3.7 Information already entered in a flow is never requested again. 3.3.8 Authentication allows paste and password managers, with no cognitive tests.

**Robust**
- 4.1.2 Every control exposes name, role, value and state. 4.1.3 Status messages are announced without moving focus. (4.1.1 is obsolete in WCAG 2.2.)

## Keyboard models

| Widget | Keys |
|---|---|
| Dialog | Tab and Shift+Tab cycle inside; Esc closes and returns focus to the trigger |
| Tabs | Arrows move and wrap; Home/End jump; Tab goes to the panel. Activate on focus when panels are instant, on Enter/Space when switching is expensive |
| Menu button | Enter, Space or ↓ opens on the first item, ↑ on the last; Esc closes and refocuses the button |
| Disclosure | A `<button aria-expanded>` |
| Combobox | ↓ opens, typing filters, Enter accepts, Esc closes back to the input |
| Listbox, radio group, toolbar | One Tab stop; arrows move inside (roving tabindex, active item `0`, the rest `-1`) |
| Grid (interactive table) | Arrows move between cells; Enter edits; Esc cancels |

- Esc dismisses the most recent layer first: tooltip, then menu, then dialog. `tabindex` takes only `0` or `-1`.
- A custom role promises its full keyboard model; prefer the DS primitive (Base UI or Radix) that already implements it.

## Focus management

- Dialogs: focus moves inside on open; the background is `inert`; focus returns to the trigger on close, or to the nearest logical container when the trigger is gone.
- Route changes move focus to the new `<h1 tabindex="-1">` or `<main>` and update `document.title`.
- After deleting an item, focus moves to the next item or the list heading, never to `<body>`.
- Disabled versus unavailable: native `disabled` when a control is truly unavailable; `aria-disabled="true"` only when it must stay focusable to explain itself, with pointer, keyboard and submit blocked in code. Never both on one control.

## Names and semantics

- Native elements first: `<button>` for actions, `<a href>` for navigation, `<label>` for inputs, `<table>` for tables. Bad ARIA is worse than none.
- Name precedence: `aria-labelledby` → `aria-label` → native label → `title`. Prefer visible text. Icon-only buttons get an `aria-label` and the icon gets `aria-hidden`.
- Common mistakes: `aria-label` on a role-less `div` or `span` (ignored); `aria-describedby` pointing at a missing id (silent); `aria-hidden` or `role="presentation"` on something focusable or its ancestor.
- Brand names, code tokens and template variables get `translate="no"`.
- `.sr-only` text uses the clip pattern, never `display: none` or `visibility: hidden`.

## Announcements

Stop at the first rule that matches:
1. Focus moves to it anyway (an opened dialog, the first invalid field): add nothing.
2. It belongs to one control (field error, character count): `aria-describedby`.
3. It is not urgent and not tied to a control (toast, "Salvo", result count, loading): `role="status"`.
4. It is urgent and not tied to a control (form-level failure, session expired): `role="alert"`.

- Keep a stable, empty live region in the DOM before injecting text; keep messages short and self-contained; default to polite.
- Loading regions set `aria-busy="true"` and announce "Carregando…", then the outcome ("12 resultados").
- Chat threads use `role="log"` for the open conversation; other conversations update counts through a throttled status region. Streaming AI text announces completion, not every token.
- Delivery ticks, status dots and unread markers have text equivalents.

## Targets and pointer

- 24×24px minimum on pointer UIs (or the spacing exception), 44×44px on touch layouts. Grow hit areas with a pseudo-element on the button or label, not on the input; extended areas never overlap.
- `touch-action: manipulation` on interactive elements; `touch-action: none` only on surfaces with their own pan and zoom (the flow canvas).
- Whatever looks clickable is clickable across its whole visual area. A card that is clickable only as a whole must not hide a different real action inside it.

## Motion, timing, zoom

- Reduced motion removes movement and keeps feedback (`motion.md`).
- Only low-stakes confirmations dismiss themselves. Anything timed lasts at least 5s and pauses on hover and focus; critical information never lives only in a timed element.
- Text containers use `min-height`, never a fixed height. The viewport meta never caps zoom. Font sizes and text max-widths in `rem`; borders and outlines in `px`.

## Test sequence and evidence

1. Automated scan (axe through the browser, or the repo's existing tooling). It catches about 30% of issues.
2. Keyboard-only walk of the primary task: every step completes, the focus ring is visible at every stop, the order is logical.
3. Accessibility tree: names, roles and states of every control (`pw.sh validate a11y` writes it as `.aria.yml`, next to the axe report). A full screen-reader pass (VoiceOver: Cmd+F5) when the change touches complex widgets; otherwise list it under "Não verificado".
4. Contrast numbers for every new or changed colour pair (`scripts/token-contrast.mjs` and the in-page check in `gate.md`).
5. 200% zoom and 320px reflow screenshots; reduced-motion emulation.

- Label each finding as visual (seen in a screenshot) or implementation (needs code or runtime). A screenshot can show contrast, size, colour-only meaning and hierarchy; it cannot prove keyboard access, names or announcements.
- Severity: a failure on the primary path that blocks a task is P0; any other AA failure on a changed screen is P1 (`gate.md`).
