<!-- Component variants draws on jakubkrehel/skills, skills/variant (MIT). Adapted for uxlab's isolated prototypes, verification and handoff. See NOTICE. -->
# Direction

How a screen looks is a decision, and this reference makes it: before the build, from real screens, and again after the build, against those same screens. It runs for every T2 Build and every Redesign. T0 and T1 jobs, and every Change and Polish at any tier, skip it: they inherit the direction the screen already has. A design the user supplied (a Pencil frame, a Figma link, an image) is a direction already picked: skip stages 3 and 4, write the thesis from it, and build with `uxlab/recipes/from-design`.

The **wall** is 3 to 5 real product screens, captured this session, that the finished screen must stand next to. Everything here is judged against the wall, or against the supplied design when there is no wall, never against memory or a general idea of "clean".

You find, capture, propose and recommend. The user reacts to things they can see: a reading, a wall, directions, a result.

| # | Stage | Leaves behind | The user |
|---|---|---|---|
| 1 | Look | `.uxlab/refs/_before/`, the `Diagnóstico:` line | corrects the reading |
| 2 | Talk | the job, what is weak, what stays | answers, one question at a time |
| 3 | Wall | `.uxlab/refs/board.md`, `board.json` | swaps a reference or lets it stand |
| 4 | Directions | a prototype surface with named variants | picks, combines or rejects all |
| 5 | Thesis | `## Visual thesis` in `.uxlab/features/<slug>.md` | approves the brief |
| 6 | Critique | `.uxlab/refs/_build/critique-<date>.md` | sees before, after and the wall |
| 7 | Learn | rules in DESIGN.md's decision log | approves each rule |

Stages 1 to 5 belong to `plan`, stage 6 closes `build`, stage 7 closes the job.

## 1. Look

A screen that exists gets captured before anyone has an opinion about it:

```bash
PW=<uxlab plugin root>/scripts/pw.sh
$PW validate shots <url> --name <slug>-before --out .uxlab/refs/_before   # --auth .uxlab/auth.json behind a login
```

Read the screenshots, then write one line:

`Diagnóstico: <acabamento | conceito> · <the evidence, something the user can point at on the capture>`

- **Acabamento** (finish): the right thing leads and the structure serves the job; spacing, alignment, states, contrast or consistency are off. The job is Polish. Leave this reference. A user who asked for a redesign by name gets the reading in one line and the Redesign they asked for.
- **Conceito** (concept): the wrong thing leads, everything carries the same weight, the layout fights the task, or the density is wrong for the persona. The job is Redesign. Say so in one line and continue; the user's "não, só acabamento" turns it back into Polish.

"Melhorar", "está fraco", "deixa mais bonito" say nothing about which one it is; the capture does. A new screen has nothing to capture: capture the two existing screens closest to it, so the directions start from what the product already looks like.

Without a running app, read the code and mark the reading *inferred*.

**Done when** the line is written and names evidence the user can check.

## 2. Talk

One question at a time, and only a question whose answer changes what gets built and that neither the request nor the repo answers. Everything else is a proposal with its reason, which the user corrects. Build each question on their last answer; play each part back in their words before moving on.

Ground to cover, as conversation, never as a form: what the person came to this screen to do, what feels weak today in their own words, what must stay as it is, and what would make the result a failure even if it works.

**References are yours to find.** Search first. When a specific product would settle a choice, name it in a closed question: "O Linear serve de referência para a densidade desta lista?" The user's answer to that is a yes, a no, or another name.

**Done when** you can state the job, what is weak and what stays, and the user has confirmed or corrected that statement.

## 3. Wall

Dispatch the `scout` agent with the job statement (inline: `uxlab/recipes/inspo`). The source depends on what is connected:

| Available | Source for a product screen |
|---|---|
| A URL or product the user named | That, straight into capture, plus peers from its category |
| Mobbin MCP | `references-and-sectors/reference-intelligence`, file `reference-intelligence/mobbin-adapter.md` |
| Neither | Search the web for the category's leading products and capture their public pages that show the real interface at full size: product pages, docs, changelogs, public demos, templates |

