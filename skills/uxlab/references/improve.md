# Improve

One request to improve a screen runs every lens below, in this order, as a **relay**: each lens reads its sources, looks at the same capture, reports findings, lands its fixes, and hands the changed screen to the next. The order runs from what the screen is for down to how it feels, so a later lens never polishes something an earlier one is about to move.

It runs when the user asks to improve something without naming what ("melhorar", "está fraco", "deixa melhor", "o que dá para melhorar aqui"), and on `/uxlab:improve`. A request that names one thing (the copy, the spacing, one animation) runs that lens alone.

## Entry

When stage 6 of `uxlab/direction` requests lenses 3–6, go straight to **The relay**. For an explicit component comparison, use **Component variants** in `uxlab/direction` instead. For a named defect, use just its lens and the checks for its tier.

1. Capture the screen and write the diagnosis line, as `uxlab/direction` stage 1 says.
2. **Conceito**: hand off to Redesign and stop here. Its stage 6 runs the remaining lenses on the new build.
3. **Acabamento**: use the variations question from `uxlab/direction` stage 4. *None* runs all six lenses on the existing screen. A number hands off to stages 3–5 and the selected build, then stage 6. Stop here after handing off. A supplied design uses `uxlab/recipes/from-design`.

## The relay

Paths starting with `references/` or `vendor/` are files of this skill; `domain/name` follows the hub's notation.

| # | Lens | The question it answers | Read |
|---|---|---|---|
| 1 | Job and clarity | Can a new person say what this screen is for and what to do next within five seconds? | the `ux-pass` skill; `ux-evaluation/nng-ux-heuristics`; `ux-evaluation/cognitive-psychology-ux` |
| 2 | Pattern | Is each part the pattern people already know for this job, placed where they look for it? | `ux-evaluation/ui-pattern-intelligence`; `layout-and-flows/page-composition-engine`; `layout-and-flows/navigation-pattern-encyclopedia`; `references/navigation.md` |
| 3 | Hierarchy and look | Does one thing lead, and do spacing, type, colour and surfaces say the same thing about importance? | `references/visual.md`; `visual-design/visual-design-mastery`; `vendor/emil-design-eng/SKILL.upstream.md` (Component Building Principles); `vendor/apple-design/SKILL.upstream.md`; tables of `better-layout`, `better-typography`, `better-colors`, `better-ui` |
| 4 | Words and states | Does every label name its action, and does every state (empty, loading, error, long, zero, many) hold? | `references/copy.md`; `forms-and-content/micro-copy-intelligence`; `uxlab/harden/states`; `references/components.md`; table of `better-writing` |
| 5 | Motion and feel | Does each response feel immediate, and does motion explain a change rather than decorate it? | `references/motion.md`; `remove-animations` (cut before adding); `vendor/find-animation-opportunities/SKILL.upstream.md`; `vendor/improve-animations/SKILL.upstream.md`; `vendor/emil-design-eng/SKILL.upstream.md` (Review Checklist); table of `better-motion` |
| 6 | Access | Can it be operated by keyboard and read at AA contrast, at 390 and at 1440? | `references/accessibility.md`; table of `better-accessibility` |

"Table of `better-<name>`" is the **Before you finish** section of `vendor/better-<name>/SKILL.upstream.md`, read alone: each row is a pattern to look for in the screen's code and its fix. The rest of that skill opens only when a row needs its reason. Where a row's value differs from `references/`, the house value wins.

Per lens:

- Open the sources named, then look at the capture with that one question. Findings from memory of the sources, without opening them, do not count.
- Pass every finding and its evidence to **One report** in `uxlab/gate`. Use the same cause when multiple lenses flag the same underlying defect.
- A lens with nothing to report says so in one line and passes on.
- Within the shared fix loop, land the P0 and P1 fixes and inexpensive P2 fixes before the next lens starts. Capture again when the screen changed. Rerun the affected checks on the new capture.
- A finding that belongs to another lens is handed to it by name, once, instead of fixed here.
- A finding that the concept is wrong, from lens 1, 2 or 3, stops the relay: say it, and move to Redesign.
- A fix that would change a token, a shared component or DESIGN.md goes through System mode and is listed for the user rather than made per screen.

## After the relay

For a stage 6 request, **return to the caller** with evidence and stop. For a standalone improvement continue to `harden` and `ship` at the job's tier, then stage 7 for corrections the user made. An old reference board alone never restarts critique.

Include a brief lens summary inside the gate report, in the user's language. Example:

```text
Melhoria: <tela> · Diagnóstico: acabamento
Antes: <captura> · Depois: <captura>
1 Clareza: 2 achados, 2 corrigidos · "Configurar" virou "Conectar WhatsApp" (settings/page.tsx:41)
2 Padrões: nada a corrigir
3 Hierarquia: 3 achados, 2 corrigidos, 1 para o sistema (escala de títulos)
4 Textos e estados: …
5 Movimento: …
6 Acesso: …
Ficou de fora: <achado> · <motivo>
```

**Done when** each requested lens has an outcome, every P0 and P1 has a verified fix or an open reason, and captures are shown or their absence explained.
