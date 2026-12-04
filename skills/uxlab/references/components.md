# Components, states and feedback

What every control and data view must ship, how feedback reaches the user, and which container a task belongs in. Repo components and DESIGN.md recipes win over these defaults.

## States every interactive element ships

| State | Rule |
|---|---|
| Default | DS styling |
| Hover | Anything clickable. Changes background or colour, never size or layout. 100–150ms. Gated by `(hover: hover)` (Tailwind v4 `hover:` already is) |
| Focus-visible | See Focus |
| Active / pressed | Buttons: `scale(0.97)` on `:active`, 150ms ease-out, skipped when disabled (repo value wins, e.g. a 1px translate). Rows, tabs, menu items and cards get no press scale |
| Disabled | The `packages/ui` treatment (shadcn: `disabled:opacity-50` + `pointer-events-none`), with the reason in visible text nearby |
| Invalid | `aria-invalid` drives border and ring, the ring has width, a text message explains the fix |
| Loading | Keeps the label and width, adds an inline spinner, sets `aria-busy` |
| Selected / current | The selected background step plus accent on glyph and label; `aria-selected`, `aria-pressed` or `aria-current` |

Every data view also ships **loading**, **empty** and **error**, plus partial failure, no permission and offline where they can happen. A missing state is unfinished functionality, not polish.

## Focus

- Style `:focus-visible`. The indicator is at least 2px with 3:1 contrast against every colour it touches; standalone controls use a 2px offset, elements inside a surface (rows, card links, list items) use an inset ring so nothing clips it.
- Keep at most two focus recipes per repo (one for bordered controls, one for items inside surfaces). Every `outline-none` sits next to its replacement ring on the same element; a global ring colour without a width renders nothing.
- `:focus-within` for compound controls. Sticky headers, toasts and the composer never cover the focused element (WCAG 2.4.11): add `scroll-margin` or `scroll-padding`.

## Loading

| Wait | Feedback |
|---|---|
| < 100ms | Direct visual change, no indicator |
| 100ms – 1s | Skeleton for content regions, inline spinner on the control that triggered it |
| 1 – 5s | Progress plus a message naming the operation ("Importando 1.240 contatos…") |
| > 5s | Asynchronous: the user can leave; notify on completion |

- Show a spinner only after 150–300ms, and once shown keep it at least 300–500ms so it never flashes.
- A skeleton is the same box the content will occupy, so nothing jumps on arrival. Shimmer with `motion-safe:animate-pulse`; the region gets `aria-busy="true"` and a polite "Carregando…".
- A partial update never blanks the page. On refetch keep the stale data on screen with a quiet "Atualizando…".
- TanStack Query v5 states map to UI states: `isPending` = no data yet (skeleton; a disabled query waiting on its input is pending, not empty), `isError` = error block with retry, success with zero items = empty state, `isFetching` = background refresh. Testing `!isLoading && data.length === 0` shows the empty state during errors and before dependencies resolve.
- A submitting button keeps its label, adds a spinner and disables once the request starts: `<Button disabled><Spinner data-icon="inline-start" />Salvando…</Button>`.
- Show determinate progress whenever the total is known, and only real progress.

## Empty states

| Kind | Content |
|---|---|
| First use | What will appear here, why it matters, a primary CTA that leaves the empty state (create, import, connect), optional secondary to a template or example |
| No results | Name the query or filter, offer "Limpar filtros" |
| Cleared, inbox zero | Good news in a calm tone ("Nenhuma conversa aguardando"), visibly different from a failure |
| No permission | Why, and who can grant access |
| Error | What failed, and "Tentar novamente" |

- A panel inside a dashboard grid gets a one-line empty state that names what is empty and carries tone with icon plus word. The full-height `Empty` component is for whole screens.
- A list or dashboard is never blank. Sample data, clearly labelled as sample, can show the destination.

## Errors and fault states

- Message anatomy: what failed, why (when known and useful), how to recover. Internal codes go in a details line, not the headline. No blame, no "Ops!", no exclamation marks, no cause the system cannot know.
- Place each error where it happens: field → inline beside it; form → summary at the top (`role="alert"`) and focus on the first invalid field; widget or region → inline error block with retry, behind an error boundary so one failing widget never blocks the page; whole page → fault screen; session or system → banner.
- API status to UI: 400/422 inline field errors (never toasts) · 401 to login with a return URL · 403 a permission message that leaks nothing · 404 a not-found state with a way back · 409 a conflict notice with reload or merge · 429 a rate-limit message with the wait time · 5xx a generic error with retry and a support route · timeout and network loss a retry and an offline banner.
- Fault screens (404, 403, 500, 503, 408, 429, offline, partial failure) share one error block, about 480px wide.

## Feedback channels

| Channel | Use for | Not for |
|---|---|---|
| Inline | Field and context errors, results visible where they happen, a discreet "Salvo" in a header | Anything the user must see after navigating away |
| Toast (Sonner) | Non-blocking confirmation when the result is not visible in place, async completion, undo for a reversible action | Validation errors, critical information, decisions |
| Banner | Ongoing system state: a channel or integration disconnected (a WhatsApp number), a messaging window closed, plan limit reached, offline, degraded service | Transient confirmations |
| Dialog | Blocking decisions: irreversible confirmation, discarding unsaved changes | Routine success messages |

