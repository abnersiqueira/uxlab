---
name: uxlab
description: >-
  UX/UI hub for any web product: init a repo, then audit, review, plan, build, change,
  improve (melhorar, "está fraco"), explore component variants (comparar variações),
  redesign (redesenhar), polish, harden and ship in-app screens (tela, painel, interface de sistema): dashboards, tables, forms,
  settings, inbox/atendimento, CRM pipeline, flow builder, AI agent builder, modals,
  navigation, empty/loading/error states, onboarding, AI features, components, design
  tokens and DESIGN.md. Also for "where do I start", "what next" and a finished
  screen: what is left before merge or launch. Ends in a verification gate. Not for marketing sites or landing pages.
---

# uxlab

One entry point for design work on product screens, in any project: a fixed sequence of stages, each grounded in the repo and closed by a gate.

Notation: `domain/name` is `references/name.md` of the `uxlab:domain` skill, and `uxlab/name` is the same file in this skill. Outside Claude Code, read it directly at `../<domain>/references/<name>.md`.

## The sequence

| Stage | Run when | Do | Open when the stage needs depth |
|---|---|---|---|
| `init` | Once per repo | Step 2. Save the contract to `.uxlab/contract.md`. Offer to draft a missing DESIGN.md (`uxlab/system`) or PRODUCT.md from the code, and `uxlab/recipes/style` then `uxlab/recipes/tokens` when the repo has no system at all | `uxlab/recipes/palette`, `uxlab/recipes/type`, `uxlab/recipes/dark` |
| `improve` | "Melhorar" an existing screen, nothing more specific named | Steps 1 and 2, then `references/improve.md`: the capture and diagnosis, then the six-lens relay (clarity, pattern, hierarchy, words and states, motion, access), each lens fixing before the next | `ux-evaluation`, `visual-design`, `forms-and-content`, `motion` |
| `audit` | Existing screen or repo, no edits | Steps 1 and 2, then the gate's review mode | `uxlab/recipes/audit`, `uxlab/recipes/a11y`, `uxlab/recipes/ai-audit`, `ux-evaluation` |
| `plan` | Before each T2 Build and every Redesign (the direction stages), and before a T2 Change (`ux-pass` and Step 3 alone) | `references/direction.md` stages 1 and 2 (look, talk), the `ux-pass` skill, direction stages 3 to 5 (wall, directions, thesis), then Step 3. Save the brief to `.uxlab/features/<slug>.md` | `uxlab/recipes/inspo`, `layout-and-flows`, `ux-research` |
| `build` | Implementation | Step 4 and the mode notes. A T2 Build or Redesign reaches the user only after `references/direction.md` stage 6 (critique) | `uxlab/recipes/from-design` when the user supplied the design; `uxlab/recipes/screen`, `component`, `form`, `nav`, `onboard`, `responsive`, `animate`; `fix` and `remix` for Polish |
| `harden` | Built, not yet reviewed | In order, skipping what the tier skips: `uxlab/harden/states`, `uxlab/harden/break`, `uxlab/harden/viewport`, `uxlab/harden/layout-shift`, `uxlab/harden/interrupt`, `uxlab/harden/change-review`, `uxlab/harden/reject` (T2 only). A first argument of `states`, `break`, `viewport`, `layout-shift`, `interrupt`, `review` or `reject` runs that one alone | The `better-*` owner of each break |
| `ship` | Before merge | Step 5 at the job's tier, ending in the verdict | `uxlab/recipes/qa` against a spec, `uxlab/recipes/grade` when `.uxlab/refs/board.json` exists, `uxlab/recipes/preflight` for a launch |

The tier sets how much runs: T0 is `build` alone with the gate's one line; T1 is `build`, `harden` with `break`, `layout-shift` and `review`, then `ship`; T2 is every stage from `plan`, and the job closes with `references/direction.md` stage 7 (learn). Without a command, read the request, place it in a stage and say which.

UXLab coordinates each screen. After feature planning, carry the agreed task, persona and constraints into the brief. Pass the approved brief to implementation. Use the same contract, states and evidence through `build`, `harden` and `ship`. Each specialist hands the changed surface and any open findings to the next. Read the bundled Interfaces files relative to this skill in both Codex and Claude Code. No separate installation is required.

For a T2 build, improvement or audit, open **One report** in `uxlab/gate` before collecting findings. Each stage contributes evidence to that report. The gate owns the final verdict. Apply T0 and T1 scope even when several specialists could help. A read-only review leaves the project and stage state untouched.

A stage is done when its completion line below holds. For work that permits edits, set `stage` for the feature in `.uxlab/state.json`, creating the file if needed:

```json
{ "contract": ".uxlab/contract.md", "features": { "<slug>": { "stage": "harden", "tier": "T2", "updated": "2026-11-02" } } }
```

