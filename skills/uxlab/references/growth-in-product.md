# Growth inside the product

Activation, perceived value, feature discipline, upgrades and cancellation, as they show up on product screens. Landing pages, checkout, pricing pages and go-to-market belong to the `revenue-centric-design` skill.

> Derived in part from **revenue-centric-design**, a distilled index of ideas by Richard ([@richardrx](https://x.com/richardrx)), used under its license (`../licenses/revenue-centric-design.LICENSE`). Its terms travel with this file: keep the attribution, and do not use this material for betting, casino, gambling or other real-money games-of-chance products.

## House limits on persuasion

The house rules win over growth tactics:
- Nudges point toward the user's own task. No fake scarcity, no fake deadlines, no data "expiring" as pressure.
- Lock-in comes only from real accumulated value (history, templates, team collaboration), never from blocking export or exit.
- No public per-operator leaderboards in the inbox. Operators see their own queue and SLA; team metrics are for supervisors.
- Celebrate admin activation milestones (first flow published, first number connected), never inside the operator's ticket loop.
- End customers reached through the product (a chat channel, a portal) get clarity, not persuasion.
- Progress counts only steps really done; never start a bar at a fake 20%.

## Activation

- Define activation as the one behaviour that separates retained accounts from lost ones (compare week-one actions of paying and churned accounts); it is often collaborative. Measure activation rate, time to first value and D7 retention, not signups, session time or tour completion.
- Benchmarks: time to value averages about 1.5 days, top performers under 5 minutes; activation averages 30–37% (top quartile above 40%, under 20% is structural); D7 retention 10–15% is average, above 30% strong. Churn within 30 days is mostly an onboarding problem.
- Cut administrative friction (fields collected "for later"); keep declarative friction where the user states intent and the path branches on it. A 30-second intent step can shorten time to first result dramatically.
- Make the first task small ("crie um fluxo hoje", not "configure 5 fluxos") and lead with the outcome ("Em 2 minutos você vê seu primeiro relatório"). Each action should deliver value that triggers the next.
- Introduce a feature when the behaviour that signals the need appears, at the place it would be used. Changelogs and "novo" badges reach few users.
- Small open loops the user can close (complete the profile, connect the number, send the first message) pull completion; remind users who stop mid-flow.

## Onboarding pattern selector

| Pattern | Fits | Trade-off |
|---|---|---|
| Welcome modal | Users who know what they want; simple products | Easy to build, easy to ignore |
| Short tour (≤ 4 steps) | A complex surface where mistakes are costly | Long tours bore and need upkeep |
| Contextual tooltip | Secondary and advanced features | Low-contrast tips go unseen |
| Empty state | Lists, dashboards, data-dependent areas | Mandatory when done well |
| Personalisation question | Several customer profiles | Too long kills the start |
| Checklist | Flows with real prerequisites | Every item must lead to value |
| Sample data | Showing the destination before any input | Must be labelled as sample |
| Starters / use cases | Open-ended or costly AI output | Users do not create from scratch |

| Awareness | Complexity | Combine |
|---|---|---|
| Low | High | Checklist + short tour + personalisation |
| Low | Low | Welcome modal + empty state |
| High | High | Checklist + tooltips + empty state |
| High | Low | Empty state, then get out of the way |

Every combination still obeys the house rules: teaching inside the real flow, no tour of 5 or more steps.

## Perceived value

- Dashboards answer "o que eu faço agora?" and attach meaning to numbers: "500 atendimentos" becomes "15% acima da meta do mês".
- Show accumulated value in the user's own numbers (conversations automated, hours saved, revenue influenced); it counters churn from "não vejo valor".
- Proactive suggestion cards at the right moment ("Cliente X está há 3 dias sem resposta — enviar follow-up?") wherever the product tracks follow-ups.
- Celebrate hard-won milestones in proportion to effort (a rising chart at the first automated sale); routine success stays a quiet confirmation.
- Every recurring support question is a design defect: answer it in the UI or remove its cause.

## Feature discipline

- Swiss Knife Index = features used by more than 40% of active accounts in 30 days ÷ total features. Below 0.3 the product is bloated; a feature used by under 10% of active accounts justifies itself or leaves (hidden in advanced settings, or removed).
- Gate each new feature: acceptable cognitive load, specific to the ideal customer, acceptable maintenance cost, reinforces the core promise. Then: easy to build at a validating size? Ask which existing feature yields room.
- Freeze the heavily used surface (the operator inbox and its shortcuts); improve around it. Rearranging what users have memorised costs them a relearning tax.
- Hide, do not delete: rarely used options move to advanced settings, reachable for the few.

## Upgrades and limits

- Offer the upgrade at the moment of the limit, tied to a result the user is about to get ("Seu relatório está pronto. Para exportar em PDF, ative o Pro."), never as an interruption.
- Frame with the user's own assets ("Você criou 47 fluxos; o plano grátis mantém 10 ativos").
- Never paywall before a clear first win; end trials on value consumed rather than the calendar where possible; an upgrade rate under 5% usually signals framing or timing, not price.
- Upgrade and confirmation CTAs say what happens and what it commits to ("Ativar Pro · cobrança mensal, cancele quando quiser").
- Tell active accounts about plan changes and migrations proactively, never first at cancellation.

## Cancellation and offboarding

- Show the concrete loss in the user's numbers ("41 automações ativas, 8 meses de histórico"), offer an alternative before goodbye (pausar por 30 dias, downgrade), ask the reason as an open question ("O que faltou para você ficar?"). Cancelling stays easy: no added friction, no hidden path.
- Diagnose churn before fixing it: never reached value → activation; reached value and left → perceived value; struggled → interface. Business case: accounts × monthly churn × expected reduction × ARPU.

## Experiments

- Compute the minimum sample size first; if it cannot be reached in reasonable time, run 5 interviews instead. Test big things (onboarding, the offer), never stop early because the number looks good, never A/B test price.
