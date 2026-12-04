<!-- Derived from Sumi 4.2.0 by Phazur Labs (Apache-2.0), skills/ui-pattern-intelligence/SKILL.md, upstream commit 3a3693b. Modified by uxlab: consolidated into a domain skill, renamed, cross-references rewritten. See NOTICE. -->
# UI Pattern Intelligence

## Mental model

Most interface problems are solved problems. The skill is recognising which
solved problem you have, and noticing when what you have built is a known
mistake wearing a new coat of paint.

- **Convention is a budget.** Jakob's Law says people spend most of their time
  on other products. Every deviation from convention spends some of the goodwill
  you need for the deviation that actually matters. Spend it once, deliberately.
- **AI-generated UI has a signature.** Purple-to-blue gradients, uniform 8px
  radius on everything, a single font weight, no hover states, no empty states,
  perfectly even spacing with no hierarchy. Recognising the signature is faster
  than evaluating the design.
- **An anti-pattern is a pattern that tested well once.** Carousels, hamburger
  menus on desktop, and infinite scroll on a shopping grid all had a reason.
  Know the reason before you deploy the fix.
- **Match the paradigm, not the pixels.** Copying Linear's colours gets you
  nothing. Copying its commitment to sub-50ms response gets you Linear.

## Index

| Need | Reference |
|---|---|
| Find a pattern by category | `pattern-quick-lookup.md` |
| Choose between candidate patterns | `pattern-decision-engine.md` |
| The full taxonomy, 200+ patterns | `pattern-taxonomy-complete.md` |
| Detect AI slop in code or a screenshot | `anti-pattern-encyclopedia.md` |
| 100+ anti-patterns with the fix | `anti-pattern-encyclopedia.md` |
| Match how Linear, Stripe, Notion feel | `world-class-pattern-dna.md` |
| What is arriving: AI-native, spatial, voice, ambient | `emerging-patterns-2025-2026.md` |
| What died recently and why | `pattern-evolution-2024-2026.md` |
| Score an existing UI against known patterns | `pattern-matching-engine.md` |
| Which patterns a sector expects | `sector-pattern-matrix.md` |
| Benchmark DNA by product tier | `designer-benchmark-dna.md` |

## Reference architecture

| File | Covers | Lines |
|---|---|---|
| `ui-pattern-intelligence/pattern-quick-lookup.md` | indexed lookup, all categories | 2481 |
| `ui-pattern-intelligence/pattern-taxonomy-complete.md` | 200+ patterns, 10 categories | 1878 |
| `ui-pattern-intelligence/emerging-patterns-2025-2026.md` | what is arriving | 914 |
| `ui-pattern-intelligence/pattern-decision-engine.md` | decision trees | 905 |
| `ui-pattern-intelligence/world-class-pattern-dna.md` | 50+ products deconstructed | 618 |
| `ui-pattern-intelligence/anti-pattern-encyclopedia.md` | 100+ anti-patterns | 328 |
| `ui-pattern-intelligence/pattern-evolution-2024-2026.md` | what died and why | — |
| `ui-pattern-intelligence/sector-pattern-matrix.md` | pattern expectations per sector | 417 |
| `ui-pattern-intelligence/pattern-matching-engine.md` | identify, benchmark, sector-fit | 412 |
| `ui-pattern-intelligence/designer-benchmark-dna.md` | products and designers by tier | 369 |

`pattern-quick-lookup.md` is the largest file in the plugin. Read a section, not
the file.

## What every reference file contains

1. The pattern's name, and the other names it goes by
2. When it applies and the condition that rules it out
3. What a correct implementation includes
4. The failure mode, and the anti-pattern it degrades into
5. Products that do it well, named

## Routing

For **finding a pattern fast** — the complete indexed lookup across navigation,
content display, data entry, feedback and social patterns: read
`ui-pattern-intelligence/pattern-quick-lookup.md`.

For **choosing between candidates** — decision trees for lists, navigation
systems, and the other recurring "which of these five" questions: read
`ui-pattern-intelligence/pattern-decision-engine.md`.

For **matching a product's feel** — Linear, Stripe, Notion and the rest
deconstructed into the paradigm each is built on: read
`ui-pattern-intelligence/world-class-pattern-dna.md`.