8 to 12 candidates, then keep 3 to 5 **yourself**, as a spread: one for what leads, one for density, one for the detail that gives the product its character. Capture them in one call (`$PW capture`, or `scripts/capture.sh`) and look at the screenshots before reading the numbers. The `art-director` agent turns them into `board.md` and `board.json` (inline: `references-and-sectors/reference-intelligence`, file `reference-intelligence/board-synthesis.md`).

Show the wall: each kept reference with the one trait it lends, what was dropped and why, and the direction in three lines. Then go on. The user swaps a reference when they disagree; saying nothing lets it stand.

A capture that hits a login wall, a consent wall or a dead page is reported by name and dropped. With fewer than two references left, the direction is **uncalibrated**: say so here, in the thesis and in the gate report, and grade stage 6 on the scoring framework alone.

The wall shows how the references look. For how they behave and why, follow `vendor/ui-research/SKILL.upstream.md` on the same job, with its mix of sources: two or three products known for this, one from somewhere else with the same problem (a native app, the OS, a physical object), one open-source implementation, and the accessibility pattern. Use each one through its list (before and after, states, input, motion, words, what is missing) and sort what you find into *everyone does it*, *they're split* and *only one does it*. Every finding says how you know it: measured, read in source, documented, or seen in a screenshot; memory says where to look, never what was seen. Save the findings table to `.uxlab/refs/research.md`. When the trait a reference lends is an effect (a gradient, a frosted layer, an entrance), read how it was built with `uxlab/recipes/effect` before it enters the thesis.

The three piles feed stage 4: a convention is what a bold variation breaks, with its reason in one sentence; a split names the axis variations differ on; the outsider's idea is where the furthest variation starts.

**Done when** `board.json` and `research.md` exist and the wall has been shown with its source.

## Component variants

Use this branch when the user wants to compare one piece of UI, including a shared component. A request to refine an existing picker resumes that picker. A routine change, an exact implementation or an audit skips exploration. For a whole screen use stage 4 below. Never nest two pickers.

1. Read `vendor/variant/SKILL.upstream.md` and `vendor/variant/picker.md` as references. Work inside UXLab so this works with the plugin alone. If several components could be the target, settle which one first. For an existing choice, go to step 4.
2. Keep the contract, surrounding UI, data, states and widths constant. Name one axis and the position of each option. For example, compare the density of a conversation row with the same long name, unread count and timestamp. Default to three distinct options or use the user's count. Respect a request to skip variants.
3. Render one option at a time at actual size in an isolated copy of the host view. Use the picker spec, preserving unrelated URL parameters and control keystrokes. Without a host, use a self-contained preview. Check keyboard, focus, long content and the gate's severity floor on each option at 390 and 1440 with `scripts/pw.sh`. Drop or fix a failing option. Label any untested sketches. Give the links, axis, tradeoffs and evidence. **Wait for the user's choice.** Retain the picker during refinements.
4. Resolve the choice by name or the active `__variant` when unambiguous. Record the choice and reason in the brief. Keep the selected design or a stand-alone capture for handoff. On cancellation, skip selection and proceed to cleanup.
5. Remove only this exploration's temporary files, picker, imports, listeners and URL handling. Check the diff. Stop here for cancellation or comparison only. For implementation, resume with just the chosen version, preserving approvals, tier and System mode for shared changes. Exercise it without `__variant` before `harden` and `ship`.

## 4. Directions

For a single component use **Component variants** above. For a screen, ask **"Quer variações desta tela? Quantas?"** through the question tool when available, offering 3 (recommended), 2, 5, and none. A request that already gave the number skips the question. *None* builds the one direction you would recommend, stated in two lines first, and goes on to the thesis.

That many directions, rendered, with the same real data at the same size, behind a picker: follow `vendor/prototype-picker/SKILL.upstream.md` and copy its `PICKER.md` as written. The prototype surface is isolated; production code stays untouched until the pick.

