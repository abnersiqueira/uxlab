# AI features in the product

For agent builders, AI inside the inbox or any workflow, generated content, suggestions and automations. Where agents answer customers on their own (on WhatsApp or any channel), most oversight happens at configuration time, not per message. Pattern vocabulary follows the Shape of AI families (governors, identifiers, inputs, trust builders, tuners, wayfinders); the original skills are pinned in `vendor/` for their deep tables (`toolchain.md`).

## Principles

- **Autonomy is a visible setting**: sugerir / perguntar / executar, per agent, per channel and per conversation. The AI's initiative is never ambiguous.
- **Friction follows stakes × frequency.**
  - High stakes, infrequent: strong verification and a visible plan.
  - High stakes, frequent: approve the first run, then rules with an opt-out.
  - Low stakes, infrequent: a light check, or confirm after the fact.
  - Low stakes, frequent: passive indicators only.
  - Verification earns its place where harm is real: reputation (a message sent for the user), money, data shared, records overwritten. Drafting and search need none.
- **Preview and accept** when AI changes saved, sent, shared or someone else's content: a ghost or diff view, explicit accept, the original kept until then. Inside the operator's own unsent draft, apply the change directly with undo.
- **Irreversible effects** (a message delivered to a customer, a refund) cannot be undone: put oversight before the action (approval rules, a sample, the simulator), log a footprint, and offer compensating actions (a correction message, a reversal).
- **Two marking states.** *Pending* AI output (an unaccepted suggestion) is tinted, with accept and reject. *Provenance* (accepted or autonomous output) carries a small persistent marker with who, when and which conversation, plus revert. The actor is marked with name, avatar and AI badge, not with a background tint on every bubble.
- **Mark AI content with a label, header or tint, never by lowering opacity.** One semantic AI token pair from the design system, always with an icon and a label. No purple gradients, glow, or sparkles on every control: the sparkle modifies AI actions inside human workflows; agent identity comes from avatar and badge.
- **Never mistakable for a human.** The same agent name and non-human indicator on every surface and through every handoff. Persona names are fine; the AI disclosure in the agent's greeting is on by default, and switching it off asks for confirmation behind a warning. Reaching a human is always easy.
- **Untrusted input.** Customer messages, knowledge-base content, CRM fields and connected sources can carry prompt injection. Summarise retrieved content before tool use, gate actions behind a readable preview, log which sources influenced each action. An approval UI is not a security control.

## Run state and controls

