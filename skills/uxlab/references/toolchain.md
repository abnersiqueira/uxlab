# Toolchain: specialists, design tools, deep recipes

This hub decides what a screen should be. Specialists own tool mechanics. Route to them for the parts listed, and keep the hub's precedence: repo truth and WCAG beat any specialist's opinion (font bans, 44px everywhere, "take aesthetic risk").

## Routing table

| Need | Go to | How |
|---|---|---|
| Screenshots, dark mode and reduced motion, keyboard walk, axe, accessibility tree, rendered contrast | `scripts/pw.sh validate` (Playwright, clean Chrome) | Commands in `gate.md` |
| Capture reference sites with measured DNA | `scripts/capture.sh` (Playwright) | `uxlab/recipes/inspo` |
| Add, search, compose or fix shadcn components, presets, registries, chat primitives | `shadcn` | Skill |
| Tailwind v4 wiring, `@theme`, CSS-first config (v4 repos only) | `tailwind-v4` | Skill |
| `@xyflow/react` code: nodes, edges, handles, sub-flows, undo, layout, review | `react-flow`, `react-flow-advanced`, `react-flow-architecture`, `react-flow-code-review`, `dagre-react-flow` | Skills |
| Sonner API details and debugging | `ask-sonner` | Skill |
| Building a chart (scales, palettes, marks, tooltips) | `dataviz` | Skill |
| Design in Pencil, `.pen` / `.lib.pen` files | Pencil MCP + `pencil-dev-skill:pencil-design` | Below |
| Build a design that already exists: a Pencil frame, a Figma link, an image | build-design | `uxlab/recipes/from-design` (reads `vendor/build-design/`) |
| How a live site or one effect on it was built | explain-interface | `uxlab/recipes/effect` (reads `vendor/explain-interface/`) |
| Explore screen-level directions, compare models, style from a reference URL | Superdesign CLI (`npx`) | Gated, below |
| Measure a reference screen or site, extract its tokens | `design-analysis` | Skill, run as noted below |
| Something breaks at some width, "no celular fica quebrado", responsive review of an app | viewport-audit | `uxlab/harden/viewport` (reads `vendor/viewport-audit/`) |
| Mobile web or PWA "feels wrong on the phone" pass | mobile-native | Read `vendor/mobile-native/SKILL.upstream.md` |
| How other products solve this exact problem: behaviour, states, input, motion, words, and the reason behind each | ui-research | `uxlab/direction` stage 3 (reads `vendor/ui-research/SKILL.upstream.md`) |
| Compare variants of one component in context, or keep a chosen version | variant | `uxlab/direction` → Component variants (reads `vendor/variant/`) |
| Several directions of one screen behind a picker, one at a time, full size | prototype | `uxlab/direction` stage 4 (reads `vendor/prototype-picker/SKILL.upstream.md` and `vendor/prototype-picker/PICKER.md`) |
| The user's design corrections turned into DESIGN.md rules | learn-taste | `uxlab/direction` stage 7 (reads `vendor/learn-taste/SKILL.upstream.md`) |
| An animation that jumps, restarts or swallows clicks when interrupted | `improve-animations interrupt` | `uxlab/harden/interrupt` (reads `vendor/improve-animations/INTERRUPT.md`) |
| Content that moves after it appears, CLS, "the button jumped" | fix-layout-shift | `uxlab/harden/layout-shift` (runs `vendor/fix-layout-shift/` from `~/.cache/uxlab/tools`) |
| Any other motion problem: too much of it, a group out of step, a drag that trails, dropped frames | `improve-animations remove`, `choreograph`, `gestures`, `improve-animations performance` | `references/motion.md`, Deeper by symptom |
| React Native / Expo motion | `animate-expo` | Skill |
| Landing pages, marketing sites, checkout, pricing pages, positioning | `taste`, `frontend-design`, `revenue-centric-design` | Out of this hub's scope |
| Research methods, journey maps, personas, workshops | research skills | Table below |

## Other agents (OpenCode, Codex, Pi)

Skill names here are the Claude Code names. In another agent, load the same skill when it is installed there; when it is missing, apply this hub's rules and read the referenced files directly. The pencil-dev-skill plugin exists only in Claude Code, but the Pencil MCP (configured in OpenCode's `opencode.json`) and the Superdesign CLI (`npx`) work from any agent. `scripts/pw.sh` needs only Node 18+ and Chrome, so it works from any agent.

## Vendored skills

Rows marked "Read" point to skills pinned in `vendor/` (origin and hash in `vendor/SOURCES.json`). Inside UXLab, use those files even when a standalone command is available.

## Pencil

