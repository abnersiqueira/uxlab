# Improve

One request to improve a screen runs every lens below, in this order, as a **relay**: each lens reads its sources, looks at the same capture, reports findings, lands its fixes, and hands the changed screen to the next. The order runs from what the screen is for down to how it feels, so a later lens never polishes something an earlier one is about to move.

It runs when the user asks to improve something without naming what ("melhorar", "está fraco", "deixa melhor", "o que dá para melhorar aqui"), and on `/uxlab:improve`. A request that names one thing (the copy, the spacing, one animation) runs that lens alone.

## Before the relay

1. Capture the screen and write the diagnosis line, as `uxlab/direction` stage 1 says.
2. **Conceito**: the job is a Redesign. Run `uxlab/direction` in full; the relay below then runs on its build, from lens 3.
3. **Acabamento**: ask the variations question of `uxlab/direction` stage 4. *None* runs the relay on the screen as it stands. A number runs `uxlab/direction` stages 3 to 5 with that many variations, then the relay on the picked one, from lens 3.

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
- Report every P0 and P1 and at most five findings below them, each with evidence on the capture or a `file:line`, a severity (P0 to P3, as `references/gate.md` defines them) and the fix.
- A lens with nothing to report says so in one line and passes on.
- Land the P0 and P1 fixes, and the P2 fixes that cost a line or two, before the next lens starts. Capture again when the screen changed.
- A finding that belongs to another lens is handed to it by name, once, instead of fixed here.
- A finding that the concept is wrong, from lens 1, 2 or 3, stops the relay: say it, and move to Redesign.
- A fix that would change a token, a shared component or DESIGN.md goes through System mode and is listed for the user rather than made per screen.

## After the relay

Run `uxlab/direction` stage 6 when a wall exists, otherwise the gate at the job's tier. Close with `uxlab/direction` stage 7 for every correction the user made along the way.

Report in the user's language:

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

**Done when** all six lenses have a line in the report, every P0 and P1 is fixed or listed with its reason, and the before and after captures are shown.
