<!-- Coverage and grouping adapted from jakubkrehel/skills, better-interface (MIT). UXLab retains its gate and severity scale. See NOTICE. -->
# Verification gate and review mode

One gate replaces the old chain (critique + heuristics, audit + WCAG, web-interface-guidelines, anti-slop + craft). Checks run from objective to subjective, because a broken layout makes hierarchy judgements meaningless. One severity scale, one report.

## Tiers

| Tier | When | Checks |
|---|---|---|
| T0 trivial | Copy tweak or token rename, no layout or state change | Skip; report one line: "Gate: pulado (trivial — <motivo>)" |
| T1 component | One component changed, no new flow | G0, G1, G2 (1440 and 390, changed states only), G3 on that component, G6 |
| T2 screen | New or changed screen, flow or shared DS component | G0–G7, plus G8 when AI features are involved |
| Review | The user asked for critique or audit | Every check the evidence allows; no code edits unless asked |

## One report

Start with the brief, contract and scope. Keep one set of findings through the lenses, critic or supplied-design comparison, hardening and final checks. Use `vendor/better-interface/SKILL.upstream.md` sections 4–5 for ownership and evidence and `vendor/better-interface/review-format.md` for coverage. UXLab owns ordering, severity, limits and the verdict. Read these references directly. Never launch a second review or restart a completed stage.

For a T2 screen or full audit, account for accessibility, layout, writing, typography, colors, UI and motion. For each, read its bundled `better-*` checklist and cite the evidence inspected, findings or reason it remains unverified. Open the relevant detail when needed, including `vendor/better-accessibility/forms.md` for invalid focus, `vendor/better-layout/spacing-and-adaptivity.md` for narrow tables, and `vendor/better-typography/wrapping-and-punctuation.md` for text measure. Reuse current evidence. For targeted work keep only applicable domains and checks.

### Combine findings

Give one root cause a stable ID, one owner and one fix. Record a row per affected location or check. Include the source, observed symptom and its evidence. Keep distinct causes separate even in the same file. Use **Severity** below for each observation, including the floor. Scores and specialist rankings inform the evidence only.

For T2 edits keep the rows in `.uxlab/features/<slug>.findings.json` for the current brief. Reuse the file across stages of the same change only. Start with `[]` for a new change. Keep sensitive data out. Example of a single observation after a rerun:

```json
[
  {
    "cause": "close-name",
    "owner": "better-accessibility",
    "source": "G4",
    "severity": "P1",
    "evidence": "Dialog.tsx:42, unnamed close button in before/390.aria.yml",
    "fix": "Give the icon button a localized accessible name",
    "recheck": { "passed": true, "evidence": "after/390.aria.yml, button Fechar" }
  }
]
```

Omit `recheck` until the check runs again. For every affected row, replace stale results with the latest rerun, or remove `recheck` if blocked. Keep the failure reason. Before fixes and before reporting, run:

```sh
node "$UX/scripts/findings.cjs" < ".uxlab/features/$slug.findings.json"
```

Use the skill folder for `UX` and the feature identifier for `slug`. The command groups by cause, retains all evidence and takes the highest severity. Resolve conflicting owners or fixes at the underlying rule, then retry. A group stays open until every observation has a passing rerun. A user waiver stays separate and quoted. If the command cannot run, apply the same rules manually and disclose the gap.

For T1, targeted work or a read-only review, merge inline using the same rules. Reviews skip the fix loop and leave project files untouched. A change-only review keeps its own scope and classification from `uxlab/harden/change-review`.

## Evidence modes

| Mode | Available checks |
|---|---|
| App: dev server running, `pw.sh` opens it | All |
| Code only | G1, plus G6 and G7 from source; G2–G5 listed as "Não verificado" |
| Design file (Pencil frames, Superdesign drafts) | G2, G5, G6, G7 on renders; implementation parts of G3 and G4 are N/A |
| Existing captures (screenshots the user shared or saved in the repo) | Count for the matrix cells they show when they are newer than the files they depict; cite path and date |

Start the dev server yourself when the repo documents how (package.json scripts, README); if it needs secrets or a login you do not have, ask once, then fall back to code-only mode and say so. When `pw.sh` cannot launch Chrome (the `chrome-headless-shell` download failed: set `CHROME_PATH`; no Node: install Node 18+), switch to code-only mode and tell the user which checks that leaves unverified.

