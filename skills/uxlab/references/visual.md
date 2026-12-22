# Visual system for product screens

Defaults for layout, spacing, type, colour, surfaces and icons. The repo's tokens and DESIGN.md override every number here; these fill the gaps. Code recipes live in the source skills listed in `toolchain.md` (Deep recipes); where they disagree with this file, this file wins.

## Layout and hierarchy

- Describe a screen shell-first: navigation, the work areas and what each is for, the data read first, its states. Then decide where emphasis goes.
- Start from the fewest zones the task needs: two before three. A sidebar, dashboard, table or canvas earns its place from the workflow. Each axis scrolls in one region; panes that scroll side by side (list beside detail) are the exception.
- Reading order: orientation (where am I) → primary content → primary action → secondary detail. The key fact sits top-leading; in a row, identifying content leads and metadata and actions trail.
- One filled primary action per view or decision point. Secondary actions are outline or ghost; past 2–3 secondary actions, move the rest into a menu. At most three emphasis levels per section: primary, secondary, muted.
- Squint test: with detail blurred, the primary element, the secondary element and the major groups read in order. If every block looks the same, the hierarchy is missing.
- Group by meaning. Use proximity first, then a background shape when a group must read as one unit (selectable row, draggable card), then hairline separators for dense data (tables, long settings lists). Skip the separator where a gap already separates.
- Cards are for separate objects: a record, a draggable item, a dashboard panel. Flatten everything else with spacing and dividers. Never nest a painted card inside a painted card.
- Repeated items (rows, kanban cards, nodes) stay uniform. Rhythm and size variation belong at page level: title, key metric, primary action, sections.
- On dashboards, area is hierarchy: the block that matters most gets the most area. A stack of equal cards says everything matters equally.
- Structure carries information: borders, numbering and labels say something about the content. Number markers (01/02/03) only for real sequences such as steppers.
- Same job, same component, same place, on every screen.

## Spacing and density

- One scale on a 4px base: 4 · 8 · 12 · 16 · 20 · 24 · 32 · 40 · 48 · 64. Feature code uses only scale steps; a one-off like `13px` or `2.3rem` is drift.
- Siblings get rhythm from `flex flex-col gap-*` (shadcn convention) rather than `space-y-*`.
- The gap inside a group is at most half the gap between groups: label to field 8px (`gap-2`), field to field 16px (`gap-4`), section to section 24–32px (`gap-6`/`gap-8`).
- Inset text at least 8px (12–16px preferred) inside bordered or filled containers. Keep body text at least 16px from the viewport edge (12px at ≤480px).
- Density follows the persona (house rules in SKILL.md): operators get dense and fast, admins balanced, with progressive disclosure. One density per view: a dense table beside airy cards reads as two products.
- Size defaults when the repo defines none: controls 32px (`h-8`, sm) · 36px (`h-9`, default) · 40px (`h-10`, lg). Table rows 36–40px dense, 44–48px comfortable; cell padding `px-3 py-2`. Sidebar items 32–36px. Toolbar icon buttons 28–32px with a hover background shape, 2–4px apart, a divider between groups.
- Hit areas: at least 24×24px on pointer UIs with spacing (WCAG 2.5.8); 44×44px under `@media (pointer: coarse)`. Grow the hit area with padding or a pseudo-element on the button or label, never the visual size. Extended hit areas never overlap.
- Content width: forms and settings sit in a readable column (`max-w-2xl` to `max-w-3xl`); tables, boards and canvases use the full work area; prose measures 60–75ch (`max-w-[65ch]`).

## Typography