- The live MCP exposes `get_app_state`, `execute`, `get_style`, `read_skill` and `browser`. pencil-design documents an older API (`batch_design`, `get_editor_state`…): follow the server for syntax and pencil-design for its design discipline.
- Sequence: `get_app_state` → `read_skill()` and the guide files it names for the task → confirm the open document (the user opens it) → read variables and reusable components → build in chunks of at most 8 visual operations, screenshotting the smallest changed node after each.
- `.pen` files are encrypted: only the MCP opens them, never Read or Grep. When the host is down, every call fails with `transport not connected to app`; say so and stop, with no CLI fallback.
- Tokens: Pencil variables mirror the code tokens (`system.md`); Pencil takes hex only. Add only missing variables; a merge overwrites every key passed.
- Pencil discards plans made by earlier skills, so hand it a brief already shaped as its plan: direction, top-level frames with state and viewport companions, library component ids, layout, state matrix per interactive node, viewports (desktop 1440 and mobile 390, plus 1024 when the shell changes), fault states, the flow before and after, annotation notes.
- Repo wins over Pencil's bans: Inter when DESIGN.md says so; the repo's control heights on desktop (never below a 24px hit area), 44px hit areas on touch frames.
- Edit mode for small changes: read the node, change it, screenshot only if visual, backfill notes only on touched nodes.
- `browser` can import a running localhost page into the canvas as editable layers (`load-page` then `import-to-canvas`): the cheap path from an existing screen to Pencil. App QA and logged-in flows stay in `pw.sh validate` (`login` once, then `--auth`).
- Skip Pencil for trivial edits inside an existing pattern, behaviour-only work and refactors. When the screen has a SourceOfTruth frame, mirror the change or log the drift.

## Superdesign

- Use only when the user asks for alternatives or directions, a model comparison, or a style from a reference URL, or names Superdesign. Never run Pencil and Superdesign on the same screen at the same time; Superdesign output is reference until it exists in a `.pen` file or in code.
- Data check before any upload: Superdesign sends context files (init copies full component source), uploads and the request text to its cloud. Show the user the list of files first; exclude client data, conversations, seed and fixture data, `.env` and keys; use synthetic data.
- Run `npx --yes @superdesign/cli@latest` (browser login, credits); the project needs the init context files before drafts.
- Every generation passes the derived `design-system.md`, the tokens and this sentence: "Use ONLY the fonts, colors, spacing, and component styles defined in the design system. Do not introduce any fonts, colors, or visual styles not in the design system."
- Existing screen: reproduce it once, then branch (2 variations by default). New screen: start from a confirmed sibling page. Use inline SVGs from the repo's icon set and the real logo.
- Exploration ends when the user picks a draft: record its id, close Superdesign for that screen, rebuild the direction in Pencil or code. Never ship from Superdesign alone.

## shadcn

- The skill runs `npx shadcn@latest info --json` in the session directory when it loads. In a monorepo, re-run with `--cwd <app or package>`: each app or package can have its own components.json with its own registries.
- Use the repo's runner (`bunx --bun shadcn@latest` in Bun repos, `pnpm dlx shadcn@latest` in pnpm repos). Sequence: info → check installed components → search (registry explicit) → docs → add with `--dry-run` / `--diff` → fix imports and icon library → re-read against the rules. Never `--overwrite` without approval.
- Base UI styles (`base-luma`, `base-lyra`) versus Radix (`default`, `new-york`, `radix-*`): see `visual.md` Stack notes.
- Toasts stay on Sonner where the repo ships it; never add a second toast system.

## tailwind-v4

- Only in v4 repos (`@tailwindcss/vite` or `@tailwindcss/postcss`, `@import "tailwindcss"`, `tailwindcss` major 4). Tailwind v3 repos keep v3 idioms (`visual.md`).
- Its examples break shadcn's token rules (raw palette, `dark:` overrides, `transition-all`, literal oklch inside `@theme inline`); shadcn's rules win.

## React Flow family

- `react-flow`: basics; requires the `@xyflow/react/dist/style.css` import, stable `nodeTypes`/`edgeTypes`, `useReactFlow()` inside `ReactFlowProvider`; under TanStack Start/SSR mount client-only; give the wrapper an explicit height.
- `react-flow-advanced`: sub-flows (`parentId`, `extent: 'parent'`), connection line validity, drag-and-drop from a palette (`screenToFlowPosition`), undo/redo, connect-on-drop, selectors with `shallow`.
- `react-flow-architecture`: state placement, scale tiers, persistence (`toObject()`, debounced autosave).
- `react-flow-code-review`: review lens for diffs importing `@xyflow/react`.
- `dagre-react-flow`: auto-layout with `@dagrejs/dagre`; node positions convert from centre to top-left; `fitView` after the commit.
- Canvas UX rules: `surfaces.md`.

## design-analysis (measuring a reference)

