# uxlab

UX/UI for web products as one sequence of stages, from reading a repo to the verdict before merge. Each stage grounds in your code and design system; `ship` ends in a verification gate whose checks run in a real browser through Playwright.

uxlab is one part of a design kit. The kit, and how its parts hand work to each other, is described in [abnersiqueira/skills](https://github.com/abnersiqueira/skills#how-to-use-the-kit).

## Install

### Claude Code

```text
/plugin marketplace add abnersiqueira/uxlab
/plugin install uxlab@uxlab
```

Update later with `/plugin marketplace update uxlab`, then `/plugin update uxlab@uxlab`.

### Codex

Install the plugin at user scope once. Use the GitHub repository or a local release folder as the marketplace source.

```sh
codex plugin marketplace add abnersiqueira/uxlab
codex plugin add uxlab@uxlab
```

Ask for UXLab by name or describe the task. The hub can run the specialist steps inline. The optional Codex agent definitions come from `skillsctl`.

### OpenCode and Pi

These agents get uxlab through `skillsctl` in [abnersiqueira/skills](https://github.com/abnersiqueira/skills#install), which links the hub into each agent's skill folder. Clone uxlab to `~/Documents/github/uxlab` first.

### The browser tools

Every browser check goes through `scripts/pw.sh`. It needs Node.js 18+. The first run installs `playwright-core` and `axe-core` into `~/.cache/uxlab/tools` and downloads `chrome-headless-shell` (`CHROME_PATH` points at another Chromium instead). Google Chrome is only needed for `login` and `--headed`; nothing is ever added to your project's `package.json`. To install ahead of time:

```sh
<uxlab>/scripts/pw.sh setup
```

`<uxlab>` is the plugin folder (`~/.claude/plugins/cache/uxlab/uxlab/<version>`) or your clone. The before/after video of the layout-shift check also needs `ffmpeg` on `PATH` (`brew install ffmpeg`).

## Use

| Stage | When |
|---|---|
| `/uxlab:init` | Once per repo: reads the design system and records the contract. With no system yet, it locks a visual style first |
| `/uxlab:improve` | "Melhorar" a screen: six lenses in turn (clarity, patterns, hierarchy, words and states, motion, access), each fixing before the next |
| `/uxlab:audit` | An existing screen or repo: severity-ranked findings, no edits |
| `/uxlab:plan` | Before each feature or redesign: the visual direction (references found and captured by the agent, three directions to pick from), then names, flow, surface, states, words |
| `/uxlab:build` | Create or change a screen or component. Polish mode runs the whole-app pass |
| `/uxlab:harden` | Render every state, stress the worst cases, sweep every width, remove layout shift, review the diff, try to reject it |
| `/uxlab:ship` | The gate and its verdict before merge |
| `/uxlab:next` | Says which stage comes next, from `.uxlab/state.json` |

With a design in hand (a Pencil frame, a Figma link, an image), `/uxlab:build` maps it onto your tokens and compares the result against it, skipping the search for a direction.

You can also just ask; the `uxlab` skill places the request in a stage. The job's tier decides how many stages run: a one-component change runs `build`, `harden` and `ship`; a new feature runs every stage from `plan`.

### Working with Interfaces

Both clients read the same bundled references. A product screen uses the design system, the brief and the user's chosen direction through implementation and verification.

- **“Compare três variações do cartão de contato.”** UXLab varies one aspect at a time in an isolated picker. Pick a version or request another round. Implementation keeps the choice and removes the picker. A whole screen uses the existing screen direction process.
- **“Melhore a caixa de entrada.”** The lenses hand off the updated UI and evidence. UXLab combines the critic's findings with accessibility, layout, writing, typography, colors, UI and motion checks. Each root cause appears once. Every affected check needs a passing rerun to close it.
- **“Audite a tela sem editar.”** The gate reports only what the available evidence supports and leaves project files untouched.

T2 edits carry observations between stages in `.uxlab/features/<slug>.findings.json`. The gate reference documents the format. Use `node <uxlab>/skills/uxlab/scripts/findings.cjs < <file>` to inspect the grouped findings. A partial check stays visible in the report.

### Lock a style before the first screen

With no design system, `init` and `recipes/style` end by locking a closed vocabulary into DESIGN.md, chosen from `visual-design/style-archetypes`: 62 archetypes in 8 families (brutalist, elegant, gradient and light, minimal and Swiss, technical, photographic editorial, illustrated and playful, product showcase). The pick fixes four font roles, the palette roles, two or three radii, one soft shadow and one image treatment, so every later screen draws from the same set.

### Harden

```text
/uxlab:harden                 states → break → viewport → layout-shift → interrupt → change-review → reject
/uxlab:harden states          every state of the screen, rendered
/uxlab:harden break           one component under worst-case content, on a page of its own
/uxlab:harden viewport        every width from 320 to 1920, and what runs past the edge
/uxlab:harden layout-shift    every route at phone and desktop width, throttled, before/after video
/uxlab:harden interrupt       every animation in the change, interrupted halfway
/uxlab:harden review          what the diff made worse
/uxlab:harden reject          before and after on every surface the change reaches: kept, shrunk or reverted
```

### Polish an existing app

`/uxlab:build` in Polish mode, weekly or before a launch: worst-case data, every width and the phone, layout shift, a read-only animation review (`improve-animations review`), interruption testing (`improve-animations interrupt`), the details pass (`emil-design-eng`), `taste refine`, then `/uxlab:ship`.

## Validation

The gate's evidence comes from `pw.sh`, a clean Chrome context per width and colour scheme (never your own profile). From the project root, with the dev server running:

```sh
PW=<uxlab>/scripts/pw.sh
$PW validate shots    http://localhost:3000/inbox --wait main --name inbox   # 1440 and 390, light and dark, full page
$PW validate sweep    http://localhost:3000/inbox                            # 320 to 1920: what runs past the edge, and at which widths
$PW validate keys     http://localhost:3000/inbox                            # focus order, visible focus indicator
$PW validate a11y     http://localhost:3000/inbox                            # axe WCAG 2.2 A/AA + accessibility tree
$PW validate contrast http://localhost:3000/inbox                            # rendered text contrast, alpha composited
$PW shifts run shifts.config.cjs before                                      # layout shift (Emil Kowalski's recorder)
```

| Option | Use |
|---|---|
| `--widths 1440x900,768x1024,390x844` | Other viewports; under 600px is emulated as a phone |
| `--schemes light,dark` | Colour schemes, through `prefers-color-scheme` |
| `--theme-class dark` | Also toggle a class on `<html>`, for class-based themes |
| `--reduced-motion` | Emulate `prefers-reduced-motion: reduce` |
| `--name empty-inbox` | File name per state you reach |
| `--click "text=Menu"` | Click first, to reach a menu, a dialog or a tab |
| `--at 900,1100` | Extra widths for `sweep`, for breakpoints that live in JavaScript |
| `--auth .uxlab/auth.json` | A signed-in session saved once with `$PW validate login <url>` (keep it out of git) |
| `--out <folder>` | Output folder (default `.uxlab/validate`) |
| `--headed` | Show the browser |

Without Node or Chrome the gate falls back to code-only mode and lists what it could not verify.

## Reference capture

`scripts/capture.sh` captures live sites in a clean headless Chrome: desktop and phone screenshots at scroll steps (real wheel input, so smooth-scroll sites move) and a measured design DNA (type, colour, spacing, grid, radius, motion stack) in `dna.json`. The `scout` and `critic` agents and `recipes/inspo` use it.

```sh
<uxlab>/scripts/capture.sh https://example.com --out .uxlab/refs
<uxlab>/scripts/capture.sh --from .uxlab/refs/awwwards.json --pick slug-a,slug-b
```

## What is inside

- 13 skills: the `uxlab` hub, `ux-pass`, and 11 domain skills (visual design, layout and flows, forms and content, accessibility, data viz, design systems, motion, platforms and AI, references and sectors, UX evaluation, UX research).
- 8 commands, the stages above.
- 4 agents: `scout` (sources real references), `art-director` (turns them into a reference board), `critic` (grades a build against it), `ux-architect` (flows from real app patterns).
- 23 recipes in `skills/uxlab/references/recipes/`, and pinned upstream skills in `skills/uxlab/vendor/` kept current by `skillsctl sync`.
- Project state and decisions live in `.uxlab/` in your repo.

## Provenance and license

Apache-2.0. uxlab combines and modifies [Sumi](https://github.com/phazurlabs/sumi) (Apache-2.0, Phazur Labs), parts of [bama](https://github.com/daveebbelaar/bama) (MIT, Dave Ebbelaar), [Jakub Krehel's skills](https://github.com/jakubkrehel/skills) (MIT) and [Emil Kowalski's skills](https://github.com/emilkowalski/skills) (MIT). The style archetypes carry over token values from pen.dev's built-in styles as data, with the prose written for uxlab. See `NOTICE` for what changed. uxlab is not affiliated with any of these projects.
