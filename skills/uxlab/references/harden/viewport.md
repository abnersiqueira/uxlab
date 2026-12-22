<!-- Adapts jakubkrehel/skills by Jakub Krehel (MIT), skills/viewport-audit, to the uxlab harden stage. The skill itself is vendored unchanged in vendor/viewport-audit/. See NOTICE. -->
# Viewport

Find where a screen breaks or looks awkward between 320 and 1920px, and repair the constraint that causes it. Run it after `break` (its fixes to the component come first) and before `layout-shift` (these fixes move things).

Follow `vendor/viewport-audit/SKILL.upstream.md` (what counts as broken or awkward, repair never redesign, the fixes that only hide a finding) and read every screenshot against `vendor/viewport-audit/checks.md`. Four things change here.

## Scope

The routes the change renders in, each opened on its longest real record: the worst-case data of `break` lives on its own page and does not reach these. The whole app only when the user asks for it, or in the Polish whole-app pass.

## Measure and look through pw.sh

Upstream's own browser commands and `sweep.mjs` are replaced by the gate's clean Chrome (`PW` as in `gate.md`):

```sh
$PW validate sweep http://localhost:3000/inbox http://localhost:3000/contacts --wait main
$PW validate sweep http://localhost:3000/inbox --wait main --click "text=Menu"      # a menu, a dialog, a tab
$PW validate shots http://localhost:3000/inbox --wait main --schemes light --widths 320x844,639x1024,640x1024,844x390,1920x1080 --out .uxlab/validate/viewport
```

- `sweep` prints, per route, the widths that fail and the element past the edge. It finds the breakpoints in the loaded CSS and tests both sides of each; pass `--at` for the ones that live in JavaScript (`useMediaQuery`, a sidebar's collapse width).
- A named element is a lead: a drawer parked off screen shows up too. Confirm it on the screenshot. Under 600px `shots` emulates a phone, which zooms out until the overflow fits, so the element can look whole: the line "480px of content in a 320px viewport" under the file name is the break.
- "cuts" names a container with `overflow: hidden` (often the app shell) that hides a control or text with no way to scroll to it.
- "crosses" gives the two widths around a container query's threshold. The sweep does not test both sides of those by itself: run it again with `--at` on the widths between them.
- "not measured" and "landed on" mean the route was not swept. Fix the access and run it again; never count it as holding.
- "holds at every width" says nothing passes the edge or is cut at rest. A wrapped label, a lone card or a squeezed column still needs the look: 320, 844 by 390, 1920 and both sides of each breakpoint.
- `shots` loads each width fresh, which is what someone on a phone gets. `sweep` resizes one page.

## The phone

What a width cannot show: hover stuck after a tap, `100vh` under the browser bar, inputs that zoom, content under the notch. Check the changed files against the symptom table in `vendor/mobile-native/SKILL.upstream.md`. The ones only a real phone reproduces go in the report as "needs a phone", never as passed.

## Report

Findings go in the gate's format, with the widths each one spans; upstream's desktop folder, `report.md` and overflow test are not written. A project that already has a Playwright suite gets upstream's `regression-test.md` only when the user asks.

Broken is P1, or P0 when the primary action is lost at that width. Awkward is P2. A remedy that needs a new design (a table that becomes cards, a new navigation pattern) is reported for the user to decide, not built.

**No browser.** `vendor/viewport-audit/no-browser.md` says what the source alone proves; everything else is listed as not verified.

**Done when** a rerun of `sweep` says every route in scope holds, or the report gives a reason per width that fails, and each repaired finding has a shot at its worst width.