### Where you are

Read `.uxlab/state.json`. No file or contract: `init`. Otherwise name the stage after the feature's recorded one, in one line with its command; several open features get one line each. A finished `ship` closes the feature. Nothing open: ask what comes next.

## Precedence

WCAG 2.2 AA is a floor under everything: no repo document or skill lowers it (a PRODUCT.md that names WCAG 2.1 is out of date, not a waiver). Only the user can waive a finding, and the report quotes the waiver.

Above that floor, when sources disagree, the earlier one wins:

1. The user's words in this request.
2. The repo: tokens and components in code (what ships), then DESIGN.md (visual intent) and PRODUCT.md (product truth, voice, roles). When code and DESIGN.md disagree, say so; never restyle silently to match either. A deviation counts as accepted only when DESIGN.md's decision log records it or the user confirms it; notes elsewhere (review packets, PR comments) get flagged, not obeyed.
3. The house rules below.
4. This skill's references.
5. Opinions built into recipes and specialist skills (Pencil's 44px everywhere, frontend-design's "aesthetic risk"). Waive them where they collide with 1–3 (`references/toolchain.md`).

Every product screen is an *operate* surface: familiar patterns, one component vocabulary, density matched to the persona, brand in the details. A screen extends the existing system; a per-screen visual world, concept roll or new theme is out. At most one signature move, approved product-wide in DESIGN.md.

The system fixes the vocabulary, never the composition. What leads, how the screen divides, its density and its rhythm are open on every T2 Build and Redesign without a supplied design, where the user is asked how many variations they want and each variation is bold, and `references/direction.md` decides them against real screens. When the weak part is the system itself (type scale, palette, radius, elevation), the direction names the change and it lands product-wide through System mode.

## Step 1: read the job

Classify the request, then write one line before working:
`Leitura: <modo> · <tier> · <superfície> para <persona> · <app/repo> · <stack>`

| Mode | The ask | Edits code |
|---|---|---|
| Build | New screen, flow or component | Yes |
| Change | Modify an existing screen or component | Yes |
| Polish | Quality pass on what exists, same concept | Yes |
| Redesign | The concept is weak: "redesenhar", "refazer", or a capture that shows it | Yes |
| Review | Critique, audit, "o que está ruim aqui" | No, unless asked |
| System | Tokens, shared UI primitives, DESIGN.md | Yes |
| Explore | Compare options for one component or directions for a screen | Isolated prototype until the user picks |

"Melhorar", "está fraco" or "deixa mais bonito" alone name neither Polish nor Redesign: they run `improve`, whose first step reads it from a capture (`references/direction.md` stage 1). Redesign is always T2.

Tiers: **T0** trivial (copy tweak, token rename, no layout or state change) · **T1** one component, no new flow · **T2** a screen, a flow, or a shared design-system component.

Name the persona with the product's own roles (PRODUCT.md or the app's permission roles: gestor, vendedor, atendente…) and map each onto a house posture below.

Done when the line is written. When the target or persona is ambiguous and would change the result, ask one question; otherwise choose and state the choice.

## Step 2: ground in the repo