- Each direction moves on a **named axis**: what leads, how the screen divides into work areas, density, the navigation model. Three colour treatments of one layout are one direction.
- Names say the idea ("Fila primeiro", "Painel denso", "Uma coluna"), never A, B, C.
- In a Redesign, the current screen sits in the picker as the first entry.
- Variations are **bold**: each one breaks a convention the category takes for granted, one that `research.md` lists under *everyone does it*, and says which ("settings as one searchable page instead of tabs", "the table becomes a timeline", "the form is a conversation"). Start from the job and the wall's best trait, never from the current layout. A variation that could be described as "the current screen, tidier" is cut and replaced.
- The safe version is the baseline, never a variation: the current screen in a Redesign, the conventional layout for a new screen. It sits first in the picker so every variation is judged against it.
- Bold in composition, structure, density, interaction model and emphasis. A variation that needs something the system lacks (a type size, a surface, a motion) uses it and names it as a system addition. Accessibility, the repo's tokens for everything else, and real worst-case data hold in every variation.
- At least one variation goes further than you expect the user to accept, labelled as such: it is there to show where the edge is.
- Before drawing, read `vendor/emil-design-eng/SKILL.upstream.md` (Component Building Principles) and `references/visual.md`; each direction states which principle its lead rests on.
- Every direction is one you would defend shipping, on the repo's tokens, with long names, empty fields and real counts in the data.

Recommend one and tie the reason to the job. Give each a line: when it wins, what it costs. **Stop: the user picks, combines ("a fila do primeiro com o cabeçalho do terceiro") or rejects all three.** A rejection is a new round diverging around what they reacted to, not three more of the same.

No dev server: one self-contained HTML file. No browser at all: text sketches, marked as sketches. A design tool the repo already uses (`toolchain.md`) may hold the directions instead of code.

**Done when** the user has picked and the prototype surface is deleted, or kept at their request.

## 5. Thesis

Write this block into `.uxlab/features/<slug>.md`, creating the file; Step 3 of the hub writes the rest of the brief around it:

```markdown
## Visual thesis
- Leads: <the one element that takes the emphasis, and what recedes for it>
- Structure: <how the screen divides; what stays fixed and what scrolls>
- Density: <persona posture → row height and type step>
- Borrowed: <trait> from <reference slug>; one per reference at most
- Signature: <the one move, or none>
- System: <each token or component the direction needs and the system lacks, or none>
- Rejected: <what the directions and the wall ruled out, with the reason>
```

Every `System:` entry is a product-wide change: it goes through System mode and DESIGN.md's decision log before any screen uses it.

The brief with its thesis is the design document. When the feature continues into an implementation plan, the planner receives this file.

**Done when** every line is filled and the user approved the brief.

## 6. Critique

Before the user sees the build, it goes on the wall. With a supplied design there is no wall and the design is not up for improvement: the comparison in `uxlab/recipes/from-design` replaces this whole stage, its completion line included.

1. Capture the build with the same script the references used: `$PW capture <url> --out .uxlab/refs/_build`.
2. Use the `critic` agent when delegation is enabled, otherwise `uxlab/recipes/grade` inline. Supply the plugin root, current build capture and brief. Record the scores, deltas and routed fixes as evidence for `uxlab/gate`. Skip the comparison when the wall is uncalibrated.
3. Read the thesis against the render, line by line: does the element named in `Leads:` win the first glance at 1440 and at 390; is each borrowed trait visible; did anything in `Rejected:` come back.
4. Run `uxlab/improve` **lenses 3–6 only** on this build. Reuse any lens already completed on the same render. Resume here with its findings.
5. Use the shared fix loop in `uxlab/gate`. Capture again and recheck the affected scores when the render changes. A direction problem goes back to stage 4 with the user.

Pass the before and after captures, best reference, score deltas and remaining gaps to the single gate report. Continue to `harden` and `ship` once the build is ready. The wall score alone cannot clear the gate.

**Done when** the verdict is *clears the wall*, or the report lists every remaining gap with its severity.

## 7. Learn

Each correction the user made during the job is taste the next session lacks. Follow `vendor/learn-taste/SKILL.upstream.md`: collect the corrections, generalise each to the narrowest rule that would have prevented it on a different component, propose them with their why, and write the approved ones to DESIGN.md's decision log, as a check where code can catch the violation.

**Done when** every correction is a written rule, a check, or skipped with its reason.