Sonner defaults for this stack:
- One `<Toaster />` at the app root, outside dialogs and portals, themed from next-themes (the `packages/ui` wrapper usually does this).
- `toastOptions={{ duration: 5000 }}`. Errors and any toast with an `action` stay until dismissed (`duration: Infinity` plus a close button), or at least 10s for undo; Sonner pauses timers on hover.
- `toast.promise` for async work; the same `id` updates a toast instead of stacking a new one; at most 3 visible.
- Focus never moves to a toast; toasts announce politely. The toast reuses the button's verb ("Publicar fluxo" → "Fluxo publicado").
- API details and troubleshooting: `ask-sonner`.

## Destructive actions

- On the page, the destructive trigger is de-emphasised: a menu item or an outline/ghost button with destructive text, apart from routine actions. Bulk deletes live in the selection bar.
- Each action gets exactly one pattern:
  - **Reversible** (archive, remove from a list, delete to trash): act at once, offer "Desfazer" in a persistent or long toast, and keep a second path (⌘Z, history, trash, "Restaurar"). No confirmation.
  - **Irreversible** (permanent delete, disconnect a number, refund, send to a customer): an AlertDialog whose title names action and object ("Excluir o fluxo “Boas-vindas”?"), whose body names the loss in the user's numbers ("41 automações ativas serão desligadas. Não é possível desfazer."), whose confirm button names the action in destructive style ("Excluir fluxo"), with Cancel focused first and Esc closing it. For the worst cases (workspace, number, large bulk) the user types the name to confirm.
- A message already delivered to a customer (WhatsApp, e-mail, SMS) and other external effects cannot be undone: put the oversight before the action (preview, approval rule, simulator) and offer a compensating action afterwards.
- Hold-to-confirm only with a visible "Segure para…" label and a keyboard path.

## Choosing the container

| Need | Container |
|---|---|
| Name an icon button, small hint on hover or focus | Tooltip / HoverCard |
| Small click-opened content, pickers | Popover |
| A list of actions | DropdownMenu |
| Focused task with input and validation (create or edit a short record) | Dialog |
| Irreversible confirmation | AlertDialog |
| Record detail, filters, side work that keeps the list in view | Sheet or a resizable split |
| Bottom panel on mobile | Drawer |
| Command search (⌘K) | `Command` inside a Dialog, no animation |
| Complex or multi-section editing, anything worth a link | A full page (route) |

- Inline first: small edits happen in place. A modal is for interruption or protected focus.
- Dialog, Sheet and Drawer always carry a Title (`sr-only` when visually hidden). Close with ✕ and Esc. Focus moves in on open and returns to the trigger on close (or the nearest container when the trigger is gone); the background is inert; `overscroll-behavior: contain`; one dialog at a time. Backdrop clicks close, except for destructive dialogs and dirty forms, which ask before discarding. The action row stays fixed while content scrolls; edit dialogs cap at `max-h-[85vh]` with internal scroll.
- Popovers and menus scale from their trigger (`origin-(--transform-origin)` on Base UI); dialogs stay centred.
- Overlays render in portals, so scroll containers never clip them; z-order comes from the DS, not manual z-index.

## Optimistic updates, realtime, stale data

- Go optimistic for frequent actions that almost always succeed (move a card, mark as read, toggle): cancel in-flight queries, snapshot, update the cache, and on error roll back with a message naming what reverted (TanStack Query `onMutate` / `onError` / `onSettled`).
- Prevent double submits; send an idempotency key on create and send.
- Realtime (SSE, websockets): show freshness ("Atualizado há 2 min") and a reconnecting state. Changes by others appear without stealing focus or scroll. Conflicts surface as a notice with reload or merge, never a silent overwrite.

## Permission and plan states

- Hide what a role can never use. Disable, with a visible reason, what is temporarily unavailable. Plan-gated features stay visible with an upgrade path offered at the moment of the limit (`growth-in-product.md`). Read-only views say so.
- A tooltip on a natively disabled control never opens for keyboard or touch users. Put the reason in visible text, or use `aria-disabled` with a focusable explanation.

## Composition (shadcn)

- Items live inside their groups: `SelectItem` in `SelectGroup`, `DropdownMenuItem` in `DropdownMenuGroup`, `CommandItem` in `CommandGroup`.
- Card uses its full composition (Header, Title, Description, Content, Footer); `TabsTrigger` sits in `TabsList`; `Avatar` always has an `AvatarFallback`.
- Use `Alert`, `Empty`, `Separator`, `Skeleton`, `Badge` and `Spinner` rather than custom markup.
- Badges pair status colour with an icon or label, cap counts at "99+", and never borrow the button shape when they are not clickable.
- `size-*` when width equals height, `truncate` for one line, `cn()` for conditional classes.
- Prefer composition to configuration props. Split components past about 200 lines. Containers map data to states; presentational components render data.