Read before designing:
- DESIGN.md (app folder, repo root, `docs/`), PRODUCT.md.
- Product facts: roles, voice and glossary from PRODUCT.md; the UI locale from `<html lang>`, the i18n config or existing strings; the channels the product reaches people on (WhatsApp, e-mail, a portal). Without a PRODUCT.md, infer them from the README, routes and permissions, and mark them as assumed in the contract.
- The token file named by `components.json` → `tailwind.css` (in monorepos usually the shared UI package's stylesheet, e.g. `packages/ui/src/styles/globals.css`, plus the partials it imports); in a Tailwind v3 app, the CSS entry and `tailwind.config.*`.
- `components.json` of the target app: style (`base-*` means Base UI and the `render` prop; `default`, `new-york`, `radix-*` mean Radix and `asChild`), `iconLibrary`, registries, aliases. A monorepo may hold several; pick the target's.
- The component inventory of the shared UI package (`packages/ui`, `src/components/ui`) and the nearest sibling screen that solves a similar job.
- Stack facts from `package.json`: Tailwind 3 or 4, `motion` or `framer-motion`, `sonner`, TanStack Router/Table/Virtual/Form, `@xyflow/react`, `recharts`.
- A Pencil SourceOfTruth frame only when the user points at one.

Done when you can write the **contract** in at most 10 lines: source-of-truth files, components to reuse, the scale and tokens in use, persona and density, locale and channels, stack facts, and conflicts found (e.g. "DESIGN.md says 12px floor; code ships 10px labels"). Without a DESIGN.md, work from the house rules and references, and offer to draft one from the code afterwards; without a PRODUCT.md, offer the same.

## Step 3: shape (T2 Build, Redesign, Change and Explore; skip for T0 and T1)

Review mode skips the brief but still builds the **state inventory** from the code (every state the screen can reach, with the condition that triggers it); it becomes the gate's G0 matrix.

Write a short brief:
- **Job**: what the user came to do here (that gets the emphasis) and how success shows ("acha uma conversa sem resposta em menos de 10 s").
- **Persona → density** (house table below).
- **Central actions**, the ones repeated on every ticket or record: always visible, never behind a menu. What can wait goes to a collapse, a menu or a sub-screen.
- **States** the screen can reach: loading, empty (first use, no results, cleared, no permission), error, partial failure, offline, success, permission-limited, long content, 0 / 1 / many.
- **Feedback** per latency band; every irreversible action with its confirmation.
- **Responsive intent**: what stacks, collapses, scrolls or stays.
- **Copy draft** in the UI's language for the title, the primary action, the empty state and the errors.
- **Visual thesis** (T2 Build and Redesign): what leads, the structure, the density, the borrowed traits and what the system lacks, from `references/direction.md` stage 5.

Done when every listed state maps to a real data or permission condition. A T2 Build or Redesign waits for the user's approval of the brief with its thesis; other jobs show the brief and proceed.

## Step 4: build

Load the references the job touches (load map below), then apply these everywhere:
- Reuse before creating: existing component → composition → variant → token → new `cva` variant → wrapper. Extending the shared UI package needs a stated reason.
- Semantic tokens only. Feature code carries no raw hex, palette classes, arbitrary px or off-scale spacing.
- Every interactive element ships default, hover, focus-visible, active and disabled, plus invalid, loading and selected where they occur. Every data view ships loading, empty and error.
- Content is real or clearly synthetic, at realistic lengths. No lorem ipsum, "João da Silva" or invented metrics.
- Mechanics belong to specialists (shadcn CLI and composition, Tailwind v4 wiring, React Flow, Pencil MCP, Sonner API), routed per `references/toolchain.md`, which also says what to do in OpenCode, Codex or Pi when a specialist is missing.

Done when the brief's state matrix is implemented, the screen renders without console errors and, for a T2 Build or Redesign, the critique in `references/direction.md` stage 6 has run.

## Step 5: verify

Run the gate in `references/gate.md` at the job's tier. Carry forward checks on the current render and rerun anything invalidated by edits. The gate sets one two-round limit for fixes across the job. Audit and review stay read-only.

Done when the gate's completion criterion holds, or the report lists what remains with severity and what could not be verified.

## House rules

**Personas decide density.**

| Posture | Roles it covers (examples) | Use | Density |
|---|---|---|---|
| Operator | atendente, vendedor, support agent, back-office clerk | All day, queue, keyboard, expert | Dense and fast. Central actions always visible, shortcuts, zero extra clicks |
| Admin | dono, gestor, workspace admin | Configures and reads reports, occasional | Progressive disclosure, good defaults, help in context |
| End customer | whoever the product reaches for its client: a chat channel, a portal, a public form | Once or rarely, untrained; may not know it is automated | Zero friction, one question at a time |

Before drawing: What did the user come to do here? That gets the emphasis. Who is it, expert operator or occasional admin? That sets the density. What can wait? That goes to a collapse, a menu or a sub-screen. There is no numeric cap on actions or scroll; "central" means the action the persona repeats on every record (on a ticket: responder, transferir, encerrar), and it never sits behind a menu.

**Empty states teach.** The title says what should be there; one line says what it is for; a primary CTA leaves the empty state; an optional secondary CTA leads to an example or template. Applies to flows, contacts, queue, dashboards without data, reports, integrations. A panel inside a dashboard grid gets a one-line empty state; the full-height version is for whole screens.

**Feedback by latency.**

| Wait | Response |
|---|---|
| < 100ms | Direct visual change |
| 100ms – 1s | Skeleton or inline spinner |
| 1 – 5s | Progress and a message |
| > 5s | Asynchronous notification |

- Sent messages, where the product sends them, show enviando, entregue, lido (icon plus accessible text).
- Autosaving editors (a flow builder) show a discreet "Salvo" in the header.
- API errors appear inline, in context, saying what to do. Never "Erro. Tente novamente."

**Error prevention.**
- Visual constraints: incompatible nodes cannot connect in the builder, and the attempt explains why.
- Smart defaults from the account or the browser: time zone, language, currency, business hours.
- Constrained formats (a phone number, a tax ID) validate live once complete; free fields validate on blur or submit; typing is never blocked.
- Reversible actions: act, then offer undo ("Desfazer") in a toast that persists or lasts at least 10s and pauses on hover and focus, with a second path (⌘Z, histórico, lixeira). No confirmation.
- Irreversible actions: a confirmation that names what will be lost. This is the only case for a confirmation.

**Inline onboarding.** Teach inside the real flow: example placeholders, a dismissible contextual tip shown once, a starter template, microcopy that names the action ("Publicar fluxo", not "Salvar"). No tour of 5 or more steps on first login; the only step allowed before the dashboard is an intent question of about 30 seconds.

**Restraint.** Data being read never moves for decoration. Persuasion stays out of the operator's loop: no fake scarcity, fake deadlines or public leaderboards (`references/growth-in-product.md`).

## Load map

| The job touches | Load |
|---|---|
| "Melhorar" with nothing more specific; a Polish of one whole screen | `references/improve.md` |
| How the screen should look: a new T2 screen, a redesign, "está fraco", options to choose from | `references/direction.md` |
| A design the user supplied: a Pencil frame, a Figma link, an image | `references/recipes/from-design.md` |
| Layout, spacing, type, colour, contrast, dark mode, icons, density | `references/visual.md` |
| Component states, overlays, loading / empty / error, destructive actions, toasts | `references/components.md` |
| Forms, validation, settings fields, local formats (Brazil: CPF, CNPJ, CEP, phone) | `references/forms.md` |
| Tables, lists, dashboards, KPIs, charts | `references/data.md` |
| Shell, navigation, URL state, shortcuts, permissions, settings, first run | `references/navigation.md` |
| Conversation inbox (atendimento, chat, WhatsApp), CRM pipeline, flow builder, contact record, long jobs | `references/surfaces.md` |
| Any animation or transition | `references/motion.md` |
| Accessibility (always for T2) | `references/accessibility.md` |
| UI copy in the product's language (pt-BR conventions included), number and date formats | `references/copy.md` |
| AI features: agent builders, AI inside a workflow, generation, suggestions | `references/ai-features.md` |
| Activation, upgrades and plan limits, cancellation, feature discipline | `references/growth-in-product.md` |
| Tokens, shared UI primitives, DESIGN.md, design-contract tests | `references/system.md` |
| Pencil, Superdesign, shadcn, Tailwind v4, React Flow, design-analysis, dataviz, Sonner, research skills, deep recipes | `references/toolchain.md` |
| Verification and review | `references/gate.md`, with `references/web-interface-guidelines.md` for the code check |
| Depth beyond these, by domain | `visual-design`, `design-systems`, `layout-and-flows`, `forms-and-content`, `motion`, `accessibility-i18n`, `data-viz`, `platforms-and-ai`, `references-and-sectors`, `ux-evaluation`, `ux-research` |

T1 work usually needs one or two of these; T2 loads whatever its brief touches. Paths are relative to this skill's directory. Files in `references/recipes/`, the domain skills and `vendor/` (listed in `toolchain.md`) are depth: where they disagree with these references, these win.

## Mode notes

- **Review**: no edits unless asked. Run the gate's review mode: verdict and method line, findings ranked P0–P3 with evidence, every P0 and P1 listed, a headline of the top 3–5, then an effort/reward triage.
- **Polish**: a whole screen runs the relay in `references/improve.md`; a named defect is fixed alone. Classify each drift (missing token, one-off component, conceptual mismatch, local defect) and fix it at the narrowest level. If the concept itself is wrong, say so and move to Redesign, which the user can turn back, rather than smuggling one in. A whole-app pass (weekly, or before a launch) runs in this order: `uxlab/harden/break` (worst-case data) → `uxlab/harden/viewport` (every width, then the phone) → `uxlab/harden/layout-shift` → an animation review (`references/motion.md`, Deeper by symptom) → `uxlab/harden/interrupt` → `vendor/emil-design-eng/` (Before / After / Why) → `taste` `refine` → `ship`.
- **Redesign**: the screen keeps its job and its data; its composition is open. Run `plan` in full. The current screen is captured first and stays in the picker as the baseline, and the result is shown as before and after against the wall.
- **Change**: touch only the named target and add no colour, font, radius, shadow or primitive the surface does not already own. When the system cannot express the request, ask, naming the exact addition and its job.
- **Explore**: for one component or a choice from its picker, follow **Component variants** in `uxlab/direction`. For a screen, use stage 4 there. A supplied design goes to `uxlab/recipes/from-design` unless the user asks to explore alternatives. Keep the product system fixed. Tools per `toolchain.md`: Superdesign only when the user asks for directions, a model comparison or a reference URL, Pencil for the chosen direction's source of truth. Never Pencil and Superdesign on the same screen at the same time.
- **System**: `references/system.md`.

## Output

Reply in the user's language. Open with the Leitura line, keep the contract and brief short, and end with the gate report from `references/gate.md`. Name every file created or changed.
