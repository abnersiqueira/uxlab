# Motion in product UI

Motion conveys state, feedback, or where something came from. Work tools stay crisp and fast. Repo motion tokens win; these values fill gaps.

## Gate: should it move at all?

- **Frequency decides.**
  - 100+ times a day (command palette, shortcuts, core navigation, arrow-key list moves): no animation.
  - Tens of times a day (hover, frequent toggles, list navigation): colour or opacity only, within 150ms, or nothing.
  - Occasional (dialogs, drawers, toasts, settings): standard motion.
  - Rare (first run, empty state, success, celebration): a small delight budget.
- Keyboard-triggered actions never animate.
- Name the purpose in one word: feedback, spatial continuity, state change, or avoiding a jarring jump. With no purpose, write no animation and use an instant change.
- Data being read or acted on never moves for style. Tables, inbox lists, live charts and refreshing KPIs update in place.
- Cheapest fix first when reviewing: delete → shorten or shrink → fix easing → fix origin → make interruptible → move to the GPU → asymmetric timing → polish. When unsure, delete.

## Budget by surface

| Surface | Motion | Timing |
|---|---|---|
| ⌘K, shortcuts, focus jumps | none | 0 |
| Route change, tab content | content instant; an active indicator may slide | indicator ≤ 250ms |
| Hover on rows, nav, buttons | colour, background or opacity | 100–150ms |
| Press | `scale(0.97)` on `:active` | 150ms ease-out |
| Tooltip | opacity + `scale(0.97)` from origin; neighbours open instantly | 125ms |
| Dropdown, select, popover, context menu | opacity + `scale(0.95)` from the trigger | 100–150ms |
| Switch, checkbox, chip | transition | 150–200ms |
| Accordion, collapsible | height + opacity | 200ms ease-out |
| Dialog | opacity + `scale(0.96)`, centred; backdrop fades with it | 200–250ms in, ~150ms out |
| Sheet or drawer opened by click | translate from its edge, leaves through the same edge | 250–300ms in, ~200ms out, `--ease-drawer` |
| Sheet released after a drag | spring from the current position with release velocity | `bounce: 0`, 0.3s |
| Toast (Sonner) | library default | Sonner-owned |
| List insert or remove | short opacity (+ height) enter; the list closes the gap | ≤ 200ms |
| Kanban card, flow node, canvas pan | 1:1 tracking while dragging, critically damped settle | spring `bounce: 0`, 0.3–0.4s |
| First-run group entrance | stagger | 30–50ms per item, ≤ 6 items |
| Success, celebration | delight | may exceed 300ms |

Anything above 300ms on a work surface needs a stated reason.

## Easing and duration

- Enter, exit and most UI: ease-out. Movement across the screen: ease-in-out. Colour and hover: `ease`. Progress fills and spinners: linear. Ease-in never appears on UI; it delays the first frame, exactly when the user is watching.
- Tokens, defined once in `packages/ui` `@theme` (Tailwind v4 ships weaker `--ease-out` and `--ease-in-out` with the same names, so this override is one reviewed change):
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
  - `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`
- Extend the repo's tokens; never fork a parallel set or hand-type near-duplicate curves.
- Exits run at about 75–80% of the entrance duration (≤ 200ms), with ease-out, along the same path they came in.
- Slow where the user decides, fast where the system responds: press and release are asymmetric.

## Enter, exit, origin

- Nothing enters from `scale(0)`: start at 0.95–0.97 with `opacity: 0`.
- Popovers, menus, selects and tooltips grow from their trigger (Base UI `origin-(--transform-origin)`, Radix `origin-(--radix-<component>-content-transform-origin)`). Dialogs stay centred.
- Translate with percentages of the element itself (`translateY(100%)`), not hard-coded pixels.
- A dimming scrim means a modal task. A parallel, non-blocking panel gets no scrim.
- Enter with `@starting-style` or the primitive's `data-starting-style` / `data-ending-style`.
- Accordions are the one tolerated height animation: measure the height or take it from the primitive, never animate to `auto`.
- Click-opened overlays (dialog, menu, select, popover) can keep shadcn's tw-animate keyframes. Hover- or focus-triggered and rapidly re-toggled surfaces (tooltip, hover card, collapsible) use transitions so they retarget.

## Interruptibility

