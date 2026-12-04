# Tables, lists, dashboards and charts

Data display for operators and managers. Chart construction details belong to the `dataviz` skill; this file decides what to show and how it behaves.

## Pick the shape for the question

| Data | Shape |
|---|---|
| One value, no comparison | A number |
| One value against a goal or a whole | A single bar or ring, no axis |
| Up to 8 categories, or the ordered stages of a pipeline | Horizontal bar list with inline labels |
| Part of a whole, up to 5 parts | Donut with legend, only with more than one slice |
| More than 8 unordered categories, or any time axis | Chart with axes |
| "Which one do I act on?" | Clickable rows (list or table), not a chart |

- An axis costs about 140px and two lines of text; add one only when the reader must read values off a scale. One chart per question: two questions are two panels.
- Line for time series; bars for category comparison (bars start at zero); stacked bars for composition over time; bar plus line for volume with a rate; horizontal bars beyond 8 labels. No dual Y axes, no 3D, no pie past 5 slices.
- Limits: fewer than 500 points per line series (downsample), fewer than 50 bars, at most 1,000 scatter points. Pre-aggregate between 1k and 10k rows; aggregate server-side beyond that.

## Dashboards and KPIs

- Start from the role. Owner, supervisor and operator each get their own view, and each view answers "o que eu faço agora?".
- A KPI is label + value + comparison against a named period ("+4,2% vs. mês anterior") + direction by sign or icon (never colour alone) + the window it covers ("Hoje até 10:42", "Últimos 30 dias"). Every block declares its clock; partial buckets are marked.
- Show a delta only when it has a base (no filler "0%" or "+100%"). A label never promises more than the number measures.
- "So what?": a number in alarm has its action right beside it, usually a link to the filtered list.
- The main KPI sits top-left in the largest type. Group by business context (vendas, atendimento), not by chart type, and give the important block the most area.
- KPI tiles and sparklines are content when they show real values with units, period and comparison. Decorative stat rows and placeholder sparklines are not.
- Round summary tiles where nobody reconciles ("10 mil"); keep exact values in tables, detail views, invoices and reconciliation, and on hover or drill-down.
- Filters live in the header (or a side panel when complex), update every panel together, and persist in the URL.
- An empty panel is one line that names what is empty (`components.md`).

## Charts (recharts)

- Colour series by identity, stable across filters, never by rank. `--chart-1` … `--chart-5` paint data marks only; status hues mean status only; series also differ by lightness, shape or direct label for colour-blind readers.
- Chart chrome (grid, axes, tooltip) uses neutral tokens.
- Tooltips on hover and on keyboard focus; a legend once there is more than one series; direct labels when series are few.
- Animate only when the dataset's identity changes (first load, a new time window). Refetches, filter changes and live data render with `isAnimationActive={false}`. Tooltips appear within 120ms and do not ease their position.
- Marks reach 3:1 against the background. Each chart has a text summary (caption or `aria-label`) and a table fallback ("Ver como tabela").

## Tables

- A semantic `<table>` with `<th scope>`. An interactive grid with cell navigation or inline editing uses `role="grid"` and the APG grid keyboard model.
- Text aligns left; numbers align right with `tabular-nums`, units in the header, one date format throughout.
- Header: weight 500, muted colour, sticky while scrolling (ancestors use `overflow-x-clip`). Sortable headers are buttons inside `<th>` with `aria-sort`; one sort indicator at a time.
- Rows: hairline dividers, no zebra striping by default, hover background within 150ms, selected rows show the selected background and a checked box. Row height follows the persona (36–40px dense, 44–48px comfortable); a density toggle helps power users.
- Columns: at most about 7 visible at 1280px. Secondary information becomes a second line inside the primary cell; low-priority columns drop by breakpoint. No horizontal page scroll at 1280px; when every column is essential, scroll inside the table container with a sticky first column.
- When a row is an entity, the whole row opens it (link semantics). Controls inside the row stay buttons and stop propagation.
- Row actions: the frequent one labelled, the rest in a row menu (⋮ with an `aria-label`). Hover-revealed actions also appear on `:focus-within` and stay visible on coarse pointers. Destructive actions live in the menu.
- Bulk actions: a checkbox column, a header checkbox with an indeterminate state, and a selection bar with the count and the actions ("3 selecionados"). Selecting across pages is an explicit choice.
- Volume: paginate with a count ("Mostrando 1–50 de 2.340") or virtualize past 50 rows with TanStack Virtual (`aria-rowcount`, `aria-rowindex`). Lists over about 20 rows get search or filters.
- Empty: "nada cadastrado ainda" (first use) and "nenhum resultado para estes filtros" (+ "Limpar filtros") are different states.
- Truncated cells keep the full value reachable. IDs, e-mails and URLs wrap with `break-words` where wrapping is allowed.
- Loading shows skeleton rows matching the column layout; a refetch keeps the current rows on screen.

## Lists

- Identifying content leads, metadata trails, one divider between rows. Selectable rows use a background shape; counts and times use `tabular-nums`.