- The repo's family wins; Inter, Geist or a system stack are all fine in product UI. One well-tuned sans usually carries headings, labels, body and data. Monospace only for code, IDs and data the DS marks as mono.
- Fixed rem scale, ratio 1.125–1.25, 4–6 sizes, no fluid `clamp()` headings. Keep at least one step at 1.25× or more (a 20–24px page title over 14px body). Build hierarchy with weight and colour before size.
- Default ramp when the repo has none: page title 20–24px/600 · section title 16–18px/600 · body and UI 14px/400 · secondary and meta 13px · caption, badge and table meta 12px (the floor) · functional text never below 11px. Long-form reading (help, KB articles) 16px; chat messages and AI answers at least 14px. Inputs render at 16px under `(pointer: coarse)` so iOS does not zoom (shadcn's `text-base md:text-sm` already does this).
- Weights 400 and up below 18px; no 100–300 weights in the UI. Emphasis inside a role is one weight step (400 → 500), not a size change.
- Line-height: headings 1.2–1.3, body 1.45–1.6. Any text that wraps to three or more lines gets at least 1.4.
- Tracking: body 0; short uppercase labels +0.04 to +0.06em; display headings −0.01 to −0.02em, never tighter than −0.04em.
- Uppercase only on short functional labels of one or two words: sidebar groups, menu sections, table headers, field captions. Above a page title, use breadcrumbs; an eyebrow is fine only when it names a real parent (the account a record belongs to).
- `tabular-nums` on every number that changes or aligns: table columns, KPIs, timers, SLAs, counters, prices, timestamps. `slashed-zero` on IDs where 0 and O collide.
- `text-wrap: balance` on headings and `pretty` on descriptions. Truncate with `truncate` or `line-clamp-*` and keep the full value reachable (tooltip, expand, detail view).
- Headings never skip levels. Card titles are real headings (shadcn `CardTitle`), not divs. Space above a heading exceeds the space below it.
- Text aligns to the start. Load only the weights in use, with `font-display: swap`; set font smoothing once at the root.
- Underline belongs to links. Emphasis on text that is not a link uses weight or colour, so an underline always means "clickable" ([Agents with Taste](https://emilkowal.ski/ui/agents-with-taste)).
- Emphasis in the interface is bold. Italic stays for citations and spoken stress inside prose (same source).
- A cut-off is made by CSS (`text-overflow: ellipsis`, `line-clamp`), which follows the container; a typed `...` stays where it was typed (same source).

## Colour and tokens

- Use the repo's token contract. In shadcn repos `--primary` is the brand fill, `--accent` the neutral hover tint, `--muted-foreground` the secondary text, `--destructive` the danger hue. A new role arrives as a pair `--x` / `--x-foreground` in `:root` and `.dark` of the `tailwindCssFile`, registered with `@theme inline { --color-x: var(--x); }` (v4) or in `tailwind.config.js` (v3). Existing token names stay as they are.
- Components consume semantic utilities only (`bg-primary`, `text-muted-foreground`, `border-border`). `className` on a DS component is for layout; recolouring happens through variants or tokens.
- Keep the file's notation (hex, oklch or HSL triplets). Convert only when mirroring, e.g. into Pencil, which takes hex.
- Restrained by default: tinted neutrals carry 80–90% of the screen. One accent marks the primary action, the current selection and focus. Status colours (success, warning, destructive, info) mark status only and sit at least 15° of hue away from the accent. Sidebars and toolbars get a second neutral layer distinct from the content surface; check that separation in dark mode too.
- Accent stays off static text, and interactive elements never look like static text. On a filled button the colour goes on the background, not the label.
- Meaning always travels in two channels: colour plus an icon, label, shape or position (status, required, errors, deltas, chart series).
- Secondary text on a coloured surface derives from that surface (its `*-foreground` or a measured tint), not neutral grey.
- Data colours (`--chart-1` … `--chart-5`) paint data marks only: never text, borders, icons, buttons or chart chrome.
- One semantic AI token pair for AI-pending content, always with an icon and a label (see `ai-features.md`).
- Surfaces are flat. Functional gradients only: chart scales, scroll-edge fade masks, skeleton shimmer, or a brand field the DESIGN.md defines. Glass only where content moves underneath and must stay visible (floating canvas controls, media overlays), with text contrast measured over the worst content beneath.
- Grounds and container fills are white, a cool or tinted neutral, or a brand colour the DESIGN.md defines. Warmth comes from accent, type and imagery.
- Text uses near-black from the neutral ramp. Pure black or white at low alpha is right for rings, image outlines, shadows and scrims.
- Ramps from a brand colour, palette audits and token naming outside shadcn: `better-colors` files (see `toolchain.md`).

## Contrast (WCAG 2.2 AA gate)

- Text 4.5:1. Large text 3:1, where large means at least 24px regular or 18.66px bold. UI components, icons, input borders that are the only cue, focus indicators and chart marks 3:1 against adjacent colours. Placeholder text that carries information is text. Disabled controls are exempt but stay legible.
- Measure against the painted background (the card, not the page) in every state (hover, selected, disabled) and in both themes. White text on a saturated Tailwind `500` fill (blue, green, red, orange, violet), and on some `600` ones, misses 4.5:1. Alpha tokens such as `text-foreground/40` or a `bg-primary/10` surface must be composited before measuring. Use `scripts/token-contrast.mjs` for token pairs and the in-page check in `gate.md` for rendered elements.
- Fix by moving the semantic token's lightness while holding hue and chroma, then remeasure both themes. In a review, or when DESIGN.md pins a brand colour, report the pair, the ratio and the threshold instead of repainting.
- WCAG decides. APCA is an advisory read only.

## Dark mode

- Ship both themes when the app offers a toggle. Design dark as its own palette: lower chroma, two or three surface steps where a lighter surface means higher elevation, accent one or two steps less vivid. Re-measure every pair; contrast is not symmetric.
- One switching mechanism: a `.dark` class (next-themes) with `@custom-variant dark (&:is(.dark *));` in v4 or `darkMode: 'class'` in v3. Set `color-scheme` to match and a `theme-color` meta per scheme. Native `<select>` gets explicit background and text colours.
- Dark borders are translucent white (shadcn: `--border: oklch(1 0 0 / 10%)`); depth comes from surface steps rather than shadows.
- Disable transitions during the theme flip (next-themes `disableTransitionOnChange`).

## Surfaces, radius, elevation, stacking

- Shadows are broad and soft: low opacity, generous blur, small offset. State travels through colour, border or a rail; elevation alone never marks hover or selection.
- One elevation language. Hairline borders give structure (cards, panels, tables, inputs); shadows belong to floating layers (menus, popovers, dialogs, toasts, the dragged item). A single element gets a border or a shadow, not a hairline plus a wide shadow. Shadows have an offset and soft blur; coloured zero-offset halos and hard offset shadows belong to other design languages.
- Radius comes from the DS scale (shadcn derives it from `--radius`): small on controls, medium on containers, pill only on pills and badges. For nested controls with an even inset (toolbar groups, segmented tracks, input wrappers) the outer radius equals the inner radius plus the padding; past 24px of padding, choose each radius on its own.
- Images, avatars and thumbnails get a 1px outline in black or white at 10% with `outline-offset: -1px`, so nothing shifts.
- Stacking: `isolation: isolate` on components that layer internally, one small documented z-scale for dropdown, sticky, modal and toast, and portals for overlays so scroll containers never clip them.
- A 2px rail marks state: the active nav item, the selected conversation, a timeline. On cards, alerts and callouts, state and category travel as a badge with icon and label.
- Scrollbars: theme the colour (`scrollbar-color`) and use `scrollbar-gutter: stable` where content toggles scrolling; scrolling behaviour stays native.
- Grid or dot backgrounds belong to real canvases (flow builder, maps): sharp, full-bleed, no vignette.
- A fade to transparent (the scroll edge of a list, a truncated block) uses several colour stops placed along an ease curve; two stops leave a visible edge ([ui-cheatsheet](https://github.com/emilkowalski/skills/blob/main/ui-cheatsheet.md)).

## Icons

- One icon library per app, the one in components.json `iconLibrary` (lucide, remixicon or hugeicons). Emoji are welcome in user and message content; UI chrome uses the icon set.
- Sizes from the set's grid: 16px inline with 14px text, 20px in toolbars and nav, 24px standalone. An inline icon measures 1–1.25em of the adjacent text, and its stroke matches the text weight (lucide's default 2 at 24px renders about 1.33px at 16px; `absoluteStrokeWidth` keeps it constant).
- Outline is the resting state and filled marks selected or active (remixicon `-line`/`-fill`). With lucide, mark the active state with colour and background.
- Icons use `currentColor`; states come from CSS colour and opacity. Strip hard-coded fills on import.
- Icon-only buttons get an accessible name and a tooltip; decorative icons get `aria-hidden`. Inside shadcn components, use `data-icon="inline-start|inline-end"` and no size classes on the icon.

## Overflow and responsive behaviour

- In a row, say which child shrinks: the one holding text gets `min-w-0` (without it `truncate` and `break-words` do nothing), and icons, avatars, checkboxes and icon buttons get `shrink-0`, or a tight row squashes them. A `1fr` track holding long text or a table is `minmax(0, 1fr)`; grid children get `min-w-0 min-h-0`. Text containers use `max-width` and `min-height`, never fixed sizes; buttons size from their label.
- Plan for minimum, typical and maximum content: 100+ character names, pt-BR strings about 30% longer than English, emoji, URLs and phone numbers in messages (`break-words`), badges and labels on one line (`whitespace-nowrap`).
- When a sticky descendant exists (table header, composer), clip with `overflow-x-clip`; `overflow-hidden` on the ancestor breaks `position: sticky`. Fix overflow at its source.
- Responsive change is structural: the sidebar collapses to a rail, list-detail stacks below about 768px, tables drop low-priority columns or become cards. Put breakpoints where content breaks; use container queries for panes inside resizable layouts (built into v4, a plugin in v3).
- Check 1440×900, 1024×768, 768×1024 and 390×844, plus a 320px reflow (WCAG 1.4.10) and 200% zoom; `uxlab/harden/viewport` measures everything between. Nothing critical clips, and a dialog's action row never scrolls out of view.
- Mobile web: `100dvh` for app shells, `viewport-fit=cover` plus `env(safe-area-inset-*)` on fixed bars, sheets and toasts, zoom always enabled. Deeper mobile-web passes: `mobile-native` (see `toolchain.md`).

## Stack notes

- Tailwind v4 (`@import "tailwindcss"`, `@theme`, `@custom-variant`): values live in `:root` and `.dark`; `@theme inline` maps them with `var()`. A literal oklch inside `@theme inline` breaks the `.dark` override.
- Tailwind v3 apps: tokens are usually HSL triplets used as `hsl(var(--x))`, `darkMode: 'class'`, `enabled:` instead of `not-disabled:`, `transition-transform` because `scale-*` writes `transform`, the container-queries plugin, `text-balance` from v3.4, `future.hoverOnlyWhenSupported` for hover gating; check the framer-motion version before newer APIs (v6 has no `mode="popLayout"`).
- Base UI styles (`base-*` in components.json): `render={<Button />}` (plus `nativeButton={false}` when the trigger is not a button), `origin-(--transform-origin)`, Select needs `items`. Radix styles (`default`, `new-york`, `radix-*`): `asChild`, `origin-(--radix-<component>-content-transform-origin)`.
- Change shared visuals in `packages/ui`, never by overriding a primitive from a leaf component. Note every edit to a shadcn-generated file: `shadcn add --overwrite` reverts it.

## Product AI tells to flag

Flag these unless DESIGN.md defines them:

- a default purple or indigo palette, gradient text, glow, glass as decoration, radial halos, a beige or cream canvas;
- hard shadows: offset blocks, sharp cast edges, heavy dark rims, shadowed text;
- the SaaS card kit: content chopped into identical rounded cards with the same soft shadow, an icon tile stacked above every heading, Card + Badge + Button + Dialog stamped where text, a list or a link would do;
- an eyebrow above every heading, "A · B · C" metadata strings, an arrow appended to every link;
- pulsing dots, marquees and blinking carets that do not reflect a live state;
- a hero-metric row or sparklines without real values (KPI tiles with period and comparison are content);
- bounce or elastic easing, choreographed page loads;
- placeholder content (lorem ipsum, "João da Silva", "Acme") and invented numbers.