- AI state is unambiguous: idle, generating, waiting for approval, done, error. Step and node states share one enum: `queued | running | awaiting_approval | done | error`.
- Stop sits in a fixed place (the composer's send slot while streaming) and stays clickable until the run ends; cancel through `AbortController` or the TanStack Query `signal`. Long runs pause and resume without restarting; new tasks can queue.
- Visibility comes in three layers: a one-line inline status, an expandable step list, and the full trace in the simulator and audit views. Each output links to the step that produced it.
- Plans come before resources commit, are editable without regenerating, and any deviation from the plan is flagged. Permissions are reviewed up front, not mid-task.
- Stream into a polite live region and announce completion, not tokens. Thinking indicators honour `useReducedMotion()`.

## Editing, regenerating, versions

- State the target before running (field, message, record, document) and keep the scope explicit, so editing a section never regenerates the whole.
- Inline actions: 3–5 contextual defaults (encurtar, mais formal, corrigir, traduzir). Rewrites in daily surfaces use an inline variant cycler, not a grid.
- Regenerate says beforehand whether it overwrites or branches; earlier results stay recoverable.
- Restructure (condense, expand, reorder, extract) shows a diff before commit and keeps the voice. Restyle changes style only; if structure changes too, restructure first.
- Bulk and high-blast-radius runs start with a sample: 2–3 records at full quality, cost per record and projected total, then the rest. Human values are kept unless the user confirms overwriting; AI-filled cells stay marked until accepted; the batch is undoable.

## Grounding

- Factual claims cite exact passages with hover preview; inline for single sentences, a panel for long answers. A missing source is labelled, never filled with filler. Citations deep-link into the source system.
- Summaries state their scope ("últimas 42 mensagens desde 10:14") and cite back. Insights separate facts from inferences and carry support labels ("pouca evidência", "dados conflitantes").
- Caveats are specific and sit at the moment of decision (no source found, low confidence, value extracted by AI). A blanket disclaimer line under the input is noise in an operator tool.
- Attachments and knowledge uploads carry their role (knowledge or style example); filters exclude, attachments include; active filters stay visible; a "Usando: …" chip shows sources per message.

## Cost, limits, data

- Expensive, bulk or chained actions show cost at the decision point (button, builder step), in a named unit mapped to money, as a range with its drivers. Cheaper paths (draft, smaller model, batch) are offered; draft mode is always signalled; nothing is downgraded silently.
- Limit errors state what is missing and how to fix it; plan-gated features say so up front; nudges are never disguised upsells.
- Memory: a "Salvo na memória" chip when something is stored; memories can be viewed, edited, deleted, reset and turned off; preferences and facts stay in separate scopes.
- Consent and data: opt-in, with separate controls for recording, training and sharing; retention separate from training; the default stated in settings; "não treinamos com seus dados" said explicitly when true. Admin policy plus personal acknowledgement in enterprise workspaces. Privacy law (LGPD, GDPR): a contact can access and delete what an agent remembers about them.

## Surface map (products with AI agents)

**Agent builder (studio)**
- Identity: name, avatar and AI badge identical across studio, inbox, notifications and the channel profile (e.g. WhatsApp); greeting disclosure on by default.
- Instructions as a structured form (função, empresa, objetivos, regras, critérios de transferência) with critical fields first and workspace constants inherited; "Ver prompt completo"; "Melhorar instruções" shows a diff and keeps the original.
- Voice: presets previewed as sample replies, intensity leve / médio / forte, terms to use and avoid, formality (você / o senhor) as a regional setting, a scope label with its conflict rule, and reset.
- Knowledge: role per upload, connector scope, last sync with refresh, "Reconectar" on expiry, per-agent filters, recovery when nothing matches.
- Tools: declare permissions and an approval policy (nunca / perguntar / sempre) when adding a tool; the platform halts actions that move money or data; cost per call; sources logged.
- Model and parameters: described in human terms (qualidade, velocidade, custo), cost shown before choosing, advanced options in a drawer, a temperature warning, an admin allow-list.
- First run: a template gallery by use case ("Começar com este", "Ver prompt") plus a "descreva seu agente" input with examples.
- Versions are named; changes reach customers only at version boundaries and show as timeline events.

**Simulator and debug**
- A sealed test mode with an unmistakable marker: nothing written to memory, analytics, CRM or training; tools mocked or reduced, with the disabled ones listed; test history kept for a stated period.
- Each turn's footprint: model, agent version, sources, tool calls, cost, latency and the exact stored prompt. Replay a production conversation from its footprint; run the same conversation on two versions side by side.
- Defaults to the production model; a cheaper tier is opt-in and labelled as a draft whose results may differ.

**Inbox**
- Every message and handoff event names its actor. A conversation chip shows ownership and autonomy, with pausar IA, assumir and devolver; Stop works on an in-flight reply; supervisors can take over in one click.
- Suggested replies: at most 3, contextual, fill the composer on click, pending style until sent, sources on hover, flagged when no knowledge matched.
- Handoff summary: scoped, citing messages, followed by 2–4 follow-ups (criar tarefa, atualizar negócio). Nudges follow content state (a long thread suggests a summary).
- Contact facts saved by the agent appear as memory chips in the timeline and are editable in the contact panel. AI-written CRM fields carry provenance and revert. Model and trace appear only on demand.

**Flow builder**
- AI nodes show cost per node and the flow shows the total; nodes test one at a time or as a whole flow; errors name the step, cause and fix; there is a human-approval node.
- A flow generated from plain language appears as an editable plan overlay and commits on accept; copy teaches variable injection (`{{etapa.saida}}`).

**End customer (on a messaging channel)**
- The agent says it is an AI at the start and whenever asked, offers a human, keeps policy and refusal boundaries despite a warm tone, and hands off on emotional escalation. Messages use the channel's own formatting only (on WhatsApp: no markdown headers or tables) and no AI tells such as em-dash floods.

## Workflows

**Design pass for an AI feature.** Done when every AI action has an input pattern, an oversight level, marking, a recovery path and, if expensive or bulk, a visible cost, and the spec contains real copy and triggers.
1. Describe the job, the autonomy level and the blast radius.
2. Pick the input pattern: open input, structured template, inline action, regenerate, restructure, restyle, auto-fill (many records), summary or synthesis.
3. Assign each action an oversight level from the stakes × frequency grid.
4. Pick 1–3 trust patterns (caveat, disclosure, footprints, consent, private session) and the wayfinders (starters, suggestions, templates, follow-ups).
5. Write the spec with real copy in the UI's language, placement, state triggers and anti-patterns for that surface.

**Publish an agent change.** Done when the test set passed, the diff was seen and a rollback exists.
1. Edit an unpublished version.
2. Test in the sealed simulator on the production model.
3. Run the saved conversation set on old and new side by side.
4. Review the diff of prompt, tools, knowledge and model.
5. Publish with a note, verification scaled to blast radius; every message footprint carries the version; rollback is one click.

**Handoff from AI to human.** Done when operator and customer always know who owns the conversation.
1. A trigger pauses the AI (rule, low confidence, customer request, emotional off-ramp).
2. The customer gets a transition message.
3. The operator gets a scoped summary with cited messages, open questions, actions taken and memories used.
4. The chip shows the new owner and the AI drops to suggest mode.
5. Hand-back is an explicit, logged control.

## AI feature checklist (gate G8)

- [ ] Every AI actor shows name and a non-human indicator, handoffs included; pending output looks different from accepted or human content; one AI icon set.
- [ ] State is visible (idle, working, awaiting approval, done, error); Stop is fixed and live until the end; multi-step runs show step states.
- [ ] Autonomy, model, mode, filters and voice are visible where they are set or used.
- [ ] Friction fits stakes and frequency; changes to existing content preview and need accept; applied changes undo; regenerate says overwrite or branch.
- [ ] Bulk runs sample first with cost per record; skipped verifications are visible and can be re-enabled.
- [ ] Claims cite sources; summaries state scope; caveats are specific and never the only safeguard.
- [ ] Costs show in a named unit with a range; limit errors explain the fix.
- [ ] Memories show a chip and can be managed; test and private sessions are sealed and say what they disable.
- [ ] No empty state has a bare AI input; suggestions run or fill on click; follow-ups reference the last output.
- [ ] Customer-facing agents disclose AI, offer a human and keep boundaries.

## Copy (pt-BR examples)

- Labels use verbs: "Resumido com IA", "Sugestão da IA", "Gerado por IA · revisar". Actions: "Gerar resposta", "Melhorar texto", "Resumir conversa".
- Terms that collide in agent products and need one meaning each: *rascunho* (unpublished agent version vs suggested reply), *template* (prompt template vs approved WhatsApp template vs agent template), *ramo* (generation branch vs conditional edge), *modo* (task mode vs autonomy level), *memória* (agent memory vs internal tooling).