## Checks

| # | Check | Evidence | Pass when |
|---|---|---|---|
| G0 | Scope | Changed files (`git diff --name-only`), affected routes, the brief's state matrix, the contract from Step 2. In review mode: the screen's files and routes, and the state inventory from Step 3 | A matrix of route × state × viewport × theme is written down |
| G1 | Code scan | `scripts/ui-scan.sh` (on the diff, or on the screen's paths in review mode), a pass of `web-interface-guidelines.md` over the same files, token check (no raw hex, palette classes, raw white/black, arbitrary px, off-scale spacing, foreign fonts). At T2 and in review mode, also the **Before you finish** table of each `vendor/better-<name>/SKILL.upstream.md` whose domain the files touch | Every `fix` hit fixed or justified, every `check` hit read |
| G2 | Render | A screenshot per matrix cell; the width sweep at T2; zero console errors | No clipping, overlap, horizontal overflow, broken wraps or clipped overlays; the primary action is visible at every viewport; long-content and empty variants render; dark theme checked if supported |
| G3 | Interaction | A keyboard walk log of the primary task (key → result) | Tab order follows the visual order; focus visible everywhere; Enter/Space activate; Esc closes overlays and focus returns; modals trap focus; drags have alternatives; invalid submit shows inline errors and focuses the first; unsaved-changes guard; destructive actions confirm or undo; reload restores URL state; animations can be interrupted |
| G4 | Accessibility measurement | Accessibility tree; contrast numbers (`scripts/token-contrast.mjs` + the in-page check); 200% zoom and 320px shots; reduced-motion emulation | Zero AA failures on changed screens (`accessibility.md`); screen-reader pass done or listed as not verified |
| G5 | Clarity and heuristics | G2 shots and the G3 log | 3-second test (purpose, location, primary action, next step) passes; squint test; one primary action; reduction pass: every element names what gets harder without it, and the ones that name nothing were removed, merged or quieted; the heuristic lens below raises no P0 or P1 |
| G6 | System, craft and motion | Shots and code | DS components and tokens used; one component vocabulary; grouping, elevation, radius and type per `visual.md`; motion per `motion.md` checklist; no product AI tells unless DESIGN.md defines them |
| G7 | Copy and locale | Strings in the diff plus the shots | `copy.md` patterns: verb + object labels, button and toast verbs match, error / empty / confirmation structure, sentence case, Intl formats in the UI's locale, "…", no invented data |
| G8 | AI features | Shots plus the flow | `ai-features.md` checklist items that apply are present or logged |

Heuristic lens for G5 (report only the ones with issues): H1 visibility of system status · H2 match with the user's language · H3 user control (undo, cancel, exit) · H4 consistency · H5 error prevention · H6 recognition over recall · H7 efficiency for experts (shortcuts, bulk actions) · H8 minimalist design · H9 error recovery · H10 help in context. Quick tests: squint, 3-second first look, subtraction (remove an element; if nothing important breaks, it goes), memory (is the user carrying information the screen could show?).

## Commands

`$UX` is this skill's directory, shown when the skill loads. Set it once (`UX=<that path>`).

Static scan of changed UI files (or pass paths):
```sh
"$UX/scripts/ui-scan.sh"            # changed vs HEAD
"$UX/scripts/ui-scan.sh" --base origin/main
```

Token contrast, both themes (add Tailwind's `theme.css` from node_modules when tokens reference its palette):
```sh
node "$UX/scripts/token-contrast.mjs" packages/ui/src/styles/*.css
```
Auto pairs tagged `text-conv` exist only by shadcn naming: grep how the pair is really rendered before fixing it. Add the pairs the screen actually renders with `--pair fg:bg[:min]`; a side can be a literal or carry alpha and a surface beneath, e.g. `--pair white:destructive --pair muted-foreground:muted/40@card`.

Every browser check runs through `"$UX/../../scripts/pw.sh"` (set `PW` to it): Playwright with `chrome-headless-shell`, a clean context per width and colour scheme, tools in `~/.cache/uxlab/tools` and nothing added to the project. The first run installs them; `pw.sh setup` does it ahead of time. Save output under the session scratchpad with `--out`.

```sh
$PW validate shots    http://localhost:3000/inbox --wait main --name inbox --out <scratchpad>/shots   # G2: 1440 and 390, light and dark, full page
$PW validate sweep    http://localhost:3000/inbox --wait main                                         # G2 at T2: 320 to 1920 and both sides of each breakpoint, names what runs past the edge
$PW validate keys     http://localhost:3000/inbox --wait main                                         # G3: focus order and a visible focus indicator
$PW validate a11y     http://localhost:3000/inbox --wait main                                         # G4: axe WCAG 2.2 A/AA per scheme, plus the accessibility tree (.aria.yml)
$PW validate contrast http://localhost:3000/inbox --wait main                                         # G4: rendered text contrast, alpha composited; ignores images and gradients, verify hits by eye
```

- Themes toggled by a class instead of the OS: add `--theme-class dark`. Reduced motion: `--reduced-motion`. Other sizes: `--widths 1440x900,768x1024,390x844`.
- Behind a login: `$PW validate login http://localhost:3000` once (you sign in by hand in the window it opens), then pass `--auth .uxlab/auth.json` to every check. Keep that file out of git.
- Reach other states (empty, error, loading) through real data, query params, or the app's mocks, and a menu, dialog or tab with `--click "text=Menu"`, one `--name` per state; list any state you could not reach.
- axe's `incomplete` list and the contrast hits are leads, not verdicts: confirm each on the screenshot.

## Fix loop

One round covers a pass through the applicable stages and verification of its fixes. A lens, the critic and a later stage share the same two rounds. Review and audit skip this loop.

1. Fix every in-scope P0 and P1. Route shared changes through System mode. When more than one fix would work, take the first that does: **delete** (the separator a gap already makes, the ARIA a native element carries), **use the platform** (native element, the primitive), **reuse** (a token, step or component the repo has), **correct the value**, and only then **add**. Code that adds what a deletion would solve is itself a finding. Motion has its own order in `motion.md`.
2. Rerun the affected checks and capture after-shots of each fix.
3. Record the latest result for each affected state, consumer, viewport and theme. Check for regressions in earlier lenses. Only repeat affected checks in round two.
4. Stop after two rounds. Whatever remains goes in the report with its severity; a user's screenshot outranks any capture you staged.

## Severity

| Level | Meaning |
|---|---|
| **P0** | The task cannot be completed; a console error breaks rendering; an irreversible action runs without confirmation or undo; a WCAG A/AA failure on the primary path (keyboard-unreachable control, unnamed primary control, body text below 4.5:1, invisible focus); the primary action is clipped or hidden at a supported viewport |
| **P1** | An AA failure on a secondary path; a reachable state is missing (loading, empty, error); a visible design-system violation (a deviation recorded in DESIGN.md or confirmed by the user is not one; one justified only outside DESIGN.md is P2 and flagged); competing primary actions or unclear hierarchy; overflow or truncation with realistic data; a label promising a different outcome |
| **P2** | Inconsistency or polish (off-scale spacing, icon size mismatch), copy improvements, minor craft tells |
| **P3** | Taste; omit unless asked |

**Floor.** Once confirmed, these are never below P1, however small the surface, and P0 on the primary path. A report cap or a "top 5" never drops one:

- State or meaning carried by colour alone, or by motion alone, with no icon, label or value left behind.
- Truncated content with no way to reach the full value.
- Content or a control reachable only past a scroll edge or behind a disclosure, with nothing that hints at it.
- An error that names no way out of it.
- A semantic colour used against its meaning (the danger hue on a harmless action), or a destructive action that looks like its neighbours.
- Movement (translation, scale, parallax) or auto-playing content with no reduced variant. What `references/motion.md` keeps under reduced motion (opacity, colour, spinners, progress, the brief press scale) is not a finding.

`ui-scan.sh` `fix` hits are P1 candidates, `check` hits P2 candidates; each needs confirmation. Tie-break: "would a user contact support about this?" → at least P1.

Give one verdict in order of precedence. An open P0 means **Alto risco**. An open P1 means **Precisa de ajustes**. Missing required evidence means **Parcial**. Only a verified scope earns **Sólido**. Always list skipped checks with reasons. A high visual score cannot override a finding.

## Report

Give one report in the user's language. Include each cause once with all its locations, owner, fix and verification status. Fold in the lens summary, critic's deltas or supplied-design comparison, hardening results and before/after evidence when applicable. Show all P0 and P1 findings before capping minor issues. Keep the supporting files as evidence.

```text
Gate de UI: <escopo> · <tier> · Veredito: Precisa de ajustes
Evidência: <URL @ commit>; capturas: <pasta> (1440 e 390 × padrão/vazio/erro; claro/escuro)
Cobertura: <domínios e evidência> · <avaliação visual, se aplicável>
1. [P0] Esc não fecha "Transferir conversa"; o foco fica atrás do overlay. G3 passo 4; src/features/inbox/transfer-dialog.tsx:41. Correção: usar DialogContent do packages/ui. Corrigido (depois: shots/after/transfer-390.png)
2. [P1] …
P2 (top 5): …
Não verificado: leitor de tela (não executado); estado de erro em 768 (sem backend falhando)
Decisões registradas: DESIGN.md "2026-10-29 — linhas mais densas na fila" | nenhuma
```

- Number findings by severity. Each one states the observation and its evidence apart from the interpretation, cites every location as `file:line`, gives the smallest concrete fix, and labels accessibility findings visual or implementation. When G1 produced many minor hits, list them after the findings grouped by file.
- One "Não verificado" line names every skipped check and why. At most one "Manter:" line, only to protect something from regression.

## Completion criterion

All of these hold:
1. Every cell of the G0 matrix has a screenshot path, or a reason under "Não verificado".
2. A rerun of G1 on the changed files shows no unexplained `fix` hit.
3. The G3 keyboard log covers the whole primary path without failures.
4. Contrast numbers exist for every new or changed colour pair, and each meets its threshold.
5. Zero open P0 and P1. A P1 stays open only when the user waives it; quote the waiver.
6. Every fixed P0 and P1 has an after-shot, or a rerun log for code-only findings.
7. Every accepted design-system deviation has a decision-log entry, or is flagged to the user.

## Review mode (critique or audit, no edits)

- After the Leitura line and the contract, open with the verdict and the method line ("Método: app em localhost + código" or "Método: só código").
- Which rubric: "crítica", "UX", "hierarquia", "fluxo" → critique; "auditoria", "acessibilidade", "técnico" → audit; a bare "revise" or "o que está ruim" → both, compact.
- In code-only mode, score only what the code can evidence and label the score "parcial (só código)"; heuristics that need the rendered screen stay unscored.
- **Critique** (hierarchy, clarity, flow): score each Nielsen heuristic 0–4 (0 absent … 4 every case handled), total out of 40 (36–40 excelente, 28–35 bom, 20–27 aceitável, 12–19 fraco, 0–11 crítico; most real interfaces land 20–32). Add the cognitive-load checklist (single focus, chunks of at most 4, grouping, visual hierarchy, one thing at a time, at most 4 choices per decision, no recall across screens, progressive disclosure; 0–1 misses is low, 2–3 moderate, 4+ critical). Walk the primary task as the house persona (SKILL.md) plus, where relevant, a keyboard and screen-reader user, a first-time user and a stress tester (0 and 1,000 items, refresh mid-flow, pasting from Excel).
- **Audit** (technical): score 0–4 each for accessibility, performance, theming, responsive behaviour and implementation integrity, total out of 20 (18–20 excelente, 14–17 bom, 10–13 aceitável, 6–9 fraco, 0–5 crítico). Each finding: `file:line`, category, impact, WCAG reference, fix.
- List every P0 and P1, then the top 3–5 issues as the headline. Separate observation from interpretation; never turn taste into a defect.
- Close with an effort/reward triage: effort low (hours) / medium (days) / high (weeks), raised one level when it touches login, payments, data or permissions; reward high when it blocks the main task, loses users or money, or is an accessibility failure.

| Reward \ Effort | Low | Medium | High |
|---|---|---|---|
| High | Fazer já | Fazer em seguida | Planejar |
| Medium | Fazer em seguida | Talvez depois | Pular |
| Low | Encaixe | Pular | Pular |

- Name the surprises ("parece fácil e não é", "parece difícil e não é"). Offer to do the top item; start only when asked.