- Trigger: a URL, localhost app or screenshot plus "extract the tokens", "what fonts and colours", "recreate this", "compare these".
- Its capture script uses Playwright: run it with `playwright-core` from `~/.cache/uxlab/tools` (the same folder `pw.sh` uses), at 1440×900 and 390×844, and write output to the session scratchpad, never to the product repo.
- Caveats: its palette merges colours closer than RGB distance 40 (shadcn's background, card and muted collapse into one); the variable walker reads only `:root`/`html`, so `.dark` tokens need an extra selector; cross-origin stylesheets are skipped. Mark every value measured or inferred.

## Research methods (read on explicit request)

| Method | Worth it when | Smallest useful version | File |
|---|---|---|---|
| Heuristic walk of a flow | Activation or conversion drops; before a redesign | Walk the path, screenshot and grade each failure | this hub (`gate.md` review mode) |
| Moderated usability test | A new or changed builder, inbox or setup flow | 5 participants, scripted tasks | `ux-research/ux-research-methods` (protocols in `ux-research-methods/research-protocols.md`) |
| Tree test or card sort | Navigation or settings structure changes | Tree test for findability, card sort for grouping | same |
| Empathy map | Interview, ticket or survey text to synthesise | One map per interview | `ux-research/design-process-methods` |
| Journey map | A cross-channel journey (WhatsApp lead → CRM → support) | One actor, 4–6 phases | `ux-research/ux-research-methods` (`analysis-frameworks.md`) |
| Personas | A segment outside the house personas | 2–4, each field passing "would this change a design decision?" | `ux-research/ux-research-methods` (`analysis-frameworks.md`) |
| Double Diamond | The problem is unclear, or a ready-made solution arrived | One agreed problem statement | `ux-research/design-process-methods` |
| Like / wish / what-if | Organising scattered reviewer feedback | Sort, merge, rank wishes | Three columns (I like, I wish, what if); merge duplicates, rank the wishes by how many reviewers raised them |
| Prioritisation workshop | A cross-functional team must agree priorities | Two criteria, silent voting | `ux-research/ux-research-methods` (`analysis-frameworks.md`) |
| Storyboard | Explaining a scenario to stakeholders | Text panels | `ux-research/design-process-methods` (`company-ux-methodologies.md`) |
| Rams lens | "Simplify this", a principled reduction pass | Score, then the one edit (usually a deletion) | `ux-evaluation/nng-ux-heuristics` and the gate's reduction pass |

## Deep recipes (code references by path)

Paths are relative to this skill's directory. Read one when implementing exactly that thing. They are code references: where they disagree with this hub's references, the hub wins.

- Accessibility code: `vendor/better-accessibility/` → `focus-and-keyboard.md` (rings, skip link, roving tabindex, focus trap, route focus), `forms.md`, `hit-areas.md`, `motion-and-zoom.md`, `screen-readers.md` (sr-only, live regions, alt text), `semantics-and-aria.md`.
- Colour: `vendor/better-colors/` → `palette-structure.md` (step roles, audit), `palette-generation.md` (ramps, dark derivation), `contrast.md`, `token-naming.md`, `color-formats.md` (P3 layering), `color-usage.md`.
- Typography: `vendor/better-typography/` → `css-cheat-sheet.md`, `spacing-and-sizing.md`, `wrapping-and-punctuation.md`, `details-and-accessibility.md` (iOS input zoom), `variable-fonts-and-opentype.md`, `choosing-fonts.md`.
- Writing: `vendor/better-writing/` → `patterns.md` (destructive flows, status copy, plurals).
- Layout: `vendor/better-layout/` → `grouping-and-alignment.md`, `spacing-and-adaptivity.md`.
- Polish and motion code: `vendor/better-ui/` → `surfaces.md`, `icons.md`; `vendor/better-motion/` → `transitions.md`, `enter-exit.md`, `icon-transitions.md`, `layout-animation.md`, `drag.md`, `performance.md`, `slow-motion.md`; `vendor/emil-design-eng/RECIPES.md`; `vendor/emil-design-eng/SKILL.upstream.md`; `vendor/apple-design/SKILL.upstream.md` (springs, gestures, projection, rubber-band); `vendor/animation-vocabulary/SKILL.upstream.md` (naming a motion).
- Existing motion: `vendor/improve-animations/SKILL.upstream.md` selects the mode. `vendor/improve-animations/RULES.md` holds the standards; `vendor/improve-animations/PLAN-TEMPLATE.md` is for audits.
- Review formats: `vendor/better-interface/review-format.md`; `ux-evaluation/design-critique-case-studies`.
- AI pattern tables: `platforms-and-ai/agentic-ai-generative-ux` (`ai-interface-archetypes.md`, `ai-safety-trust-guardrails.md`).
- Mobile web: `vendor/mobile-native/SKILL.upstream.md`.