For **what is arriving** — AI-native, spatial/AR, voice and multimodal,
collaborative and ambient patterns: read `ui-pattern-intelligence/emerging-patterns-2025-2026.md`.

For **the full taxonomy and the anti-patterns**: read
`ui-pattern-intelligence/pattern-taxonomy-complete.md` and
`ui-pattern-intelligence/anti-pattern-encyclopedia.md`.

For **auditing an existing interface** — the three-stage identify, benchmark and
sector-fit process that turns a screenshot or a codebase into scored findings:
read `ui-pattern-intelligence/pattern-matching-engine.md`, with
`ui-pattern-intelligence/sector-pattern-matrix.md` for what the sector expects and
`ui-pattern-intelligence/designer-benchmark-dna.md` for the tier the product is aiming at.

## Cross-References

This skill is the connective tissue that links analysis to action:

- **`references-and-sectors/sector-style-intelligence`** — Provides visual direction (colors, typography, tone) per sector. This skill provides pattern direction per sector. Together they define what a product in sector X should look like AND how it should work.
- **`layout-and-flows/screen-flow-patterns`** — Provides screen type and flow catalogs. This skill provides the broader pattern taxonomy that screen types are composed of.
- **`design-systems/component-patterns-code`** — Provides React, SwiftUI, and CSS code for individual components. This skill identifies which components are needed; `design-systems/component-patterns-code` provides the implementation.
- **`ux-evaluation/cognitive-psychology-ux`** — Provides the cognitive science (Fitts, Hick, Miller, Gestalt) that explains why patterns work or fail. This skill applies those principles to pattern evaluation.
- **`ux-evaluation/nng-ux-heuristics`** — Provides Nielsen's 10 heuristics for evaluation. This skill uses heuristics to score pattern execution.
- **`accessibility-i18n/accessibility-inclusive-design`** — Provides WCAG compliance details. This skill flags accessibility gaps in pattern execution.
- **`design-systems/design-systems-architecture`** — Provides token architecture. This skill assesses whether patterns consume tokens consistently (coherence).
- **`ux-evaluation/design-critique-case-studies`** — Provides deep product case studies. This skill provides broader pattern-level benchmarking.
- **`motion/interaction-motion-design`** — Provides animation and motion patterns. This skill assesses whether patterns have appropriate motion.
- **`forms-and-content/performance-states-patterns`** — Provides loading, error, and empty state patterns. This skill flags missing states as pattern gaps.

## Commands Powered by This Skill

| Command | How This Skill Is Used |
|---------|----------------------|
| `uxlab/recipes/audit` | Primary command — runs the full 5-stage analysis pipeline |
| `uxlab/recipes/component` | Consumes pattern taxonomy for component building, benchmark DNA for quality targeting |
| `uxlab/recipes/screen` | Consumes screen patterns from taxonomy, sector expectations from matrix |
| `uxlab/recipes/audit` | Cross-references pattern quality during heuristic evaluation |
| `/uxlab:plan` | Uses designer benchmark DNA for competitive comparison |
| `uxlab/recipes/style` | Uses pattern taxonomy and benchmark DNA for inspiration references |
| `/uxlab:audit` | References anti-pattern encyclopedia during design critique |
| `uxlab/recipes/remix` | Uses prescriptions from pattern analysis to drive redesign |
| `uxlab/recipes/grade` | Pattern quality contributes to overall design score |

## How to Use This Skill

When Claude Code activates this skill, it draws from:

1. **Pattern Taxonomy** to identify and classify what is present in the user's code/screenshots
2. **Designer Benchmark DNA** to know what world-class execution looks like for each pattern
3. **Sector Pattern Matrix** to know which patterns are critical for the user's industry
4. **Pattern Matching Engine** to run the systematic 5-stage analysis pipeline
5. **Pattern Evolution** to ensure recommendations are temporally current
6. **Anti-Pattern Encyclopedia** to identify and explain what is wrong

The combination of these six reference files gives uxlab deep pattern intelligence — not by listing every possible UI, but by providing a taxonomy deep enough to classify any UI, benchmarks comprehensive enough to score any execution, and prescriptions specific enough to upgrade any pattern to world-class.
