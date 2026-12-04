# Navigation, wayfinding, settings and first run

The app shell, how users know where they are, URL state, shortcuts, permissions and in-product onboarding. Activation strategy and upgrade timing live in `growth-in-product.md`.

## Shell

- Default B2B shell: a sidebar (240–280px, collapsible to a 56–64px icon rail with tooltips), a top bar of 48–56px, and the work area. Inbox-like work uses three columns: list, detail, context panel.
- Every nav item maps to a URL. The active item shows the selected background plus accent on glyph and label, with `aria-current="page"`; a 2px rail is fine.
- Nav labels name the destination ("Conversas", "Fluxos", "Relatórios"). Keep about 7 items per group; group labels may be short uppercase captions.
- The workspace or tenant switcher sits at the top of the sidebar; the account menu at the bottom or top-right. Notification bell and account buttons have accessible names.
- The sidebar is a second neutral layer, visibly distinct from the content surface in both themes.

## Wayfinding

- At any moment the user can tell where they are (page title, breadcrumbs from depth 3, active nav), what this is, what state it is in, and what to do next.
- `document.title` per route, most specific first: "Faturamento · Configurações · <produto>".
- Route change: focus moves to the page `<h1 tabindex="-1">` or to `<main>`; back and forward restore scroll; forward navigation starts at the top.
- A skip link comes first when chrome precedes `<main>`; repeated landmarks carry labels (`<nav aria-label="Principal">`).
- Page header: the h1, a one-line description when the page needs it, and the page's single primary action on the right.
- Tabs hold peer views of one object (up to 6). A long dashboard can prefer one page with a sticky section nav so nothing hides behind a click. Past 6 sections use a sidebar sub-nav; past about 30 settings add search.
- Important views are reachable by more than one path, and help sits in the same place on every page (WCAG 3.2.6).

## URL state

- Filters, tabs, sort, pagination, the selected record and expanded panels live in search params through the repo's URL-state tool (TanStack Router `validateSearch`; nuqs in Next apps). Reload and back restore them; links are shareable.
- Navigation uses links (`<Link>` or `<a href>`), so Cmd/Ctrl-click and middle-click work. Actions use buttons.

## Command palette and shortcuts

- Operators get ⌘K / Ctrl+K: navigate, act, search, recent items first. It opens and closes with no animation.
- Menus and tooltips show shortcuts in place (`<kbd>`); `?` opens the shortcut sheet.
- Single-key shortcuts (WCAG 2.1.4) work only while their widget has focus, or users can turn them off or remap them. Shortcuts never fire while typing in an input or the composer.
- Keyboard-triggered actions get no animation.

## Permissions and plans

- Hide what a role can never use. Disable, with a visible reason, what is temporarily unavailable. Show plan-gated features with an upgrade path at the moment of the limit. A 403 page leaks nothing. A read-only view says it is read-only.

## Settings

- Structure: tabs up to 6 sections, a sidebar sub-nav beyond that, search beyond about 30 settings.
- The save model follows `forms.md` (autosave versus explicit save), one convention per area.
- The danger zone sits at the bottom, visually separate, with irreversible confirmations (`components.md`).
- Integrations show their status (conectado, expirado, erro) with "Reconectar", the last sync time, and the scopes granted.

## First run and onboarding (house rules)

- Teach inside the real flow: example placeholders, a dismissible contextual tip shown once (persist "seen" per user on the server, so it follows them across devices), a starter template, microcopy that names the action ("Publicar fluxo", not "Salvar").
- No tour of 5 or more steps on first login. A tour (4 steps at most, skippable, replayable from help) appears only on the first visit to a complex surface such as the flow builder, or on demand.
- The only step allowed before the dashboard is a declarative intent question of about 30 seconds, and only when the answer changes the path.
- A setup checklist can be the empty state: numbered steps; completed steps show "Concluído" with a check; only the next step is active; later steps say "Aguardando — conclua o passo 2" in legible contrast. Every item moves toward value, and progress counts only steps really done.
- Make the first task small and name the outcome ("Crie seu primeiro fluxo em 2 minutos").
- AI surfaces open with curated starters or templates, never a bare prompt box (`ai-features.md`).
- Complex features get a `?` help entry beside them; shortcut hints sit where the action lives.
