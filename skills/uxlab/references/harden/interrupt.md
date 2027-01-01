<!-- Adapts emilkowalski/skills by Emil Kowalski (MIT), skills/improve-animations/INTERRUPT.md, to the uxlab harden stage. See NOTICE. -->
# Interrupt

Interrupt every animation the change touches halfway, find the ones that jump, restart, swallow a click or block the page, and fix the cause. Run it after `layout-shift` (a shift and a jump look alike until the shifts are gone) and before `change-review`.

Follow the shared rules in `vendor/improve-animations/SKILL.upstream.md` and the four steps in `vendor/improve-animations/INTERRUPT.md`. Use only demo data in a local or test environment. Two things change here.

## Scope

The diff decides the list: everything the change added or edited that opens, closes, moves or switches. A change with no such element skips this step, and the harden report says "interrupt: nothing animates in this change". A whole-app pass, when the user asks for one, lists them all as upstream step 1 does.

## Run it through pw.sh

Upstream assumes DevTools. Here the browser is the gate's clean Chrome (`scripts/pw.sh`, tools in `~/.cache/uxlab/tools`), driven by a script you write for the job (`chromium.launch()` with no `channel`, because macOS quits a windowless Chrome after 30s): open the route, trigger the element, interrupt at about 30% and 70% of its duration, and read the element's computed `transform` and `opacity` on every frame. Slowed-down looks use `page.emulateMedia` for `prefers-reduced-motion` and the Web Animations API's `playbackRate`.

A jump is a frame whose value moves far more than its neighbours. Keep the frame log for each finding: it is the evidence the report cites.

What a script cannot feel (a drawer grabbed mid-flight on a real phone) goes in the report as "needs a finger", never as passed.

## Done when

Every element on the list survived the six interruptions upstream names, or has a row in the report with its cause, its fix at `file:line`, and a second run that shows the jump gone, with `prefers-reduced-motion` on and off.