- Anything a user can trigger twice in a second uses transitions or springs, which retarget mid-flight; keyframes restart from zero.
- Input is never locked during a transition. A closing sheet the user grabs follows the finger.
- Animate from the on-screen value, never from the target, so nothing jumps. Stagger never blocks interaction.

## Reveals with clip-path

- `clip-path: inset()` reveals without moving layout. A scroll-progress line is one full-length element whose bottom inset runs from 100% to 0% with scroll progress ([The Magic of Clip Path](https://emilkowal.ski/ui/the-magic-of-clip-path)).
- A theme-switch reveal renders the element a second time in the other theme, stacked on top, and animates that copy's `clip-path` (same source). Mark the copy `aria-hidden` and `inert`.

## Springs and drag

- Default spring: critically damped, Motion `{ type: "spring", bounce: 0, duration: 0.3 }` (0.4 for larger moves). Bounce up to 0.2 only after a flick carried momentum, or in a rare delight moment; never on menus, dialogs, dropped cards or nodes.
- Show feedback on pointer-down and commit on release. Track 1:1, respect the grab offset, capture the pointer once the drag starts, ignore extra pointers.
- Dismiss when velocity exceeds about 0.11 px/ms or the distance passes a threshold. Pass the release velocity into the settling spring.
- Hysteresis: about 10px of movement before committing to a direction.
- Rubber-band past the edges instead of a hard stop.
- `touch-action: none` only on surfaces that own every axis (the React Flow canvas); `pan-y` on horizontal carousels.
- Set `transform` on the dragged element itself, never through a parent CSS variable.
- A sheet with scrollable content drags only while that content is scrolled to its top, and ignores drag for about 100ms after the content gets back there, so a scroll that reaches the top does not turn into a dismissal ([Building a Drawer Component](https://emilkowal.ski/ui/building-a-drawer-component)).
- A sheet holding an input follows the virtual keyboard through a `visualViewport` resize listener that sets the sheet's height and position; the browser's own scroll-into-view is turned off for it (same source).
- Safari cannot transition `theme-color` and ignores alpha in it. To dim the browser bar with an overlay, precompute the opaque blend of overlay over background and step the meta tag (about 50 steps over the sheet's duration, on the sheet's own curve) (same source).

## Lists, tabs, numbers, charts

- Stagger only occasional entrances (first-run dashboard, onboarding), 30–50ms apart, at most about 6 items. Tables, inbox lists, kanban columns and virtualized rows never stagger; recycled rows would re-fire it.
- Closing the gap after a removal is the list's job (≤ 200ms reflow).
- A `layoutId` is unique per group on the page: two tab bars sharing one animate into each other. In a list, build it from the item's key. The element carrying it takes no `initial` or `exit`, or it fades mid-flight.
- Tab content swaps instantly; only the indicator moves (≤ 250ms ease-in-out).
- Changing numbers use `tabular-nums` and update in place. A count-up (NumberFlow) is for one hero number when its dataset changes, not for live refreshes.
- Charts animate only when their dataset's identity changes; refetches and filters render static (`isAnimationActive={false}`).
- Spinners are fast and linear; skeleton shimmer runs under `motion-safe:` only.
- Lottie is illustration, never UI state.

## Performance

- Animate `transform` and `opacity` (plus `clip-path`; `height` only on accordions). Width, height, margin, padding, top and left trigger layout every frame.
- Name transitioned properties; `transition: all` / `transition-all` is always a finding. Tailwind v4 `transition-transform` covers transform, translate, scale and rotate; mixed sets use `transition-[scale,opacity]`.
- CSS for predetermined motion; Motion (`motion/react`) or WAAPI for gesture-driven and interruptible motion. Never install a library for a fade.
- Motion's `x`/`y`/`scale`/`rotate` shorthands are hardware-accelerated on HTML elements from `motion` 14.2. Before 14.2 they run on the main thread and drop frames during route loads and fetches, so pass a full `transform` string or upgrade. Layout animations (`layout`, `layoutId`) stay on the main thread in every version. `will-change` only when first-frame stutter or a shift is measured, and only for `transform`, `opacity`, `filter`.

## Reduced motion and preferences

- Reduced means less movement, not less feedback: remove translation, scale, blur, parallax and overshoot; keep opacity, colour changes, spinners, progress, instant state changes and the brief press scale. A global kill switch that freezes spinners or erases state changes is a defect.
- CSS: movement behind `motion-safe:` (or `@media (prefers-reduced-motion: no-preference)`). JS: `MotionConfig reducedMotion="user"` around Motion trees, or `useReducedMotion()` from `motion/react` where an animated `filter` or a branch needs it, because the CSS media query does not reach Motion animations.
- `prefers-reduced-transparency: reduce` raises background opacity and drops blur; `prefers-contrast: more` uses near-solid backgrounds with borders.
- Nothing moving, blinking or auto-updating runs longer than 5s without a pause control; nothing flashes more than 3 times per second.

## Sonner and toasts

- Sonner's own motion stays as shipped. Custom toasts: 300ms in, 250ms out, ease-out, entering and leaving through the same edge, padded by `env(safe-area-inset-bottom)`.
- A hand-built toast stack: collapsed, each toast sits at gap × index, scales down by 0.05 × index and takes the front toast's height; expanded, each sits at the sum of the heights before it plus the gaps ([Building a Toast Component](https://emilkowal.ski/ui/building-a-toast-component)).

## Motion review checklist

| Check | Severity | Fix |
|---|---|---|
| Animation on a keyboard-triggered or 100+/day action | high | delete |
| ease-in on UI, exits included | high | `--ease-out` |
| Entrance from `scale(0)` | high | 0.95 + opacity 0 |
| Layout properties animated where a transform works | high | transform / opacity |
| Decorative motion on data being read | high | delete |
| UI motion over 300ms without a reason | high on frequent surfaces, else medium | 150–250ms |
| `transition-all` | medium (high when layout properties change) | name the properties |
| Trigger-anchored overlay animating from the centre | medium | trigger origin (dialogs exempt) |
| Keyframes on rapidly re-triggered UI | medium | transitions or springs |
| Movement with no reduced variant | high (on the gate's **Floor**) | reduced variant |
| A reduced variant that kills feedback | medium | keep opacity, colour and progress |
| Hover motion on touch | medium | `(hover: hover) and (pointer: fine)` |
| Drag with a fixed tween, distance-only dismissal or no pointer capture | medium | spring + velocity + capture |
| Symmetric press and release, slow exits, exits through a different path | medium | asymmetric, same edge |
| One bouncy component in a crisp app | medium | match the product's personality |

Feel check, when the app runs: replay at 10% speed in the DevTools Animations panel, toggle the same control rapidly (it must never restart from zero), and emulate reduced motion (movement gone, feedback kept). Gestures need a real phone; list them as not verified otherwise.

For a new or retuned interaction follow `vendor/emil-design-eng/SKILL.upstream.md`. Component code: `vendor/emil-design-eng/RECIPES.md`. Perceived performance, transforms, masking and springs: `vendor/emil-design-eng/TECHNIQUES.md`.

## Deeper by symptom

Match the symptom to one row. For `improve-animations`, read the shared rules in `vendor/improve-animations/SKILL.upstream.md`, then only the selected mode and its linked references. Respect each mode's edit scope.

| Symptom | Open |
|---|---|
| "Parece lento", "tem animação demais", motion on data or shortcuts | `vendor/improve-animations/REMOVE.md` (subtract only) |
| Several things move on one event: a stagger, a view swap, an item leaving while the others close the gap | `choreograph` |
| Drag, swipe, sheet, hold: it trails the finger, jumps on release, cannot be caught midway | `gestures` |
| It stutters, or only stutters during navigation or loading | `vendor/improve-animations/PERFORMANCE.md` (diagnose; fix when requested) |
| It jumps, restarts or swallows a click when triggered twice | `uxlab/harden/interrupt` |
| It feels static, or a change is hard to follow | `vendor/improve-animations/FIND.md` (suggestions only) |
| The motion of the whole app needs a plan | `vendor/improve-animations/AUDIT.md` (plans only) |
| Animation review of a diff or component | `vendor/improve-animations/REVIEW.md` and `vendor/improve-animations/RULES.md` (read-only verdict) |

The timings, springs and stagger limits above win over theirs: a work tool stays crisper than their defaults (`bounce: 0`, 30–50ms, at most 6 items). When one is not installed, this file is enough; say which one was missing.
