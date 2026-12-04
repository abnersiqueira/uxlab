# Product surfaces

Rules for surfaces that recur across products: the conversation inbox, CRM pipelines, the flow builder, contact records and long-running jobs. Apply a section when the product has that surface. Agent builders and every AI behaviour live in `ai-features.md`. Library mechanics go to the specialists in `toolchain.md` (shadcn chat primitives, react-flow family).

## Inbox (atendimento)

**Layout**
- Three columns: conversation list (queues, filters, search) / thread / context panel (contact, CRM, AI). The context panel collapses; below about 768px the layout becomes list → thread.
- The thread header keeps the central actions always visible: reply (the composer), transferir, encerrar/resolver, plus assignee and status. These never move into a ⋮ menu.

**Conversation list**
- Each row: contact name in `<bdi>`, a one-line preview (`truncate`), time (`tabular-nums`, "10:42", "ontem"), unread badge (cap "99+"), queue or channel tag, and an SLA timer when relevant (`tabular-nums`, icon plus colour when breached).
- The selected row shows the selected background (a 2px rail is fine). Unread shows as weight plus badge, not colour alone.
- ↑/↓ move between conversations while the list has focus.

**Thread**
- Use the repo's chat primitives when present (shadcn: `MessageScrollerProvider` → `MessageScroller` → `MessageScrollerViewport` → `MessageScrollerContent` → `MessageScrollerItem`; `Message`/`MessageGroup`, `Bubble`/`BubbleGroup`, `Attachment` with idle/uploading/processing/error/done, `Marker` for day separators). No hand-rolled scroll containers.
- Anchor at the bottom. A "Novas mensagens" separator plus a jump-to-latest button appear when new messages arrive while the operator reads history; the view never auto-scrolls away from what they are reading. Older messages load on scroll-up and keep the position. Long threads are virtualized.
- Each message shows its actor (human name, AI agent name plus AI badge, or the customer), the time, and delivery status enviando → enviado → entregue → lido as icon plus accessible text. Edited and deleted messages are marked; replies and quotes link to their source.
- Message text stays selectable (operators copy phone numbers and links), wraps with `break-words`, renders the channel's formatting (WhatsApp: `*negrito*`, `_itálico_`, `~riscado~`, ```` ```mono``` ````), and keeps emoji.
- A failed send shows inline on the bubble with "Tentar novamente".

**Composer**
- Enter sends and Shift+Enter adds a line, as on WhatsApp Web, with a visible hint and a setting to flip it.
- Attachments show progress, error and retry; quick replies and templates open from a button or "/"; there is an emoji picker. A limited composer explains why it is limited.

**WhatsApp channel states** (when the product talks on WhatsApp)
- 24-hour service window closed: a banner, and the composer switches to "Enviar template" with the approved-template picker.
- Number or session disconnected: a persistent banner, with "Reconectar" (QR) for admins and an explanation for operators.

**Presence and collisions**
- "digitando…" appears only while it is live, and is static under reduced motion. When another operator views or types in the same conversation, show it.

**AI in the inbox**
- An ownership chip (IA / humano) with pause AI, assumir and devolver; up to 3 suggested replies that fill the composer on click and stay in a pending style until sent; a scoped summary on handoff. Details in `ai-features.md`.

**Notifications and accessibility**
- A new message in another conversation updates that row and the unread count through a throttled polite status region; sound and desktop notifications are user settings.
- The thread is `role="log"`; background conversations never announce each message. Esc closes panels.

## CRM pipeline (kanban)

- Column header: stage name, card count and summed value (BRL, `tabular-nums`); an optional limit. Columns scroll vertically inside themselves; the board scrolls horizontally with the next column peeking.
- Cards are uniform: title (deal or contact), value, owner avatar, age or SLA, one or two tags. Status travels as a badge with a label, not as card colour.
- Drag: the card lifts with a shadow, tracks the pointer 1:1, a placeholder marks the drop position, the board auto-scrolls near its edges, and the drop settles with a critically damped spring. Text selection is off during the drag.
- Every drag has an alternative (WCAG 2.5.7): a "Mover para…" menu on each card, plus keyboard moving (focus the card, Space to lift, arrows to move, Space to drop, Esc to cancel; dnd kit `KeyboardSensor`) with a live announcement ("Negócio movido para Proposta").
- Moves are optimistic with rollback. Moves by teammates appear without jumping the user's scroll; conflicts are announced.
- An empty column is one line ("Nenhum negócio em Proposta").

## Flow builder (@xyflow/react)

**Canvas**
- Grid or dot background (sharp, full-bleed). Controls and MiniMap float in fixed corners (glass allowed here). Zoom limits are set. `fitView({ padding: 0.2 })` runs once after load or layout, never on every render.
- An empty canvas offers starter templates and "Adicionar primeiro nó"; the first visit may get a skippable tour of at most 4 steps.

**Nodes and handles**
- One size system: fixed width per node type, height from content. A header with type icon and name, a body summarising the configuration, and a run state (na fila, executando, aguardando aprovação, concluído, erro) shown as icon plus label. An error names the cause with "Corrigir".
- Chrome uses tokens (`bg-card`, `border-border`, selection `ring-ring`).
- Handles are at least 10–12px visually with a 24px hit area. Nodes with several outputs label each one (branch names). Handle positions follow the layout direction (left to right: targets left, sources right).

**Connections**
- Strict connection mode. `isValidConnection` blocks incompatible types and self-loops. The connection line looks different for valid and invalid targets (token colours), and an invalid drop explains itself near the cursor ("Este nó só aceita…").
- Edge labels render through `EdgeLabelRenderer`; edges get `interactionWidth={20}`.

**Editing**
- Selecting a node opens its configuration in a side panel (Sheet or inspector), not a modal. Controls inside nodes carry `nodrag` / `nopan`.
- Autosave (debounced about 1s) with a discreet "Salvo" in the header. Undo and redo with ⌘Z and ⇧⌘Z stay consistent (snapshot when not dragging). Delete with Backspace/Delete and offer undo instead of a confirmation, unless the change destroys published history.

**Keyboard and accessibility**
- Nodes and edges are focusable (`nodesFocusable`, `edgesFocusable`); arrow keys move the selected nodes; ⌘A selects all; React Flow `ariaLabelConfig` labels are in the UI's language.
- Drag-to-connect has an alternative: "Conectar a…" in the node menu.

**Motion and scale**
- Animated edges only during live or test runs, and still under reduced motion. Node drags track 1:1. Layout transitions run only for an explicit "Organizar" (auto-layout with `@dagrejs/dagre`).
- Fewer than 100 nodes: defaults. 100–500: `onlyRenderVisibleElements`. Memoize node types. Mount client-only under SSR, and give the wrapper an explicit height (not `100vh` inside an app shell).

**Runs and publishing**
- Test one node or the whole flow; AI nodes show their cost; publishing creates a version with a note (`ai-features.md`).

## Contact and CRM record

- A header with identity and the central actions; the timeline, deals and conversations as sections or tabs. Fields edit inline with a clear save model (`forms.md`). Fields an AI wrote carry a provenance marker and a revert action.

## Long-running jobs (imports, campaign sends, AI batches, exports)

- Before: scope and estimate (rows, cost, time). AI and bulk runs start with a sample (`ai-features.md`).
- During: determinate progress ("1.240 de 5.000"), cancel, and the freedom to leave the page while the job continues; a jobs list or notification centre tracks it.
- After: a completion notification with a link; partial failures summarised with a downloadable error report and a retry for the failed items.
